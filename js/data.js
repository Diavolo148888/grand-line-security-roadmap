/* =====================================================================
   GRAND LINE — The Security Engineer's Roadmap
   Data layer. window.ROADMAP consumed by js/app.js
   Bounty figures are thematic (One Piece berries), est = focused hours.
   ===================================================================== */
window.ROADMAP = {
  meta: {
    title: "GRAND LINE",
    subtitle: "The Security Engineer's Roadmap",
    tagline: "35 modules across 9 islands — from your first Linux shell to running purple-team operations. Every resource below is real, mostly free, and battle-tested by the community.",
    repo: "https://github.com/Diavolo148888/grand-line-security-roadmap",
    storeKey: "grandline-progress-v1"
  },

  ranks: [
    { at: 0,  name: "Rookie Pirate" },
    { at: 5,  name: "Bounty Hunter" },
    { at: 10, name: "Supernova" },
    { at: 18, name: "Warlord of the Sea" },
    { at: 28, name: "Emperor of the Sea" },
    { at: 40, name: "Pirate King" }
  ],

  islands: [
    {
      id: "east-blue", name: "EAST BLUE", arc: "Act I — Foundations",
      blurb: "Every legend starts in a quiet village. Boring bedrock skills — this is where they get forged. Do not skip; every later island assumes this one.",
      theme: { accent: "#2d7f9d", accent2: "#7fb8cc", sky1: "#cfe6ee", sky2: "#9fc9d8", sea: "#3a7d95", ink: "#16323d" },
      silhouette: "skullrock",
      modules: [
        {
          id: "m01", title: "Computing & OS Fundamentals", est: 20, bounty: 5000000,
          desc: "How computers actually work: processes, memory, filesystems, permissions, virtualization. Security engineers who skip this hit a wall the first time something behaves strangely.",
          objectives: [
            "Explain what happens between power-on and login prompt",
            "Run Linux comfortably inside a VM on your own hardware",
            "Read process lists, disk layout and permission bits without help",
            "Understand virtual networking well enough to build a lab"
          ],
          resources: [
            { n: "Harvard CS50x", u: "https://cs50.harvard.edu/x/", t: "course", note: "The best intro to how software actually works. Weeks 0–5 are plenty." },
            { n: "TryHackMe — Pre-Security path", u: "https://tryhackme.com/path/outline/presecurity", t: "path", note: "Security-flavored on-ramp: hardware, Linux, networking basics." },
            { n: "Linux Journey", u: "https://linuxjourney.com/", t: "course", note: "Short, free, friendly — get the OS vocabulary here." }
          ],
          checkpoint: "Install Linux in a VM (VirtualBox or VMware). Then write a one-page explainer of the boot-to-login process. If you can't write it, you don't know it yet."
        },
        {
          id: "m02", title: "Linux Mastery", est: 30, bounty: 10000000,
          desc: "Linux runs the internet, the cloud, and most security tooling. Fluency here multiplies everything you do later.",
          objectives: [
            "Navigate, search and manipulate files purely from the shell",
            "Manage users, permissions, services and packages",
            "Read and edit config files with vim or nano without panic",
            "Chain small commands into pipelines instead of GUI clicking"
          ],
          resources: [
            { n: "OverTheWire — Bandit", u: "https://overthewire.org/wargames/bandit/", t: "ctf", note: "34 levels of SSH-based shell puzzles. The canonical hands-on intro." },
            { n: "The Linux Command Line (free PDF)", u: "https://linuxcommand.org/tlcl.php", t: "book", note: "William Shotts' full book, legally free. The reference to keep open." },
            { n: "TryHackMe — Linux Fundamentals", u: "https://tryhackme.com/module/linux-fundamentals", t: "path", note: "Guided 3-part series in the browser; nothing to install." }
          ],
          checkpoint: "Reach Bandit level 20+. Then harden a spare VM: create a sudo user, disable password SSH, enable key-only login, and document what you did."
        },
        {
          id: "m03", title: "Networking & Protocols", est: 35, bounty: 15000000,
          desc: "TCP/IP, DNS, HTTP, subnetting, routing. Every attack and every defense travels over a network — you cannot secure what you can't read.",
          objectives: [
            "Trace a packet from your NIC to a remote server and back",
            "Subnet by hand and explain ARP, DHCP, NAT and DNS lookups",
            "Read a Wireshark capture and describe each handshake packet",
            "Differentiate TCP vs UDP and know where each shows up in attacks"
          ],
          resources: [
            { n: "Practical Networking — Networking Fundamentals", u: "https://www.youtube.com/@PracticalNetworking", t: "video", note: "The clearest animated series on how packets actually move." },
            { n: "TryHackMe — Network Fundamentals", u: "https://tryhackme.com/module/network-fundamentals", t: "path", note: "Hands-on companion rooms for theory." },
            { n: "Professor Messer — Network+ N10-009 (free)", u: "https://www.professormesser.com/network-plus/n10-009/n10-009-video/n10-009-training-course/", t: "video", note: "Full free course; also preps the Network+ cert if you want it." },
            { n: "Wireshark — official docs", u: "https://www.wireshark.org/docs/", t: "docs", note: "Read the User's Guide sections on capture filters and display filters." }
          ],
          checkpoint: "Draw your home lab's network diagram. Then in Wireshark, capture and annotate a full TCP three-way handshake and one DNS resolution."
        },
        {
          id: "m04", title: "Python & Bash Scripting", est: 35, bounty: 15000000,
          desc: "Security engineering is automation engineering. Tools you write yourself teach you twice: once to build, once to break.",
          objectives: [
            "Write clean Python: functions, files, error handling, virtualenvs",
            "Script confidently in Bash: arguments, exit codes, pipelines",
            "Parse logs and text with regex without copying from the internet",
            "Know when to reach for Python vs a one-liner"
          ],
          resources: [
            { n: "Harvard CS50P — Intro to Programming with Python", u: "https://cs50.harvard.edu/python/", t: "course", note: "Free, rigorous, problem-set driven. Better than any crash course." },
            { n: "Automate the Boring Stuff (free online)", u: "https://automatetheboringstuff.com/", t: "book", note: "Chapters on files, regex and web scraping are directly security-relevant." },
            { n: "Exercism — Python track", u: "https://exercism.org/tracks/python", t: "labs", note: "Small katas with human mentoring. Great for fluency reps." },
            { n: "Google Shell Style Guide", u: "https://google.github.io/styleguide/shellguide.html", t: "guide", note: "How to write Bash that won't embarrass you in a PR review." }
          ],
          checkpoint: "Write a Python tool that parses an auth.log, counts failed SSH logins per source IP, and prints a ranked summary. Then port it to Bash. Commit both to GitHub."
        },
        {
          id: "m05", title: "Git & Version Control", est: 10, bounty: 5000000,
          desc: "Your portfolio, your detection rules, your exploit notes — all of it lives in Git. Non-negotiable for any engineering role.",
          objectives: [
            "Branch, merge, rebase and resolve conflicts without fear",
            "Write commit messages humans can read",
            "Collaborate through pull requests (even with yourself)",
            "Keep secrets out of history — a security engineer should model this"
          ],
          resources: [
            { n: "Pro Git (free book)", u: "https://git-scm.com/book/en/v2", t: "book", note: "Chapters 1–3 cover everything daily work needs." },
            { n: "Learn Git Branching", u: "https://learngitbranching.js.org/", t: "labs", note: "Visual, interactive drills — makes rebase finally click." },
            { n: "GitHub Skills", u: "https://skills.github.com/", t: "labs", note: "Guided hands-on repos; the PR workflow one is the useful one." }
          ],
          checkpoint: "Put your roadmap progress and scripts on GitHub: create a repo, work on a branch, open a PR against main, review and merge it yourself."
        },
        {
          id: "m06", title: "Recon & OSINT", est: 20, bounty: 25000000,
          desc: "Before any attack or assessment: mapping what's publicly knowable. OSINT is also how defenders learn what they're leaking.",
          objectives: [
            "Enumerate domains, subdomains and exposed services passively",
            "Run Google dorks and Shodan queries with intent, not luck",
            "Correlate people, emails and breach data ethically",
            "Document findings in a structured, repeatable report"
          ],
          resources: [
            { n: "Bellingcat — Online Investigation Toolkit", u: "https://bellingcat.gitbook.io/toolkit", t: "guide", note: "Curated, current toolkit used by professional investigators." },
            { n: "Shodan", u: "https://www.shodan.io/", t: "tool", note: "The search engine for internet-exposed devices. Learn its query syntax." },
            { n: "OSINT Framework", u: "https://osintframework.com/", t: "guide", note: "Classic directory of OSINT tools by data type." },
            { n: "Sherlock", u: "https://github.com/sherlock-project/sherlock", t: "tool", note: "Hunt usernames across hundreds of platforms in one command." }
          ],
          checkpoint: "Produce a full passive recon report on your own domain (or a fictional company): domains, exposed services via Shodan, leaked emails, tech stack. Passive only — no active scanning."
        }
      ]
    },

    {
      id: "alabasta", name: "ALABASTA", arc: "Act II — Web Exploitation",
      blurb: "A desert kingdom hiding an ancient weapon. The web is where most real-world bugs live — and where the best free training on Earth exists.",
      theme: { accent: "#c98f3d", accent2: "#e0b878", sky1: "#f2dfc0", sky2: "#e5c689", sea: "#b8834a", ink: "#4a3313" },
      silhouette: "dunes",
      modules: [
        {
          id: "m07", title: "How the Web Works", est: 12, bounty: 20000000,
          desc: "You can't exploit what you don't understand. HTTP methods, headers, cookies, encoding, same-origin policy — the grammar of every web attack.",
          objectives: [
            "Explain the full journey of a URL: DNS, TCP/TLS, HTTP, rendering",
            "Read and manipulate raw HTTP requests in Burp Repeater",
            "Understand cookies, sessions, CORS and same-origin policy",
            "Decode URL/base64/HTML entity encoding on sight"
          ],
          resources: [
            { n: "MDN — HTTP Guide", u: "https://developer.mozilla.org/en-US/docs/Web/HTTP", t: "docs", note: "The definitive free HTTP reference. Read Methods, Headers, Cookies, CORS." },
            { n: "TryHackMe — Web Fundamentals path", u: "https://tryhackme.com/path/outline/webfundamentals", t: "path", note: "Guided intro rooms before you touch the Academy." },
            { n: "High Performance Browser Networking (free)", u: "https://hpbn.co/", t: "book", note: "Chapters 1–4 give the deepest free treatment of HTTP/TLS mechanics." }
          ],
          checkpoint: "Write the URL-to-page journey from memory (DNS → TCP → TLS → HTTP → render). Then proxy a test site through Burp Community and tamper one parameter safely."
        },
        {
          id: "m08", title: "OWASP Top 10 & Testing Guide", est: 15, bounty: 25000000,
          desc: "The shared vocabulary of web security. Clients, auditors and senior engineers all speak OWASP — you should too.",
          objectives: [
            "Know every Top 10:2021 category with a real-world example",
            "Navigate the WSTG and use it to structure a web test",
            "Find the relevant OWASP Cheat Sheet before writing any fix",
            "Explain broken access control — the #1 category — with confidence"
          ],
          resources: [
            { n: "OWASP Top 10:2021", u: "https://owasp.org/Top10/", t: "guide", note: "Read all ten categories, including the prevention rows." },
            { n: "OWASP WSTG v4.2", u: "https://owasp.org/www-project-web-security-testing-guide/", t: "guide", note: "The professional web testing methodology — your future playbook." },
            { n: "OWASP Cheat Sheet Series", u: "https://cheatsheetseries.owasp.org/", t: "guide", note: "Authoritative fixes for auth, sessions, XSS prevention and more." }
          ],
          checkpoint: "Take any web app you use (or Juice Shop) and write threat notes for each Top 10 category: where it could apply, how you'd test it, how you'd fix it."
        },
        {
          id: "m09", title: "PortSwigger Web Security Academy", est: 60, bounty: 60000000,
          desc: "The single best free web-security training that exists — period. Written by Burp's creators, constantly updated, all labs free. This module is the heart of the roadmap.",
          objectives: [
            "Master the core classes: SQLi, XSS, access control, SSRF, file upload, CSRF",
            "Move from Apprentice labs to Practitioner labs per topic",
            "Always write a root-cause note after each solved lab",
            "Get fluent in Burp Suite Community: Proxy, Repeater, Intruder"
          ],
          resources: [
            { n: "Web Security Academy — main hub", u: "https://portswigger.net/web-security", t: "course", note: "Start here; follow the suggested learning path order." },
            { n: "SQL injection", u: "https://portswigger.net/web-security/sql-injection", t: "course", note: "Deep topic page + graded labs." },
            { n: "Cross-site scripting", u: "https://portswigger.net/web-security/cross-site-scripting", t: "course", note: "Largest topic; do at least through Practitioner." },
            { n: "Access control vulnerabilities", u: "https://portswigger.net/web-security/access-control", t: "course", note: "IDOR and privilege escalation — the most common real-world bug." },
            { n: "SSRF", u: "https://portswigger.net/web-security/ssrf", t: "course", note: "Cloud metadata attacks start here — connects to Island 7." },
            { n: "Burp Suite Community Edition", u: "https://portswigger.net/burp/communitydownload", t: "tool", note: "Free tool the labs assume you're using." }
          ],
          checkpoint: "Clear Apprentice-level labs in all six core categories. Keep a lab journal: one paragraph per lab on the root cause and the fix you'd recommend."
        },
        {
          id: "m10", title: "Authentication, Sessions & JWT", est: 20, bounty: 35000000,
          desc: "Identity is the front door of every system. Auth bugs — password logic, session handling, token forgery — are everywhere and devastating.",
          objectives: [
            "Enumerate and exploit username enumeration, brute-force flaws, flawed session logic",
            "Attack JWTs: none algorithm, weak secrets, algorithm confusion",
            "Know the OWASP auth and session cheat sheets by heart",
            "Design a login flow you'd defend in a design review"
          ],
          resources: [
            { n: "PortSwigger — Authentication", u: "https://portswigger.net/web-security/authentication", t: "course", note: "Topic + full lab set; among the Academy's best material." },
            { n: "PortSwigger — JWT attacks", u: "https://portswigger.net/web-security/jwt", t: "course", note: "Algorithm confusion explained better than anywhere else." },
            { n: "OWASP — Authentication Cheat Sheet", u: "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html", t: "guide", note: "The defensive checklist counterpart." },
            { n: "OWASP — Session Management Cheat Sheet", u: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html", t: "guide", note: "Cookie flags, session IDs, expiration — read fully." }
          ],
          checkpoint: "Finish the Authentication and JWT lab sets. Then diagram a real public site's login flow (from observation only) and list three places it could break."
        },
        {
          id: "m11", title: "API Security", est: 18, bounty: 30000000,
          desc: "Modern apps are APIs wearing a UI. BOLA, broken auth, unrestricted consumption — the OWASP API Top 10 is the map, crAPI is the playground.",
          objectives: [
            "Test REST APIs methodically: authZ per object, mass assignment, rate limits",
            "Know the OWASP API Top 10 (2023) cold — BOLA especially",
            "Fuzz parameters responsibly and document reproducible findings",
            "Understand why API authZ bugs beat injection in modern topologies"
          ],
          resources: [
            { n: "OWASP API Security Top 10 (2023)", u: "https://owasp.org/API-Security/", t: "guide", note: "Read all ten; BOLA and BFLA get 90% of the attention for good reason." },
            { n: "PortSwigger — API testing", u: "https://portswigger.net/web-security/api-testing", t: "course", note: "Short, practical bridge from web hacking to API hacking." },
            { n: "OWASP crAPI", u: "https://github.com/OWASP/crAPI", t: "labs", note: "'Completely Ridiculous API' — deliberately vulnerable, Docker-compose up." },
            { n: "OWASP Juice Shop", u: "https://owasp.org/www-project-juice-shop/", t: "labs", note: "The classic vulnerable app; 100+ challenges with a scoreboard." }
          ],
          checkpoint: "Stand up crAPI and Juice Shop in Docker. Find and write up two BOLA and one auth-bypass issue, each with reproduction steps and a fix."
        }
      ]
    },

    {
      id: "skypiea", name: "SKYPIEA", arc: "Act III — Cryptography",
      blurb: "An island in the sky everyone said didn't exist. Crypto looks like magic — until you learn the physics underneath it.",
      theme: { accent: "#6aa6bd", accent2: "#a8cfdd", sky1: "#eef5f8", sky2: "#c8e0ea", sea: "#6f9db1", ink: "#274a58" },
      silhouette: "clouds",
      modules: [
        {
          id: "m12", title: "Cryptographic Foundations", est: 20, bounty: 30000000,
          desc: "Symmetric vs asymmetric, hashing vs encryption, keys, nonces, signatures. You will never invent crypto — but you must choose and wire it correctly.",
          objectives: [
            "Explain AES, RSA, ECDSA and SHA at a working level",
            "Know why hashing ≠ encryption and where each belongs",
            "Recognize ECB mode by its output (the penguin test)",
            "Reason about key storage, rotation and randomness"
          ],
          resources: [
            { n: "CryptoHack — Introduction track", u: "https://cryptohack.org/", t: "labs", note: "Gamified crypto challenges; the gentlest serious on-ramp." },
            { n: "Cloudflare Learning Center — Encryption", u: "https://www.cloudflare.com/learning/", t: "guide", note: "Crystal-clear explainers on every crypto primitive you'll meet." },
            { n: "Khan Academy — Journey into Cryptography", u: "https://www.khanacademy.org/computing/computer-science/cryptography", t: "course", note: "From Caesar to RSA with playful depth." }
          ],
          checkpoint: "Write the classic explainer: symmetric vs asymmetric, hashing vs encryption, and why 'don't roll your own crypto' — with the ECB penguin as your exhibit."
        },
        {
          id: "m13", title: "Breaking Crypto (Cryptopals)", est: 30, bounty: 50000000,
          desc: "The famous Matasano challenges. By building the attacks yourself — ECB patterns, padding oracles, MAC forgery — you learn exactly how crypto fails in production.",
          objectives: [
            "Complete Cryptopals Sets 1 and 2 in Python",
            "Implement the ECB byte-at-a-time and CBC padding-oracle attacks",
            "Explain why MAC-then-encrypt caused real-world vulnerabilities",
            "Read crypto code for red flags: static IVs, non-constant-time compares"
          ],
          resources: [
            { n: "The Cryptopals Crypto Challenges", u: "https://cryptopals.com/", t: "ctf", note: "Sets 1–2 are the target; Set 3 if you're enjoying it." },
            { n: "Robert Heaton — Padding Oracle Attack", u: "https://robertheaton.com/2013/07/29/padding-oracle-attack/", t: "article", note: "The best short walkthrough of the hardest Set-2 idea." },
            { n: "CryptoHack — challenges", u: "https://cryptohack.org/challenges/", t: "labs", note: "Supplementary reps when you want variety." }
          ],
          checkpoint: "Sets 1–2 done. Publish your writeup of the ECB and padding-oracle attacks — recruiters and senior engineers both read those posts."
        },
        {
          id: "m14", title: "TLS, PKI & Applied Crypto Ops", est: 15, bounty: 40000000,
          desc: "Where crypto meets operations: certificates, trust chains, handshakes, and the misconfigurations that make badssl.com famous.",
          objectives: [
            "Walk through a TLS 1.3 handshake step by step",
            "Explain the PKI trust model: roots, intermediates, SANs, revocation",
            "Issue real certificates with Let's Encrypt or step-ca",
            "Diagnose broken TLS configs — the exact classes badssl demonstrates"
          ],
          resources: [
            { n: "Cloudflare — What happens in a TLS handshake", u: "https://www.cloudflare.com/learning/ssl/what-happens-in-a-tls-handshake/", t: "guide", note: "Start here, then dig into the 1.3 changes." },
            { n: "badssl.com", u: "https://badssl.com/", t: "labs", note: "A zoo of deliberately broken TLS configs. Test your browser AND your knowledge." },
            { n: "OpenSSL Cookbook (free PDF)", u: "https://www.feistyduck.com/library/openssl-cookbook/", t: "book", note: "Practical command-line crypto work from Ivan Ristić." },
            { n: "Let's Encrypt — docs", u: "https://letsencrypt.org/docs/", t: "docs", note: "ACME, rate limits, certbot — the plumbing of the encrypted web." }
          ],
          checkpoint: "Issue a real certificate with Let's Encrypt (or step-ca in your lab). Then tour badssl.com and write one paragraph per failure class explaining what's wrong."
        }
      ]
    },

    {
      id: "water-seven", name: "WATER 7", arc: "Act IV — Offensive Security",
      blurb: "A city of master shipwrights. Learn to take systems apart — Windows, AD, networks — so you can defend them properly later.",
      theme: { accent: "#3e7c8f", accent2: "#7db3c2", sky1: "#d8e9ee", sky2: "#aaccd7", sea: "#39707f", ink: "#1d3d47" },
      silhouette: "cranes",
      modules: [
        {
          id: "m15", title: "Windows & Active Directory Fundamentals", est: 25, bounty: 40000000,
          desc: "Nearly every corporate network on Earth runs AD. Domains, OUs, GPOs, Kerberos — this is the terrain of both real attacks and real jobs.",
          objectives: [
            "Stand up a Windows Server domain controller + a Win10 client",
            "Manage users, groups, OUs and GPOs with intent",
            "Explain Kerberos authentication at a packet level",
            "Navigate PowerShell as an administration language"
          ],
          resources: [
            { n: "TryHackMe — Windows Fundamentals 1", u: "https://tryhackme.com/room/windowsfundamentals1xbx", t: "labs", note: "Three-part browser series; parts 2–3 linked from the room." },
            { n: "TryHackMe — Active Directory Basics", u: "https://tryhackme.com/room/activedirectorybasics", t: "labs", note: "Objects, OUs, GPOs and trusts — the vocabulary module." },
            { n: "Microsoft Learn — AD DS overview", u: "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview", t: "docs", note: "Authoritative reference for the concepts the rooms introduce." }
          ],
          checkpoint: "Build a 2-VM lab: Server 2022 evaluation as DC, Windows 10 as client. Join the domain, create OUs/users/GPOs, and document the topology."
        },
        {
          id: "m16", title: "Scanning & Vulnerability Assessment", est: 20, bounty: 45000000,
          desc: "Map, enumerate, assess. The nmap book is a masterpiece and still the core skill; scanners turn maps into risk-ranked findings.",
          objectives: [
            "Use nmap's phases — host discovery, port scan, service/version, NSE — deliberately",
            "Run OpenVAS or Nessus Essentials against a lab and triage output",
            "Prioritize with CVSS AND EPSS — know why both matter",
            "Write a finding that a sysadmin can actually act on"
          ],
          resources: [
            { n: "Nmap — the book (free online)", u: "https://nmap.org/book/", t: "book", note: "Gordon Lyon's full text. Chapters on scan types are essential." },
            { n: "Greenbone / OpenVAS — docs", u: "https://docs.greenbone.net/", t: "tool", note: "The open-source vulnerability scanner; free forever." },
            { n: "Nessus Essentials", u: "https://www.tenable.com/products/nessus/nessus-essentials", t: "tool", note: "Free for home labs — the scanner you'll meet in most jobs." },
            { n: "FIRST — EPSS", u: "https://www.first.org/epss/", t: "guide", note: "Exploit Prediction Scoring System: prioritize by real-world exploitation likelihood." }
          ],
          checkpoint: "Scan a Metasploitable or VulnHub VM: full nmap sweep → OpenVAS/Nessus → a risk-ranked report where you justify priority with EPSS data, not just CVSS."
        },
        {
          id: "m17", title: "Exploitation & Privilege Escalation", est: 35, bounty: 60000000,
          desc: "From shell to root. Linux and Windows privesc is bread-and-butter pentesting and the skill interviewers probe hardest.",
          objectives: [
            "Enumerate systematically instead of running scripts blindly",
            "Master GTFOBins and LOLBAS as living references",
            "Exploit misconfigs: SUID, capabilities, cron, services, path abuse",
            "Root boxes end-to-end without Metasploit on your final runs"
          ],
          resources: [
            { n: "TryHackMe — Jr Penetration Tester path", u: "https://tryhackme.com/path/outline/jrpenetrationtester", t: "path", note: "The best structured route; premium, and worth it at this stage." },
            { n: "TryHackMe — Linux PrivEsc", u: "https://tryhackme.com/room/linuxprivesc", t: "labs", note: "Free classic room covering the whole enumeration checklist." },
            { n: "GTFOBins", u: "https://gtfobins.github.io/", t: "guide", note: "Unix binaries that can be abused to escape restricted shells." },
            { n: "LOLBAS", u: "https://lolbas-project.github.io/", t: "guide", note: "The Windows equivalent — Living Off The Land binaries." },
            { n: "HackTricks", u: "https://book.hacktricks.xyz/", t: "guide", note: "The massive community cheatsheet; use it to structure enumeration." }
          ],
          checkpoint: "Root three Linux and two Windows machines across THM/HTB/VulnHub. For each, document the exact privesc vector and the patch that would have stopped you."
        },
        {
          id: "m18", title: "Full-Cycle Pentest & Reporting", est: 30, bounty: 70000000,
          desc: "The deliverable is the report. Running the whole cycle — scope, recon, exploit, post-exploit, client-grade writeup — is what separates hobbyists from professionals.",
          objectives: [
            "Follow a published methodology (PTES) end to end",
            "Write findings with CVSS, evidence, reproduction and remediation",
            "Write an executive summary a CFO could read",
            "Keep notes so organized you could repeat the test in a month"
          ],
          resources: [
            { n: "TCM Security — PNPT path", u: "https://tcm-sec.com/pnpt/", t: "course", note: "Affordable full-cycle pentest training; its report + debrief stages are exactly this module." },
            { n: "Public pentest reports repo", u: "https://github.com/juliocesarfort/public-pentesting-reports", t: "guide", note: "40+ real professional reports. Read three; steal the structure, not the content." },
            { n: "Hack The Box", u: "https://www.hackthebox.com/", t: "labs", note: "Starting Point track free; machines build the muscle this module tests." }
          ],
          checkpoint: "Run a full pentest of a small lab range and produce a client-grade report: exec summary, methodology, findings with CVSS + evidence, remediation, appendix."
        },
        {
          id: "m19", title: "Active Directory Attacks", est: 25, bounty: 80000000,
          desc: "Kerberoasting, AS-REP roasting, DCSync,BloodHound paths. AD attack techniques are standardized, mapped and expected knowledge for any security engineer.",
          objectives: [
            "Kerberoast and AS-REP roast service accounts, then crack offline",
            "Map attack paths with BloodHound and explain them to a defender",
            "Use Impacket tooling (secretsdump, GetUserSPNs, wmiexec) fluently",
            "Fix every technique you used — the blue side of the same sheet"
          ],
          resources: [
            { n: "BloodHound CE", u: "https://github.com/SpecterOps/BloodHound", t: "tool", note: "Graph every relationship in a domain and find the attack paths." },
            { n: "Impacket", u: "https://github.com/fortra/impacket", t: "tool", note: "The Python toolkit behind half of AD attack tooling. Read the examples dir." },
            { n: "WADComs", u: "https://wadcoms.github.io/", t: "guide", note: "Interactive cheatsheet of AD attack commands." },
            { n: "TryHackMe — Attacktive Directory", u: "https://tryhackme.com/room/attacktivedirectory", t: "labs", note: "Guided room walking the classic attack chain." }
          ],
          checkpoint: "In your Island-4 lab: Kerberoast an account, map three attack paths in BloodHound, then remediate each one (gMSA, tiering, LAPS) and re-verify from the attacker side."
        }
      ]
    },

    {
      id: "thriller-bark", name: "THRILLER BARK", arc: "Act V — Malware & Reverse Engineering",
      blurb: "A ghost ship full of zombies. Malware is just software that lies — and you're the coroner who proves it.",
      theme: { accent: "#5d5378", accent2: "#8b81a6", sky1: "#3b3450", sky2: "#2c2740", sea: "#241f36", ink: "#e8e2f2" },
      silhouette: "ghostship",
      dark: true,
      modules: [
        {
          id: "m20", title: "Binary Fundamentals & Assembly", est: 35, bounty: 70000000,
          desc: "Memory layout, calling conventions, the stack — and why strcpy has killed so many machines. pwn.college is the free university for this.",
          objectives: [
            "Read x86-64 assembly well enough to follow a debugger",
            "Explain stack frames, the calling convention and memory protection",
            "Exploit a classic stack overflow with correct offsets",
            "Write and inject position-independent shellcode once, by hand"
          ],
          resources: [
            { n: "pwn.college", u: "https://pwn.college/", t: "course", note: "ASU's free, world-class binary security curriculum. The target here." },
            { n: "LiveOverflow", u: "https://liveoverflow.com/", t: "video", note: "Binary exploitation series that teaches the mental models, not recipes." },
            { n: "Hacking: The Art of Exploitation, 2nd ed", u: "https://nostarch.com/hacking2.htm", t: "book", note: "Paid, but the classic; its bundled Ubuntu VM is a course in itself." }
          ],
          checkpoint: "Complete the first 20 challenges of pwn.college's Binary Exploitation dojo. Then write working shellcode by hand at least once."
        },
        {
          id: "m21", title: "Reverse Engineering", est: 30, bounty: 80000000,
          desc: "Static and dynamic analysis of binaries you don't have source for. Ghidra made this accessible to everyone; crackmes make it fun.",
          objectives: [
            "Drive Ghidra: imports, decompiler, xrefs, function graphs",
            "Trace program logic dynamically in x64dbg or gdb",
            "Defeat basic license checks and anti-analysis tricks",
            "Document a reversing session so someone else could repeat it"
          ],
          resources: [
            { n: "Ghidra", u: "https://github.com/NationalSecurityAgency/ghidra", t: "tool", note: "NSA's open-source SRE suite. Free, powerful, ubiquitous in the field." },
            { n: "Malware Unicorn — RE workshops", u: "https://malwareunicorn.org/", t: "course", note: "RE101/RE102: the friendliest structured intro to reversing." },
            { n: "crackmes.one", u: "https://crackmes.one/", t: "labs", note: "Legal reversing playground — thousands of community challenges." },
            { n: "Reverse Engineering for Beginners (free)", u: "https://beginners.re/", t: "book", note: "Dennis Yurichev's massive free book; a reference, not a novel." }
          ],
          checkpoint: "Solve five easy-tier crackmes using Ghidra. Publish a 'how I reversed it' post for the most interesting one."
        },
        {
          id: "m22", title: "Malware Analysis & Threat Hunting Basics", est: 30, bounty: 90000000,
          desc: "Triage real samples safely: static analysis, sandbox detonation, config extraction, IOCs and YARA. The skill that makes blue teams pay attention to you.",
          objectives: [
            "Build an isolated analysis VM (FLARE-VM) with snapshots",
            "Run safe static triage: hashes, strings, imports, entropy",
            "Detonate in a sandbox and extract network/host IOCs",
            "Write a YARA rule that detects your sample reliably"
          ],
          resources: [
            { n: "FLARE-VM", u: "https://github.com/mandiant/flare-vm", t: "tool", note: "Mandiant's full malware-analysis workstation, scripted install." },
            { n: "MalwareBazaar", u: "https://bazaar.abuse.ch/", t: "tool", note: "abuse.ch's live sample repository — real specimens, tagged and documented." },
            { n: "any.run", u: "https://any.run/", t: "tool", note: "Interactive online sandbox; free tier covers basic detonation." },
            { n: "YARA — documentation", u: "https://yara.readthedocs.io/", t: "docs", note: "The pattern-matching language of malware hunters." },
            { n: "Practical Malware Analysis", u: "https://nostarch.com/malware", t: "book", note: "Paid classic; its labs are still the best structured practice." }
          ],
          checkpoint: "Triage a live sample from MalwareBazaar in an isolated VM: hashes, strings, config extraction, network IOCs — then write a YARA rule and prove it matches."
        }
      ]
    },

    {
      id: "marineford", name: "MARINEFORD", arc: "Act VI — Blue Team, DFIR & Detection",
      blurb: "Marine Headquarters — where the defenders stand. The war here never ends; you learn to win it anyway, one detection at a time.",
      theme: { accent: "#274b63", accent2: "#5d8aa8", sky1: "#d3e2ec", sky2: "#a3bfd1", sea: "#234457", ink: "#152c3b" },
      silhouette: "fortress",
      modules: [
        {
          id: "m23", title: "SOC Operations & SIEM", est: 30, bounty: 90000000,
          desc: "Alert triage, log investigation, escalation judgment. The Tier-1/2 SOC skill set — and the day job that teaches you what real attacks look like.",
          objectives: [
            "Triage alerts with a repeatable process: what, who, when, blast radius",
            "Query a SIEM (Splunk, Elastic or Wazuh) in its own language",
            "Investigate phishing, malware and brute-force cases end to end",
            "Stand up a home SIEM and feed it your lab's logs"
          ],
          resources: [
            { n: "LetsDefend", u: "https://letsdefend.io/", t: "labs", note: "Simulated SOC: real alerts, tickets and escalations. Free tier is genuinely usable." },
            { n: "CyberDefenders", u: "https://cyberdefenders.org/", t: "labs", note: "Free blue-team challenges built from real breach data." },
            { n: "TryHackMe — SOC Level 1 path", u: "https://tryhackme.com/path/outline/soclevel1", t: "path", note: "The structured route to SOC readiness." },
            { n: "Splunk — free training", u: "https://www.splunk.com/en_us/training.html", t: "course", note: "Several core courses are free; filter by 'no cost'." }
          ],
          checkpoint: "Clear 15 LetsDefend alerts and 3 CyberDefenders challenges. Then stand up Wazuh or Splunk Free in your lab and get your Windows and Linux logs flowing in."
        },
        {
          id: "m24", title: "Network Monitoring & Traffic Analysis", est: 20, bounty: 80000000,
          desc: "PCAPs don't lie. Zeek and Wireshark against real malicious traffic — the malware-traffic-analysis.net exercises are the gold standard practice.",
          objectives: [
            "Hunt in PCAPs: beacons, C2 channels, exfil patterns, odd DNS",
            "Run Zeek and read its core logs (conn, dns, http, ssl)",
            "Profile baseline traffic so anomalies actually stand out",
            "Turn a traffic finding into a concrete detection idea"
          ],
          resources: [
            { n: "malware-traffic-analysis.net", u: "https://www.malware-traffic-analysis.net/", t: "labs", note: "Real PCAPs with exercises; free and updated for years. Do them." },
            { n: "Zeek — documentation", u: "https://docs.zeek.org/en/current/", t: "docs", note: "Get it logging, then learn what each log tells you." },
            { n: "13Cubed", u: "https://www.13cubed.com/", t: "video", note: "Outstanding free DFIR/traffic-analysis videos, deep but clear." }
          ],
          checkpoint: "Solve five malware-traffic-analysis exercises. Then put Zeek on your lab gateway and write a query that catches periodic beaconing."
        },
        {
          id: "m25", title: "Digital Forensics & Incident Response", est: 30, bounty: 100000000,
          desc: "When something is already on fire: evidence, timelines, root cause, containment. NIST SP 800-61 gives the framework; the labs give the hands.",
          objectives: [
            "Follow the NIST IR lifecycle: preparation → detection → containment → recovery",
            "Acquire disk and memory images forensically soundly",
            "Build timelines from registry, filesystem and log artifacts",
            "Write an IR report that stands up to scrutiny"
          ],
          resources: [
            { n: "NIST SP 800-61r3 — Incident Response", u: "https://csrc.nist.gov/pubs/sp/800/61/r3/final", t: "paper", note: "The canonical (2025-updated) incident handling framework. Free PDF." },
            { n: "Volatility 3", u: "https://github.com/volatilityfoundation/volatility3", t: "tool", note: "The memory-forensics framework; learn pslist, malfind, cmdline." },
            { n: "Autopsy", u: "https://www.autopsy.com/", t: "tool", note: "Open-source disk forensics; good first GUI for artifact work." },
            { n: "SANS — free posters", u: "https://www.sans.org/posters/", t: "guide", note: "'Hunt Evil' and the memory-forensics posters are desk references." }
          ],
          checkpoint: "Run a full IR on a CyberDefenders or THM DFIR scenario: acquisition, timeline, artifacts, root cause, containment — delivered as a structured report."
        },
        {
          id: "m26", title: "Threat Intelligence & MITRE ATT&CK", est: 15, bounty: 70000000,
          desc: "Turn breach reports and IOCs into decisions. ATT&CK gives attacks a shared language; the DFIR Report shows you what real intrusions actually look like.",
          objectives: [
            "Navigate ATT&CK tactics/techniques and use the Navigator",
            "Read intrusion reports and map them to ATT&CK systematically",
            "Manage IOCs properly — and know their shelf life",
            "Understand STIX/TAXII and MISP well enough to use them"
          ],
          resources: [
            { n: "MITRE ATT&CK", u: "https://attack.mitre.org/", t: "guide", note: "Read the tactics overview first, then drill into techniques." },
            { n: "ATT&CK Navigator", u: "https://mitre-attack.github.io/attack-navigator/", t: "tool", note: "Layer-mapping tool; free and runs in the browser." },
            { n: "The DFIR Report", u: "https://thedfirreport.com/", t: "article", note: "Real intrusions, reconstructed end to end. The best training reading there is." },
            { n: "MISP", u: "https://www.misp-project.org/", t: "tool", note: "The open-source threat-intel platform; know its event model." }
          ],
          checkpoint: "Read three DFIR Report intrusions end to end. Map one to ATT&CK in the Navigator, and extract its IOCs into a MISP event with a short analyst note."
        },
        {
          id: "m27", title: "Detection Engineering", est: 30, bounty: 150000000,
          desc: "Where offense and defense fuse: writing, testing and maintaining detections as code. The highest-leverage modern security engineering specialty.",
          objectives: [
            "Write Sigma rules that survive contact with real logs",
            "Understand the rule lifecycle: draft → test → tune → retire",
            "Version detections in Git — detection-as-code",
            "Measure your coverage against ATT&CK honestly"
          ],
          resources: [
            { n: "Sigma — SigmaHQ rules", u: "https://github.com/SigmaHQ/sigma", t: "tool", note: "Thousands of community rules; read them like a codebase." },
            { n: "Elastic detection-rules", u: "https://github.com/elastic/detection-rules", t: "tool", note: "Production-grade rules with tests — a masterclass in structure." },
            { n: "Hayabusa", u: "https://github.com/Yamato-Security/hayabusa", t: "tool", note: "Blazing-fast Windows event-log analysis; great for validating rules." },
            { n: "DeTT&CT", u: "https://github.com/rabobank-cdc/DeTTECT", t: "tool", note: "Map your log sources and detection coverage onto ATT&CK." }
          ],
          checkpoint: "From one DFIR Report case, write five Sigma rules. Validate them against lab Windows event logs with Hayabusa, tune out false positives, and commit them to GitHub as detection-as-code."
        }
      ]
    },

    {
      id: "punk-hazard", name: "PUNK HAZARD", arc: "Act VII — Cloud, Containers & DevSecOps",
      blurb: "Half fire, half ice — like modern infrastructure. The perimeter is gone; identity is the new castle, and the pipeline is the new battlefield.",
      theme: { accent: "#b0502f", accent2: "#5d8f96", sky1: "#e8ddd0", sky2: "#d4c3b2", sea: "#8a5a3c", ink: "#3d2415" },
      silhouette: "volcano",
      modules: [
        {
          id: "m28", title: "Cloud Security (AWS-first)", est: 30, bounty: 130000000,
          desc: "IAM, logging, metadata abuse, the shared-responsibility model. flaws.cloud remains the perfect hands-on intro — free, self-guided, unforgiving.",
          objectives: [
            "Explain IAM deeply: users, roles, policies, privilege escalation paths",
            "Understand what metadata service abuse enables (SSRF → cloud takeover)",
            "Know the logging stack: CloudTrail, VPC Flow Logs, GuardDuty",
            "Attack and defend the same misconfig — then write the fix"
          ],
          resources: [
            { n: "flaws.cloud", u: "http://flaws.cloud/", t: "ctf", note: "Scott Piper's legendary AWS challenge. Level 1 is a single dot." },
            { n: "flaws2.cloud", u: "http://flaws2.cloud/", t: "ctf", note: "ECS/metadata and EKS attack paths; pairs perfectly with the SSRF module." },
            { n: "CloudGoat", u: "https://github.com/RhinoSecurityLabs/cloudgoat", t: "labs", note: "Rhino Security's vulnerable-by-design AWS scenarios." },
            { n: "AWS Skill Builder", u: "https://skillbuilder.aws/", t: "course", note: "Free 'Security Fundamentals' and 'Architecting' digital courses." },
            { n: "CIS Benchmarks", u: "https://www.cisecurity.org/cis-benchmarks", t: "guide", note: "Free hardening baselines — the defensive reference for everything below." }
          ],
          checkpoint: "Clear flaws.cloud and one CloudGoat scenario. Write the narrative: how an attacker pivots from one leaked key to full account takeover — and the three controls that break the chain."
        },
        {
          id: "m29", title: "Container & Kubernetes Security", est: 25, bounty: 120000000,
          desc: "Images, registries, RBAC, network policy, runtime detection. K8s security is a hiring differentiator and the source of some of the best modern war stories.",
          objectives: [
            "Explain the container threat model: escape, image supply chain, sidecars",
            "Secure a cluster: RBAC, NetworkPolicy, PodSecurity, secrets handling",
            "Audit with kube-bench against CIS baselines and fix findings",
            "Detect runtime threats with Falco"
          ],
          resources: [
            { n: "Kubernetes — security concepts", u: "https://kubernetes.io/docs/concepts/security/", t: "docs", note: "Official threat model and hardening guidance — read all of it." },
            { n: "kube-bench", u: "https://github.com/aquasecurity/kube-bench", t: "tool", note: "CIS-benchmark checker for clusters. Run it, then fix its findings." },
            { n: "Falco", u: "https://falco.org/docs/", t: "tool", note: "Runtime syscall anomaly detection — the origin story of modern CNAPPs." },
            { n: "Docker — security docs", u: "https://docs.docker.com/engine/security/", t: "docs", note: "Namespaces, cgroups, rootless mode — the foundations." }
          ],
          checkpoint: "Run k3s locally, audit it with kube-bench, fix five findings, then deploy a pod and catch a shell spawn with Falco. Write up the before/after."
        },
        {
          id: "m30", title: "DevSecOps & Supply Chain", est: 20, bounty: 110000000,
          desc: "Shift left or drown: SAST, SCA, secrets scanning, SBOMs, signed builds. Security engineers increasingly *build* the guardrails other engineers live inside.",
          objectives: [
            "Wire Semgrep, Trivy and secret scanning into a real CI pipeline",
            "Generate and consume SBOMs (Syft/Grype); explain why they matter",
            "Understand SLSA levels and build-integrity concepts",
            "Design gates that catch bugs without drowning developers"
          ],
          resources: [
            { n: "OWASP DevSecOps Guideline", u: "https://owasp.org/www-project-devsecops-guideline/", t: "guide", note: "Pipeline stages and maturity levels — the map of the discipline." },
            { n: "Semgrep", u: "https://semgrep.dev/docs/", t: "tool", note: "Fast, understandable SAST; write one custom rule of your own." },
            { n: "Trivy", u: "https://github.com/aquasecurity/trivy", t: "tool", note: "One scanner for images, IaC, repos and licenses." },
            { n: "SLSA framework", u: "https://slsa.dev/", t: "guide", note: "Supply-chain integrity levels, from build provenance up." },
            { n: "GitHub Actions — security hardening", u: "https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions", t: "docs", note: "The official guide; follow it on this very repo." }
          ],
          checkpoint: "Add Semgrep + Trivy + secret scanning + an SBOM job to a pet project's CI. Gate a merge on a finding you intentionally introduce — then fix it."
        },
        {
          id: "m31", title: "Threat Modeling", est: 15, bounty: 100000000,
          desc: "The security engineer's design superpower: finding design flaws before a line of code ships. STRIDE, data-flow diagrams, risk ranking — cheap on paper, priceless in production.",
          objectives: [
            "Draw data-flow diagrams that expose trust boundaries",
            "Apply STRIDE systematically per element, not per vibes",
            "Rank risks and pick mitigations engineers will actually build",
            "Facilitate a threat-model session with another human"
          ],
          resources: [
            { n: "OWASP — Threat Modeling", u: "https://owasp.org/www-community/Threat_Modeling", t: "guide", note: "Approaches and process — start here." },
            { n: "Microsoft Threat Modeling Tool", u: "https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool", t: "tool", note: "Free, with starter DFD templates and the STRIDE engine built in." },
            { n: "OWASP Threat Dragon", u: "https://owasp.org/www-project-threat-dragon/", t: "tool", note: "Open-source, cross-platform DFD + threats tool." }
          ],
          checkpoint: "Threat-model a system you actually built (your SIEM lab counts): DFD, full STRIDE table, top-five risks with mitigations — reviewed by one other person, even a friend on a call."
        }
      ]
    },

    {
      id: "wano", name: "WANO", arc: "Act VIII — Mastery & The Engineer",
      blurb: "A closed country finally opening to the world. Where specialists become engineers who ship — red teams, exploit dev, architecture, and your career.",
      theme: { accent: "#a63a3a", accent2: "#2f3a56", sky1: "#e9d5cf", sky2: "#d4b8b0", sea: "#7c3f3a", ink: "#3b1f1c" },
      silhouette: "pagoda",
      modules: [
        {
          id: "m32", title: "Red Team Operations", est: 30, bounty: 180000000,
          desc: "Adversary emulation against your own lab: C2, tradecraft, and the discipline of testing defenses the way real adversaries actually operate.",
          objectives: [
            "Emulate ATT&CK techniques with Atomic Red Team, deliberately",
            "Run Caldera against your own detection stack",
            "Read ATT&CK Evaluations like a scout reading enemy maps",
            "Produce a purple-team gap list: what worked, what's blind"
          ],
          resources: [
            { n: "Atomic Red Team", u: "https://github.com/redcanaryco/atomic-red-team", t: "tool", note: "Scripted, mapped test atoms for hundreds of techniques." },
            { n: "MITRE Caldera", u: "https://caldera.mitre.org/", t: "tool", note: "Autonomous adversary-emulation platform; free and self-hosted." },
            { n: "CTID — Adversary Emulation Library", u: "https://github.com/center-for-threat-informed-defense/adversary_emulation_library", t: "tool", note: "MITRE-affiliated emulation plans you can run against your own lab." },
            { n: "Zero-Point Security", u: "https://www.zeropointsecurity.co.uk/", t: "course", note: "CRTO-style red-team training; paid, but the modern reference path." }
          ],
          checkpoint: "Emulate ten ATT&CK techniques with Atomic Red Team against your lab. For each: did your detections from Island 6 fire? Build the gap list and close three gaps."
        },
        {
          id: "m33", title: "Exploit Development", est: 30, bounty: 170000000,
          desc: "Beyond the overflow: ROP chains, format strings, mitigations and why they exist. The deepest technical craft on this map.",
          objectives: [
            "Bypass NX/DEP with ROP chains you construct yourself",
            "Explain modern mitigations: ASLR, CFG, stack canaries — and their cracks",
            "Write exploits with pwntools as a workflow, not a snippet dump",
            "Solve competitive pwn challenges on a timer"
          ],
          resources: [
            { n: "pwn.college — advanced dojos", u: "https://pwn.college/", t: "course", note: "Return to the same dojo, deeper modules: ROP, kernel, sandboxing." },
            { n: "pwntools — documentation", u: "https://docs.pwntools.com/", t: "docs", note: "The exploit-development framework you'll use for years." },
            { n: "Corelan tutorials", u: "https://www.corelan.be/index.php/articles/", t: "course", note: "The x86 exploit-writing classics; still the clearest walkthroughs ever written." },
            { n: "picoCTF", u: "https://picoctf.org/", t: "ctf", note: "Free, year-round, pwn category scales gently upward." }
          ],
          checkpoint: "Write a working ROP-chain exploit for a lab binary, then solve ten pwn challenges across pwn.college/CTF platforms. Write up the two hardest."
        },
        {
          id: "m34", title: "Security Architecture & GRC", est: 20, bounty: 140000000,
          desc: "Frameworks are not bureaucracy — they're compression. CSF, CIS Controls, zero-trust architecture: how engineers talk to executives and how programs get funded.",
          objectives: [
            "Map a real environment to NIST CSF 2.0 functions",
            "Use CIS Controls as an implementation roadmap, not a poster",
            "Explain zero trust (SP 800-207) beyond the marketing word",
            "Write an architecture decision record for a security control"
          ],
          resources: [
            { n: "NIST Cybersecurity Framework 2.0", u: "https://www.nist.gov/cyberframework", t: "paper", note: "Govern/Identify/Protect/Detect/Respond/Recover — free, current, universal." },
            { n: "CIS Controls v8", u: "https://www.cisecurity.org/controls", t: "guide", note: "Prioritized, concrete safeguards; IG1/2/3 tiers map to org size." },
            { n: "NIST SP 800-207 — Zero Trust Architecture", u: "https://csrc.nist.gov/pubs/sp/800/207/final", t: "paper", note: "The actual definition of zero trust, from the people who coined it." },
            { n: "OWASP SAMM", u: "https://owaspsamm.org/", t: "guide", note: "Measure and mature software security programs." }
          ],
          checkpoint: "Write a two-page security architecture document for your homelab mapped to CSF 2.0 functions, with a zero-trust migration plan for one weak spot."
        },
        {
          id: "m35", title: "Certifications & Career Strategy", est: 10, bounty: 120000000,
          desc: "Certs open doors; portfolios open careers. Pick your lane deliberately and build evidence — you've already been doing that since East Blue.",
          objectives: [
            "Choose a lane: AppSec, detection/cloud, or pentest — then cert-stack for it",
            "Understand the NICE work-role framework and where you fit",
            "Package a portfolio: writeups, homelab README, detections, this roadmap",
            "Practice telling the story of three projects out loud"
          ],
          resources: [
            { n: "NICCS — NICE Framework", u: "https://niccs.cisa.gov/workforce-development/nice-framework", t: "guide", note: "The US government's map of every cyber work role and its skills." },
            { n: "CyberSeek", u: "https://www.cyberseek.org/", t: "guide", note: "Live job-market data: supply/demand by role and region." },
            { n: "Paul Jerimy — Certification Roadmap", u: "https://pauljerimy.com/security-certification-roadmap/", t: "guide", note: "Every cert on one honest chart, ranked by value." },
            { n: "OffSec — PEN-200 / OSCP", u: "https://www.offsec.com/courses/pen-200/", t: "course", note: "The offensive gold standard — expensive, demanding, still respected." }
          ],
          checkpoint: "Publish your portfolio page: five best writeups, the homelab README, your detection repo, and this roadmap's progress. Then apply to three roles tailored to your lane."
        }
      ]
    }
  ],

  capstone: {
    id: "laugh-tale", name: "LAUGH TALE", arc: "Finale — The One Piece",
    blurb: "The treasure at the end of the Grand Line isn't a certificate. It's proof: a lab that bleeds, a public trail of work, and the scars that come from finishing things.",
    theme: { accent: "#d9a441", accent2: "#f0cf8a", sky1: "#1c1a14", sky2: "#141821", sea: "#0f1218", ink: "#f3e6c8" },
    silhouette: "treasure",
    dark: true,
    treasures: [
      {
        id: "t1", title: "Build the Grand Line Homelab", bounty: 150000000,
        desc: "pfSense/OPNsense + Windows DC + Linux servers + your SIEM. Attack it yourself weekly and keep the detection gap list alive."
      },
      {
        id: "t2", title: "Publish Ten Technical Writeups", bounty: 150000000,
        desc: "Labs, DFIR cases, detections, postmortems. Ten finished, public, readable posts — the single strongest portfolio signal there is."
      },
      {
        id: "t3", title: "Three Merged PRs to Security OSS", bounty: 150000000,
        desc: "SigmaHQ, elastic/detection-rules, Trivy, Hayabusa — docs count. Being merged into a project the industry depends on changes how you're read."
      },
      {
        id: "t4", title: "One Full CTF Season", bounty: 150000000,
        desc: "picoCTF, then live HTB/THM events with a team. Competing on a clock teaches triage, calm and teamwork under fire."
      },
      {
        id: "t5", title: "Give a 20-Minute Talk", bounty: 150000000,
        desc: "Local meetup, BSides, DEF CON group, or your company's internal session. Teaching your best finding is the final exam."
      }
    ]
  }
};

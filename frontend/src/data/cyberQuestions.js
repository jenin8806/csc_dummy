/**
 * Comprehensive Cybersecurity Question Bank (55 Questions)
 * Covers: Web Security, Cryptography, Networking, Linux, Forensics, Binary & Cloud
 */

export const CYBER_QUESTIONS = [
  // ── Web Application Security & OWASP ──
  {
    id: 1,
    category: 'Web Security',
    q: 'Which HTTP header provides the strongest mitigation against Clickjacking attacks by controlling framing?',
    options: ['X-Frame-Options / CSP frame-ancestors', 'Strict-Transport-Security', 'Access-Control-Allow-Origin', 'X-Content-Type-Options'],
    correct: 0,
    expl: 'CSP `frame-ancestors` and `X-Frame-Options` restrict which domains can embed the page inside an <iframe>, defeating clickjacking.'
  },
  {
    id: 2,
    category: 'Web Security',
    q: 'What vulnerability occurs when an attacker tricks a backend server into making arbitrary HTTP requests to internal or external systems?',
    options: ['SSRF (Server-Side Request Forgery)', 'CSRF (Cross-Site Request Forgery)', 'SSTI (Server-Side Template Injection)', 'IDOR (Insecure Direct Object Reference)'],
    correct: 0,
    expl: 'SSRF allows an attacker to abuse server functionality to access internal metadata services (e.g. AWS 169.254.169.254) or intranet systems.'
  },
  {
    id: 3,
    category: 'Web Security',
    q: 'Which SQL injection prevention technique ensures user inputs are treated strictly as data parameters rather than executable SQL clauses?',
    options: ['Parameterized Queries (Prepared Statements)', 'Base64 Input Encoding', 'Dynamic String Concatenation', 'Client-Side HTML Sanitization'],
    correct: 0,
    expl: 'Prepared statements separate SQL syntax structure from data parameters, eliminating SQL injection regardless of user input characters.'
  },
  {
    id: 4,
    category: 'Web Security',
    q: 'What cookie attribute prevents client-side JavaScript (e.g. via document.cookie) from accessing session tokens, mitigating XSS session hijacking?',
    options: ['HttpOnly', 'SameSite=Strict', 'Secure', 'Domain'],
    correct: 0,
    expl: 'The `HttpOnly` flag prevents browser scripts from reading the cookie, significantly mitigating token theft via Cross-Site Scripting.'
  },
  {
    id: 5,
    category: 'Web Security',
    q: 'In JWT (JSON Web Token) anatomy, which component contains the cryptographic signature that verifies data authenticity?',
    options: ['The third segment (Signature)', 'The header segment', 'The payload segment', 'The issuer claim'],
    correct: 0,
    expl: 'A JWT is structured as header.payload.signature. The signature is computed using secret/private keys to prevent tampering.'
  },
  {
    id: 6,
    category: 'Web Security',
    q: 'Which vulnerability arises when an application parses untrusted XML input containing external URI entities or system file references?',
    options: ['XXE (XML External Entity)', 'XSS (Cross-Site Scripting)', 'XPath Injection', 'CORS Misconfiguration'],
    correct: 0,
    expl: 'XXE allows an attacker to disclose sensitive local files (e.g., /etc/passwd) or trigger internal SSRF via custom XML DTD entity definitions.'
  },
  {
    id: 7,
    category: 'Web Security',
    q: 'What mechanism prevents a malicious website from issuing unauthorized state-changing requests on behalf of an authenticated victim?',
    options: ['Anti-CSRF Tokens & SameSite Cookies', 'Strict CSP nonce', 'CORS wildcard headers', 'TLS Certificates'],
    correct: 0,
    expl: 'Anti-CSRF tokens and `SameSite` cookie flags ensure that cross-origin web requests cannot submit authenticated state mutations without explicit validation.'
  },
  {
    id: 8,
    category: 'Web Security',
    q: 'Which OWASP Top 10 category covers missing authorization checks that allow a user to access other tenants’ objects by tampering with URL IDs?',
    options: ['Broken Object Level Authorization (BOLA / IDOR)', 'Security Misconfiguration', 'Software and Data Integrity Failures', 'Cryptographic Failures'],
    correct: 0,
    expl: 'IDOR / BOLA occurs when an application exposes a reference to an internal object without verifying if the user has legitimate access rights.'
  },

  // ── Cryptography & Mathematical Security ──
  {
    id: 9,
    category: 'Cryptography',
    q: 'What mathematical hard problem forms the primary cryptographic security foundation of standard RSA public-key encryption?',
    options: ['Prime Factorization of large composite integers', 'Discrete Logarithm on Elliptic Curves', 'Shortest Vector Problem in Lattices', 'Knapsack Density Problem'],
    correct: 0,
    expl: 'RSA relies on the fact that multiplying two large primes is computationally trivial, but factoring their product n = p * q is intractable classically.'
  },
  {
    id: 10,
    category: 'Cryptography',
    q: 'Why is ECB (Electronic Codebook) mode strongly discouraged when using AES block cipher encryption?',
    options: ['Identical plaintext blocks produce identical ciphertext blocks, leaking visual patterns', 'It requires an asymmetric public key', 'It cannot encrypt data larger than 128 bits', 'It does not support SHA-256'],
    correct: 0,
    expl: 'In ECB mode, identical 16-byte blocks map deterministically to identical ciphertext blocks (famous Tux penguin leak), losing semantic security.'
  },
  {
    id: 11,
    category: 'Cryptography',
    q: 'Which cryptographic property ensures that knowledge of a current session key does not compromise past encrypted session transmissions if the long-term private key is later leaked?',
    options: ['Forward Secrecy (PFS)', 'Zero-Knowledge Proof', 'Homomorphic Encryption', 'Key Escrow'],
    correct: 0,
    expl: 'Perfect Forward Secrecy (PFS), implemented via ephemeral Diffie-Hellman (ECDHE), generates unique ephemeral keys for each session.'
  },
  {
    id: 12,
    category: 'Cryptography',
    q: 'What type of cryptographic algorithm is SHA-256?',
    options: ['One-way Cryptographic Hash Function', 'Symmetric Stream Cipher', 'Asymmetric Key Exchange Protocol', 'Homomorphic Authenticator'],
    correct: 0,
    expl: 'SHA-256 is a deterministic one-way cryptographic hash function producing a fixed 256-bit digest from arbitrary-length inputs.'
  },
  {
    id: 13,
    category: 'Cryptography',
    q: 'What is the key difference between Hashing and Encryption?',
    options: ['Encryption is a reversible two-way process using keys; Hashing is a one-way irreversible transformation', 'Hashing uses asymmetric keys; Encryption uses no keys', 'Encryption produces fixed 256-bit output; Hashing does not', 'There is no mathematical difference'],
    correct: 0,
    expl: 'Encryption is designed to be decrypted with the proper key, whereas hashing is irreversible by design to verify data integrity or store passwords.'
  },
  {
    id: 14,
    category: 'Cryptography',
    q: 'Why are random "Salts" added to user passwords prior to hashing with algorithms like bcrypt or Argon2?',
    options: ['To defeat precomputed Rainbow Table attacks and ensure identical passwords yield different hashes', 'To encrypt the password using AES-256', 'To compress the hash length', 'To enable password recovery without reset'],
    correct: 0,
    expl: 'A unique salt ensures that two users with the same password have distinct hash outputs, preventing global dictionary/rainbow table lookups.'
  },
  {
    id: 15,
    category: 'Cryptography',
    q: 'What mathematical property characterizes Zero-Knowledge Proofs (ZK-SNARKs)?',
    options: ['Proving a statement is true without revealing any knowledge beyond the validity of the statement', 'Decrypting data without knowing the private key', 'Breaking quantum encryption algorithms', 'Converting symmetric keys into public keys'],
    correct: 0,
    expl: 'A Zero-Knowledge Proof allows a prover to convince a verifier that they know a secret without revealing the secret itself.'
  },

  // ── Network Defense & Protocols ──
  {
    id: 16,
    category: 'Networking',
    q: 'During a standard TCP 3-Way Handshake connection initialization, what is the exact packet sequence transmitted between Client and Server?',
    options: ['SYN -> SYN-ACK -> ACK', 'ACK -> SYN -> SYN-ACK', 'SYN -> ACK -> FIN', 'RST -> SYN -> ACK'],
    correct: 0,
    expl: 'The client sends SYN, the server replies with SYN-ACK, and the client acknowledges with ACK to establish a full-duplex TCP stream.'
  },
  {
    id: 17,
    category: 'Networking',
    q: 'What network scanning technique does Nmap execute by default when run as root with `-sS` flag to avoid completing full TCP handshakes?',
    options: ['TCP SYN Stealth (Half-Open) Scan', 'UDP Ping Sweep', 'FIN Null Scan', 'SCTP Cookie Echo Scan'],
    correct: 0,
    expl: 'SYN scan sends a SYN packet and awaits SYN-ACK, then immediately responds with RST to avoid completing the TCP handshake or logging in simple applications.'
  },
  {
    id: 18,
    category: 'Networking',
    q: 'Which protocol security mechanism prevents ARP Poisoning / Spoofing on modern enterprise layer-2 managed switches?',
    options: ['Dynamic ARP Inspection (DAI) & DHCP Snooping', 'BPDU Guard', 'Port Fast', 'BGP Route Reflection'],
    correct: 0,
    expl: 'Dynamic ARP Inspection (DAI) validates ARP packets in a network by comparing IP-to-MAC bindings against a trusted DHCP snooping database.'
  },
  {
    id: 19,
    category: 'Networking',
    q: 'On which standard port does DNS (Domain Name System) operate for standard queries?',
    options: ['Port 53 (UDP/TCP)', 'Port 80 (TCP)', 'Port 67 (UDP)', 'Port 123 (UDP)'],
    correct: 0,
    expl: 'DNS uses port 53 over UDP for standard resolution queries, and TCP 53 for large responses or zone transfers (AXFR).'
  },
  {
    id: 20,
    category: 'Networking',
    q: 'What is the primary function of a reverse proxy like Nginx or Cloudflare in modern enterprise architecture?',
    options: ['Acting as an intermediary gateway to handle TLS termination, load balancing, and firewall caching in front of origin servers', 'Routing local DHCP requests', 'Decentralizing blockchain nodes', 'Encrypting local hard drive partitions'],
    correct: 0,
    expl: 'A reverse proxy sits in front of web servers to inspect incoming client traffic, terminate SSL, filter malicious payloads, and distribute load.'
  },
  {
    id: 21,
    category: 'Networking',
    q: 'What network tool is universally recognized for capturing and inspecting raw PCAP packet telemetry at the microsecond level?',
    options: ['Wireshark', 'Burp Suite', 'Ghidra', 'Hashcat'],
    correct: 0,
    expl: 'Wireshark is the industry standard deep packet inspection and network protocol analyzer tool.'
  },
  {
    id: 22,
    category: 'Networking',
    q: 'What type of DoS attack floods a target with spoofed SYN packets without responding to SYN-ACKs to exhaust connection state tables?',
    options: ['SYN Flood Attack', 'Smurf Attack', 'Slowloris HTTP Flood', 'BGP Hijack'],
    correct: 0,
    expl: 'A SYN Flood exhausts the target server’s connection queue table (backlog) with half-open connections, preventing legitimate clients from connecting.'
  },

  // ── Linux Systems & Defensive Operations ──
  {
    id: 23,
    category: 'Linux & Systems',
    q: 'In Linux permissions (e.g. `chmod 4755 /bin/su`), what does the leading "4" octal digit signify?',
    options: ['SUID (Set User ID) bit enabled', 'SGID (Set Group ID) bit enabled', 'Sticky Bit enabled', 'Read-only immutable flag'],
    correct: 0,
    expl: 'The 4000 octal permission sets the SUID bit, causing the executable to run with the permissions of the file owner (typically root).'
  },
  {
    id: 24,
    category: 'Linux & Systems',
    q: 'Which file on Linux systems contains one-way hashed user passwords that are readable strictly by the root superuser?',
    options: ['/etc/shadow', '/etc/passwd', '/etc/group', '/etc/security/limits.conf'],
    correct: 0,
    expl: '`/etc/shadow` contains encrypted password hashes and expiration metadata, restricted to root (0400/0000 permissions), while `/etc/passwd` is world-readable.'
  },
  {
    id: 25,
    category: 'Linux & Systems',
    q: 'Which command displays all active TCP and UDP listening sockets alongside their process IDs on a Linux host?',
    options: ['ss -tulpn (or netstat -tulpn)', 'lscpu -a', 'iptables -F', 'systemctl status cron'],
    correct: 0,
    expl: '`ss -tulpn` lists TCP (-t), UDP (-u), listening sockets (-l), process names (-p), and numeric ports (-n).'
  },
  {
    id: 26,
    category: 'Linux & Systems',
    q: 'What is the purpose of Linux SELinux (Security-Enhanced Linux) and AppArmor frameworks?',
    options: ['Mandatory Access Control (MAC) to confine processes to minimal required privileges regardless of UID', 'Disk defragmentation', 'Compiling kernel headers', 'DNS caching'],
    correct: 0,
    expl: 'SELinux/AppArmor enforce Mandatory Access Control (MAC), preventing even root-compromised services from accessing unauthorized files or sockets.'
  },
  {
    id: 27,
    category: 'Linux & Systems',
    q: 'What Linux kernel mechanism allows unprivileged isolation of processes into virtualized root filesystems, UTS, and network stacks used by Docker?',
    options: ['Namespaces and cgroups (Control Groups)', 'Cron and Anacron', 'Systemd timers', 'Chrooted SWAP partitions'],
    correct: 0,
    expl: 'Linux Namespaces provide process isolation (PID, Mount, Network, IPC), while cgroups govern CPU, memory, and I/O resource allocation.'
  },

  // ── Binary Exploitation & Reverse Engineering ──
  {
    id: 28,
    category: 'Binary & PWN',
    q: 'What security mitigation in modern operating systems randomizes the base memory addresses of the stack, heap, and shared libraries upon execution?',
    options: ['ASLR (Address Space Layout Randomization)', 'DEP / NX (No-Execute Bit)', 'Stack Canaries', 'RELRO (Relocation Read-Only)'],
    correct: 0,
    expl: 'ASLR randomizes memory segment locations, making it difficult for attackers to predict reliable exploit jump addresses without a memory leak.'
  },
  {
    id: 29,
    category: 'Binary & PWN',
    q: 'What is a "Stack Canary" in binary compilation defense?',
    options: ['A random integer placed on the stack before the return pointer to detect stack buffer overflows before returning', 'A kernel watchdog timer', 'A compiler macro for dead code elimination', 'A static analysis plugin for Ghidra'],
    correct: 0,
    expl: 'If a buffer overflow overwrites the stack canary value, the `__stack_chk_fail` routine aborts execution immediately before returning to a hijacked address.'
  },
  {
    id: 30,
    category: 'Binary & PWN',
    q: 'When the stack is marked non-executable (NX/DEP), what exploitation technique chains together small machine instructions ending in `ret` to achieve arbitrary code execution?',
    options: ['ROP (Return-Oriented Programming)', 'NOP Sled Shellcoding', 'Heap Spraying', 'Race Condition TOCTOU'],
    correct: 0,
    expl: 'ROP executes existing fragments of binary/library instructions ("gadgets") chained via stack pointers to bypass non-executable memory protections.'
  },
  {
    id: 31,
    category: 'Binary & PWN',
    q: 'Which open-source reverse engineering framework created by the NSA is widely used for multi-architecture disassembly and decompilation?',
    options: ['Ghidra', 'Burp Suite', 'Metasploit', 'Nmap'],
    correct: 0,
    expl: 'Ghidra is a powerful SRE framework developed by the NSA featuring advanced decompiler capabilities across x86, ARM, MIPS, and RISC-V.'
  },
  {
    id: 32,
    category: 'Binary & PWN',
    q: 'In x86_64 assembly architecture, which register holds the address of the next instruction to be fetched and executed?',
    options: ['RIP (Instruction Pointer)', 'RSP (Stack Pointer)', 'RAX (Accumulator)', 'RBP (Base Pointer)'],
    correct: 0,
    expl: 'The 64-bit `RIP` register (EIP in 32-bit) points directly to the next instruction in the code segment.'
  },

  // ── Digital Forensics & Incident Response (DFIR) ──
  {
    id: 33,
    category: 'Forensics & SOC',
    q: 'Why is volatile RAM memory capture the absolute first priority in live incident response triage before powering down a compromised host?',
    options: ['Volatile RAM contains active network connections, decrypted encryption keys, and running process injections that vanish upon power loss', 'RAM contains BIOS firmware updates', 'Hard drives lose data when powered off', 'To calibrate the CPU frequency'],
    correct: 0,
    expl: 'RAM is volatile memory; pulling power destroys memory-only malware artifacts, injected DLLs, uncommitted bash history, and cryptographic keys.'
  },
  {
    id: 34,
    category: 'Forensics & SOC',
    q: 'Which forensic framework is renowned globally for analyzing raw volatile physical memory image dumps (e.g. crash dumps, vmem)?',
    options: ['Volatility Framework', 'John the Ripper', 'SQLmap', 'Aircrack-ng'],
    correct: 0,
    expl: 'Volatility is the premier open-source memory forensics framework for extracting processes, network sockets, DLLs, and passwords from RAM captures.'
  },
  {
    id: 35,
    category: 'Forensics & SOC',
    q: 'What is the purpose of maintaining a strict "Chain of Custody" in digital forensics investigations?',
    options: ['Documenting every individual who handled, transferred, and analyzed digital evidence to ensure court admissibility and integrity', 'Storing encrypted passwords in LDAP', 'Establishing wireless mesh handshakes', 'Configuring VLAN trunking'],
    correct: 0,
    expl: 'Chain of Custody provides verifiable audit trails demonstrating that forensic evidence remained unaltered, authentic, and accounted for at all times.'
  },
  {
    id: 36,
    category: 'Forensics & SOC',
    q: 'In Windows Event Logging, which Event ID explicitly indicates a successful user account authentication logon?',
    options: ['Event ID 4624', 'Event ID 4625 (Failed Logon)', 'Event ID 1102 (Log Cleared)', 'Event ID 7045 (New Service)'],
    correct: 0,
    expl: 'Event ID 4624 records successful logon events, including logon type (interactive, network, RDP, service) and source IP addresses.'
  },
  {
    id: 37,
    category: 'Forensics & SOC',
    q: 'What does a SIEM (Security Information and Event Management) platform like Splunk, Wazuh, or Elastic Security accomplish for a SOC team?',
    options: ['Aggregating, correlating, and analyzing real-time security telemetry logs from endpoints, firewalls, and cloud servers for anomaly detection', 'Automating email marketing campaigns', 'Compiling C++ kernel binaries', 'Managing router RIP tables'],
    correct: 0,
    expl: 'SIEM platforms centralize multi-source log collection, execute cross-correlation threat rules, and alert SOC analysts to active cyber threats.'
  },

  // ── Active Directory & Enterprise Red Teaming ──
  {
    id: 38,
    category: 'Active Directory',
    q: 'What attack technique extracts Kerberos TGS ticket service hashes from Active Directory for offline brute-force cracking of service account passwords?',
    options: ['Kerberoasting', 'Pass-the-Hash', 'DCSync', 'Golden Ticket Injection'],
    correct: 0,
    expl: 'Kerberoasting requests Kerberos TGS tickets for SPN-registered service accounts and extracts the RC4/AES encrypted ticket hash to crack offline.'
  },
  {
    id: 39,
    category: 'Active Directory',
    q: 'Which attack simulates the Directory Replication Service Remote Protocol (MS-DRSR) to dump all Active Directory NTDS.dit domain password hashes from a Domain Controller?',
    options: ['DCSync Attack', 'LLMNR Poisoning', 'AS-REP Roasting', 'BloodHound Bloodhound Query'],
    correct: 0,
    expl: 'DCSync mimics the behavior of a Domain Controller synchronizing replication data to harvest the NTLM hashes of all domain users including krbtgt.'
  },
  {
    id: 40,
    category: 'Active Directory',
    q: 'What open-source graph-theory tool is used by penetration testers to visualize Active Directory attack relationships, hidden privileges, and Domain Admin escalation paths?',
    options: ['BloodHound', 'Nmap', 'Zap', 'Nikto'],
    correct: 0,
    expl: 'BloodHound uses graph theory to reveal unintended hidden permission relationships and shortcut attack paths to Domain Admin in Active Directory.'
  },

  // ── Cloud Security & DevSecOps ──
  {
    id: 41,
    category: 'Cloud Security',
    q: 'What is the well-known link-local IP address used across AWS EC2 instances to query instance metadata and IAM temporary credentials via HTTP?',
    options: ['169.254.169.254', '127.0.0.1', '192.168.1.1', '10.0.0.1'],
    correct: 0,
    expl: '`http://169.254.169.254/latest/meta-data/` is the AWS instance metadata service endpoint, a frequent target in SSRF vulnerability exploits.'
  },
  {
    id: 42,
    category: 'Cloud Security',
    q: 'What fundamental security principle asserts that users, services, and systems must only be granted the minimum permissions strictly necessary to perform their role?',
    options: ['Principle of Least Privilege (PoLP)', 'Defense in Depth', 'Separation of Concerns', 'Open Design Principle'],
    correct: 0,
    expl: 'Least Privilege mandates restricting access rights for accounts to only the resources strictly required for legitimate tasks.'
  },
  {
    id: 43,
    category: 'Cloud Security',
    q: 'What security tool analyzes source code and infrastructure-as-code (IaC) configuration files before deployment to discover hardcoded API keys and secrets?',
    options: ['SAST (Static Application Security Testing) / Secret Scanners', 'DAST (Dynamic Scanning)', 'WAF', 'IDS'],
    correct: 0,
    expl: 'SAST and tools like TruffleHog or GitGuardian scan static codebase history to catch exposed private keys, tokens, and misconfigurations prior to release.'
  },

  // ── Advanced Threats & Zero-Day Concepts ──
  {
    id: 44,
    category: 'Threat Intel',
    q: 'What constitutes a "Zero-Day" (0-day) vulnerability in cybersecurity terminology?',
    options: ['A software security flaw unknown to the vendor, for which zero days of patch availability exist', 'A vulnerability discovered within 24 hours of release', 'A brute-force dictionary attack', 'An expired SSL certificate'],
    correct: 0,
    expl: 'A Zero-Day is a vulnerability that has no vendor patch available because the software creator is either unaware or has had zero days to deploy a fix.'
  },
  {
    id: 45,
    category: 'Threat Intel',
    q: 'What global framework maintained by MITRE categorizes adversary tactics, techniques, and procedures (TTPs) based on real-world threat observations?',
    options: ['MITRE ATT&CK Matrix', 'OWASP Top 10', 'NIST SP 800-53', 'ISO 27001 Annex A'],
    correct: 0,
    expl: 'MITRE ATT&CK is the definitive knowledge base of cyber adversary behavior and operational phases across the cyber kill chain.'
  },
  {
    id: 46,
    category: 'Web Security',
    q: 'What is the purpose of HTTP Subresource Integrity (SRI) `<script integrity="sha384-..." src="...">` tags?',
    options: ['Ensuring third-party CDN scripts have not been modified or compromised by validating their cryptographic hash before execution', 'Speeding up script download rates', 'Translating JavaScript to WebAssembly', 'Bypassing browser AdBlockers'],
    correct: 0,
    expl: 'SRI ensures that if a third-party CDN hosting a JavaScript library is compromised, the browser refuses to execute the tampered script.'
  },
  {
    id: 47,
    category: 'Cryptography',
    q: 'What is the length of an MD5 hash digest output in hexadecimal characters?',
    options: ['32 characters (128 bits)', '64 characters (256 bits)', '40 characters (160 bits)', '16 characters (64 bits)'],
    correct: 0,
    expl: 'MD5 produces a 128-bit digest, represented as a 32-character hexadecimal string.'
  },
  {
    id: 48,
    category: 'Linux & Systems',
    q: 'Which command on Linux displays the real-time dynamic kernel ring buffer and hardware device error messages?',
    options: ['dmesg', 'uname -r', 'df -h', 'killall -9'],
    correct: 0,
    expl: '`dmesg` prints and controls the kernel ring buffer, displaying low-level driver events, memory faults, and hardware states.'
  },
  {
    id: 49,
    category: 'Networking',
    q: 'What standard protocol provides encrypted cryptographic communication for remote shell sessions over untrusted networks?',
    options: ['SSH (Secure Shell)', 'Telnet', 'FTP', 'RDP (unencrypted mode)'],
    correct: 0,
    expl: 'SSH uses public-key cryptography and strong symmetric encryption to replace insecure plaintext protocols like Telnet and rlogin.'
  },
  {
    id: 50,
    category: 'Threat Intel',
    q: 'What is a "Honeypot" in defensive cybersecurity architecture?',
    options: ['A decoy system intentionally configured with vulnerabilities to detect, deflect, and study adversary intrusion tactics', 'An automated antivirus scanner', 'A password manager vault', 'A high-speed DNS resolver'],
    correct: 0,
    expl: 'Honeypots mimic legitimate enterprise assets to lure attackers, enabling early intrusion warning and threat intelligence gathering.'
  },
  {
    id: 51,
    category: 'Web Security',
    q: 'Which type of Cross-Site Scripting (XSS) payload is permanently saved in the backend database and delivered to every victim viewing the page?',
    options: ['Stored (Persistent) XSS', 'Reflected XSS', 'DOM-based XSS', 'Blind CSRF'],
    correct: 0,
    expl: 'Stored XSS embeds malicious script into database records (comments, profile names) which renders on any user browser visiting that resource.'
  },
  {
    id: 52,
    category: 'Active Directory',
    q: 'What is the purpose of a Golden Ticket attack in Kerberos exploitation?',
    options: ['Forging a Kerberos Ticket Granting Ticket (TGT) using the compromised krbtgt NTLM hash to obtain unrestricted Domain Admin persistence', 'Extracting Wi-Fi WPA2 pre-shared keys', 'Cracking BitLocker master keys', 'Spoofing DNS PTR records'],
    correct: 0,
    expl: 'With the krbtgt account hash, an attacker can forge TGTs with arbitrary user identities and group memberships, maintaining indefinite domain dominance.'
  },
  {
    id: 53,
    category: 'Forensics & SOC',
    q: 'In digital forensics, what does the term "Steganography" denote?',
    options: ['The practice of concealing a secret message or payload inside ordinary cover files (images, audio) without altering apparent appearance', 'Encrypting hard drives with BitLocker', 'Recovering deleted partitions', 'Generating rainbow tables'],
    correct: 0,
    expl: 'Steganography hides the very existence of communication by encoding secret bytes inside media carriers (e.g. least significant bits of PNG pixels).'
  },
  {
    id: 54,
    category: 'Binary & PWN',
    q: 'What condition causes an Integer Overflow vulnerability in low-level C/C++ applications?',
    options: ['An arithmetic calculation exceeding the maximum value an integer variable type can store, wrapping around to a small or negative value', 'Accessing uninitialized pointers', 'Dividing by zero', 'Freeing memory twice'],
    correct: 0,
    expl: 'Integer overflows occur when a calculation exceeds the maximum storage capacity of the variable type (e.g. 0xFFFFFFFF + 1 = 0 in 32-bit unsigned), leading to undersized memory allocations.'
  },
  {
    id: 55,
    category: 'Cloud Security',
    q: 'What is the purpose of implementing Infrastructure-as-Code (IaC) drift detection in cloud security?',
    options: ['Detecting unmanaged manual changes made directly in cloud consoles that violate declarative security baseline definitions', 'Compressing Kubernetes pod containers', 'Optimizing database query latencies', 'Generating SSL certificates'],
    correct: 0,
    expl: 'Drift detection identifies out-of-band modifications made directly in cloud dashboards that diverge from approved GitOps infrastructure templates.'
  }
];

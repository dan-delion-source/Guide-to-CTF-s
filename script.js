/* ============================================================
   CTF Blog — Interactive Script
   - Reading progress bar
   - TOC scroll highlight
   - Code block copy buttons
   - Interactive terminal emulator
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // -------- Reading Progress Bar --------
  const progressBar = document.getElementById('progress-bar');

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = progress + '%';
  }

  // -------- TOC Active Highlight --------
  const tocLinks = document.querySelectorAll('.toc-list a');
  const sections = [];

  tocLinks.forEach(link => {
    const id = link.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) sections.push({ id, el, link });
  });

  function updateTOC() {
    const scrollY = window.scrollY + 120;
    let current = sections[0];

    for (const s of sections) {
      if (s.el.offsetTop <= scrollY) current = s;
    }

    tocLinks.forEach(l => l.classList.remove('active'));
    if (current) current.link.classList.add('active');
  }

  // -------- Nav Links Active --------
  const navLinks = document.querySelectorAll('.nav-links a');

  function updateNavLinks() {
    const scrollY = window.scrollY + 120;
    let currentId = '';

    for (const s of sections) {
      if (s.el.offsetTop <= scrollY) currentId = s.id;
    }

    navLinks.forEach(l => {
      const href = l.getAttribute('href').slice(1);
      l.classList.toggle('active', href === currentId);
    });
  }

  // Combined scroll handler
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateProgress();
        updateTOC();
        updateNavLinks();
        ticking = false;
      });
      ticking = true;
    }
  });

  // Initial call
  updateProgress();
  updateTOC();

  // -------- Copy Buttons for Code Blocks --------
  document.querySelectorAll('.code-block-wrapper').forEach(wrapper => {
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';

    btn.addEventListener('click', () => {
      const code = wrapper.querySelector('code');
      if (!code) return;
      const text = code.textContent;
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = 'Copy';
          btn.classList.remove('copied');
        }, 2000);
      });
    });

    wrapper.appendChild(btn);
  });

  // -------- Interactive Terminal --------
  const termToggle = document.getElementById('terminal-toggle');
  const termWidget = document.getElementById('terminal-widget');
  const termBody = document.getElementById('terminal-body');
  const termInput = document.getElementById('terminal-input');
  let termOpen = false;

  termToggle.addEventListener('click', () => {
    termOpen = !termOpen;
    termWidget.classList.toggle('open', termOpen);
    termToggle.textContent = termOpen ? '✕' : '⌘';
    if (termOpen) {
      termInput.focus();
      if (termBody.children.length === 0) {
        printLines([
          { text: '┌──────────────────────────────────────┐', cls: 't-green' },
          { text: '│  CTF Guide — Interactive Terminal     │', cls: 't-green t-bold' },
          { text: '│  Type "help" to see commands          │', cls: 't-muted' },
          { text: '└──────────────────────────────────────┘', cls: 't-green' },
          { text: '' }
        ]);
      }
    }
  });

  termInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const cmd = termInput.value.trim();
      termInput.value = '';
      if (!cmd) return;

      printLine('$ ' + cmd, 't-cyan');
      processCommand(cmd.toLowerCase());
      termBody.scrollTop = termBody.scrollHeight;
    }
  });

  function printLine(text, cls = '') {
    const div = document.createElement('div');
    div.className = 't-line ' + cls;
    div.textContent = text;
    termBody.appendChild(div);
  }

  function printLines(lines) {
    lines.forEach(l => printLine(l.text, l.cls || ''));
  }

  function processCommand(cmd) {
    const commands = {
      help: () => {
        printLines([
          { text: 'Available commands:', cls: 't-green t-bold' },
          { text: '  help        — show this message', cls: 't-muted' },
          { text: '  about       — about this guide', cls: 't-muted' },
          { text: '  nmap        — quick nmap cheatsheet', cls: 't-muted' },
          { text: '  gobuster    — gobuster cheatsheet', cls: 't-muted' },
          { text: '  hashcat     — hashcat cheatsheet', cls: 't-muted' },
          { text: '  linpeas     — linpeas usage', cls: 't-muted' },
          { text: '  cat flag.txt— find the flag 🏴', cls: 't-muted' },
          { text: '  whoami      — who are you?', cls: 't-muted' },
          { text: '  uname       — system info', cls: 't-muted' },
          { text: '  decode      — decode a secret', cls: 't-muted' },
          { text: '  matrix      — ███████████████', cls: 't-muted' },
          { text: '  secret      — ???', cls: 't-muted' },
          { text: '  clear       — clear terminal', cls: 't-muted' },
          { text: '' }
        ]);
      },

      about: () => {
        printLines([
          { text: 'CTF Guide v1.0', cls: 't-green t-bold' },
          { text: 'A beginner\'s guide to Capture The Flag challenges.', cls: '' },
          { text: 'Built for hackers, by hackers.', cls: 't-muted' },
          { text: '' }
        ]);
      },

      nmap: () => {
        printLines([
          { text: '── Nmap Cheatsheet ──', cls: 't-green t-bold' },
          { text: '  nmap <ip>                  Basic scan', cls: '' },
          { text: '  nmap -sC -sV <ip>         Scripts + versions', cls: '' },
          { text: '  nmap -p- <ip>             All 65535 ports', cls: '' },
          { text: '  nmap -sU <ip>             UDP scan', cls: '' },
          { text: '  nmap -A <ip>              Aggressive scan', cls: '' },
          { text: '' }
        ]);
      },

      gobuster: () => {
        printLines([
          { text: '── Gobuster Cheatsheet ──', cls: 't-green t-bold' },
          { text: '  gobuster dir -u http://<ip> -w <wordlist>', cls: '' },
          { text: '  Wordlists:', cls: 't-muted' },
          { text: '    /usr/share/wordlists/dirb/common.txt', cls: '' },
          { text: '    /usr/share/seclists/.../medium.txt', cls: '' },
          { text: '' }
        ]);
      },

      hashcat: () => {
        printLines([
          { text: '── Hashcat Cheatsheet ──', cls: 't-green t-bold' },
          { text: '  -m 0      MD5', cls: '' },
          { text: '  -m 100    SHA1', cls: '' },
          { text: '  -m 1000   NTLM', cls: '' },
          { text: '  -m 1800   sha512crypt', cls: '' },
          { text: '  hashcat -m 0 hash.txt rockyou.txt', cls: 't-cyan' },
          { text: '' }
        ]);
      },

      linpeas: () => {
        printLines([
          { text: '── LinPEAS ──', cls: 't-green t-bold' },
          { text: '  curl -L https://github.com/peass-ng/...linpeas.sh | sh', cls: '' },
          { text: '  Look for RED and YELLOW highlights', cls: 't-yellow' },
          { text: '  Then check GTFOBins for any SUID results', cls: '' },
          { text: '' }
        ]);
      },

      'cat flag.txt': () => {
        printLines([
          { text: '', cls: '' },
          { text: '  ╔═══════════════════════════════════════╗', cls: 't-green' },
          { text: '  ║  FLAG{c7f_1s_4w3s0m3_g37_h4ck1ng}    ║', cls: 't-green t-bold' },
          { text: '  ╚═══════════════════════════════════════╝', cls: 't-green' },
          { text: '', cls: '' },
          { text: '  🏴 Congratulations! You found the flag!', cls: 't-yellow' },
          { text: '  Keep this energy. Go hack some boxes.', cls: 't-muted' },
          { text: '' }
        ]);
      },

      whoami: () => {
        printLine('hacker_in_training', 't-green');
        printLine('');
      },

      uname: () => {
        printLine('CTFGuide OS 1.0 - HackTheWeb Edition', 't-cyan');
        printLine('');
      },

      decode: () => {
        printLines([
          { text: 'Encoded message found:', cls: 't-yellow' },
          { text: '  Q1RGe2gwcGVfeW91X2VuajB5X3RoMXN9', cls: '' },
          { text: '', cls: '' },
          { text: 'Hint: That\'s Base64. Try:', cls: 't-muted' },
          { text: '  echo "Q1RGe2gwcGVfeW91X2VuajB5X3RoMXN9" | base64 -d', cls: 't-cyan' },
          { text: '  → CTF{h0pe_you_enj0y_th1s}', cls: 't-green' },
          { text: '' }
        ]);
      },

      matrix: () => {
        const chars = '01アイウエオカキクケコサシスセソ';
        for (let i = 0; i < 8; i++) {
          let line = '';
          for (let j = 0; j < 40; j++) {
            line += chars[Math.floor(Math.random() * chars.length)];
          }
          printLine(line, 't-green');
        }
        printLine('');
        printLine('Wake up, Neo...', 't-green t-bold');
        printLine('');
      },

      secret: () => {
        printLines([
          { text: '🔒 ACCESS DENIED', cls: 't-red t-bold' },
          { text: '  Just kidding. The real secret is:', cls: 't-muted' },
          { text: '  Consistency > talent. Hack daily.', cls: 't-yellow' },
          { text: '  Even 30 minutes a day compounds.', cls: 't-muted' },
          { text: '' }
        ]);
      },

      clear: () => {
        termBody.innerHTML = '';
      }
    };

    if (commands[cmd]) {
      commands[cmd]();
    } else {
      printLine('command not found: ' + cmd, 't-red');
      printLine('Type "help" for available commands.', 't-muted');
      printLine('');
    }
  }

});

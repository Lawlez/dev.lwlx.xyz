// Post index mirrored from Lawlez/dev.lwlx.xyz md/blog/*.md frontmatter (published: true), newest first.
window.LWLX_POSTS = [
  { slug: 'types-of-sql-injection', title: 'Types of SQL Injection', subtitle: 'Dissection of in-band, inferential, and out-of-band attacks — with a payload cheat sheet.', ts: 1777075200000, tags: ['sqli', 'web', 'pentesting'], kind: 'guide', hex: '27 4f 52 20 31 3d 31\n3b 2d 2d', payload: "' OR 1=1;--" },
  { slug: 'privat1', title: 'privat1: Adversarial Perturbations for Image Privacy', ts: 1774569600000, tags: ['ml', 'privacy', 'research'], kind: 'research' },
  { slug: 'sustainable-daily', title: 'Sustainable Daily: Shampoo & Soap', ts: 1717940684000, tags: ['off-topic', 'hover to declassify'], redacted: true },
  { slug: 'data-protection-in-ch', title: 'New Data Protection Law in Switzerland', ts: 1682699889869, tags: ['dsg', 'gdpr', 'privacy'] },
  { slug: 'securing-graphql', title: 'A Guide on Securing a GraphQL Endpoint', ts: 1670852515304, tags: ['api', 'graphql', 'guides'] },
  { slug: 'using-netcat', title: 'Using netcat to connect to a Reverse Shell', ts: 1670051028917, tags: ['nc', 'networking', 'writeup'] },
  { slug: 'htb-obfsc4t10n', title: 'HTB: oBfsC4t10n', badge: 'HARD', ts: 1651952772222, tags: ['ctf', 'htb', 'writeup'] },
  { slug: 'htb-babybonechewer', title: 'HTB: baby BoneChewerCon', badge: 'EASY', ts: 1651855631809, tags: ['ctf', 'htb', 'machine'] },
  { slug: 'linux-filesystem', title: 'The Linux Filesystem', ts: 1651542089380, tags: ['linux', 'basics'] },
  { slug: 'htb-not-art', title: 'HTB: Not Art', badge: 'HARD', ts: 1643383870315, tags: ['ctf', 'htb', 'stego'] },
  { slug: 'filesharing-for-pentesters', title: 'Quick filesharing techniques for Pentesters', ts: 1641383870315, tags: ['pentesting', 'cheatsheet'] },
  { slug: 'cyber-santa', title: 'HTB: Cyber Santa CTF', ts: 1638891629934, tags: ['ctf', 'htb', 'writeup'] },
  { slug: 'emdeefiveforlife', title: 'HTB: emdee five for life', badge: 'EASY', ts: 1632890871205, tags: ['ctf', 'htb', 'web'] },
  { slug: 'subdomain-enumeration', title: 'Subdomain enumeration cheatsheet', ts: 1631383870315, tags: ['recon', 'cheatsheet'] },
  { slug: 'htb-black-hole', title: 'HTB: Black Hole', badge: 'EASY', ts: 1611757758022, tags: ['ctf', 'htb', 'forensics'] },
  { slug: 'hacker101-tempimage', title: 'Hacker101 CTF: TempImage', badge: 'MODERATE', ts: 1611357758022, tags: ['ctf', 'hacker101', 'web'] },
  { slug: 'hacker101-photo-gallery', title: 'Hacker101 CTF: Photo Gallery', badge: 'MODERATE', ts: 1609676431536, tags: ['ctf', 'hacker101', 'sqli'] },
  { slug: 'curl-cheatsheet', title: 'The cURL cheat sheet', ts: 1609416432536, tags: ['curl', 'cheatsheet'] },
  { slug: 'wpad-mitm', title: 'MitM using WPAD Proxy Protocol', ts: 1605802028864, tags: ['mitm', 'windows', 'networking'] },
  { slug: 'x-device-encryption', title: 'Consistent Encryption in Node / PHP / Browser / openSSL', ts: 1603967203286, tags: ['crypto', 'javascript'] },
  { slug: 'sick-tools', title: 'A Collection of useful Security and DevOps tools', ts: 1600786088187, tags: ['tools', 'devops'] },
].map((p, i, a) => ({ ...p, index: '0x' + (0x15 - i).toString(16).padStart(2, '0') }));

window.lwlxDate = (ts, long) => {
  const d = new Date(ts), dd = String(d.getUTCDate()).padStart(2, '0'), mm = String(d.getUTCMonth() + 1).padStart(2, '0'), y = String(d.getUTCFullYear());
  return `${dd}.${mm}.${long ? y : y.slice(2)}`;
};
window.lwlxOffset = (n) => (n * 16).toString(16).padStart(8, '0');

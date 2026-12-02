# ⛵ GRAND LINE — The Security Engineer's Roadmap

A **One Piece–themed, Candy Crush–style interactive roadmap** that takes you from
zero to Security Engineer: **35 modules across 9 islands**, every one loaded with
real, community-proven learning resources (mostly free), a hands-on checkpoint,
and a bounty to earn.

**Live map:** https://diavolo148888.github.io/grand-line-security-roadmap/

---

## How it works

- **The map is the curriculum.** Scroll the Grand Line from East Blue to Laugh Tale.
  Each island is a skill domain; each node is a module with curated resources and
  a "Trial" — a concrete, portfolio-worthy deliverable.
- **Clear modules to raise your bounty.** Progress is saved in your browser
  (localStorage — no account, no tracking). Your ship sails with you.
- **Soft-locking, not gatekeeping.** Nodes past your current position show a lock,
  but everything is clickable — learn out of order if you want.
- **Laugh Tale is the finish line.** Five capstone trials (homelab, writeups, OSS
  PRs, CTF season, a talk) worth a warlord's bounty each.

## The islands

| # | Island | Domain | Modules |
|---|--------|--------|---------|
| 1 | East Blue | Foundations — OS, Linux, networking, scripting, Git, OSINT | 6 |
| 2 | Alabasta | Web exploitation — OWASP, PortSwigger Academy, auth, APIs | 5 |
| 3 | Skypiea | Cryptography — foundations, Cryptopals, TLS/PKI | 3 |
| 4 | Water 7 | Offensive security — Windows/AD, scanning, privesc, pentest cycle | 5 |
| 5 | Thriller Bark | Malware & RE — pwn.college, Ghidra, malware triage | 3 |
| 6 | Marineford | Blue team — SOC/SIEM, traffic analysis, DFIR, threat intel, detection engineering | 5 |
| 7 | Punk Hazard | Cloud & DevSecOps — AWS, Kubernetes, supply chain, threat modeling | 4 |
| 8 | Wano | Mastery — red team ops, exploit dev, architecture & GRC, career | 4 |
| 9 | Laugh Tale | The One Piece — five capstone trials | 5 |

**≈ 950 hours total — roughly 18–24 months at 8–12 focused hours a week.**

## Run it locally

```bash
git clone git@github.com:Diavolo148888/grand-line-security-roadmap.git
cd grand-line-security-roadmap
python -m http.server 8000
# open http://localhost:8000
```

No build step, no framework, no dependencies beyond two Google Fonts. Pure
HTML/CSS/JS — the whole map renders from `js/data.js`, so extending the roadmap
is a data edit, not a code change.

## Contributing / extending

Edit `js/data.js`:

```js
{ id: "m36", title: "Your module", est: 20, bounty: 50000000,
  desc: "...", objectives: ["..."], 
  resources: [{ n: "Name", u: "https://...", t: "course", note: "why" }],
  checkpoint: "A concrete deliverable." }
```

Resource types map to badges: `path · course · book · docs · labs · ctf · tool · video · guide · article · paper`.

## Credits & legal

- One Piece is © **Eiichiro Oda / Shueisha / Toei Animation**. This is a
  non-commercial fan project with no affiliation; bounty figures are thematic.
- All linked learning resources belong to their creators. The heavy lifting here
  stands on: PortSwigger Web Security Academy, TryHackMe, OverTheWire,
  pwn.college, Cryptopals, MITRE ATT&CK, CyberDefenders, LetsDefend,
  malware-traffic-analysis.net, and the OWASP projects.
- Roadmap structure informed by community references incl. roadmap.sh and
  Paul Jerimy's certification roadmap.

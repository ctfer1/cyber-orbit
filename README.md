# CyberOrbit Learning Lab

A browser-based cybersecurity learning prototype for curious young learners (roughly ages 10–14) and beginners. The enterprise-inspired cases are fictional; there are no live security integrations or response actions. In real life, don't open suspicious links; ask a trusted adult for help.

**Live app:** https://cyber-orbit.vercel.app  
**Source:** https://github.com/ctfer1/cyber-orbit

## Getting started

Requires Node.js 20.19+ (or 22.12+) and npm. From this directory:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite. To check types and create a production build, run `npm.cmd run build`; `npm.cmd run preview` serves the build locally.

The Vercel project was deployed with the CLI and is not currently connected to GitHub for automatic deployments. A GitHub push alone does not update the live site.

## What's included

- A focused single-page experience that suggests one next activity, with optional mission selection, completion badges and locally saved progress. There are no streaks or time limits.
- An interactive 3D network lesson using React Three Fiber and Three.js, with keyboard-accessible equivalent node buttons and an enterprise firewall case.
- Four additional enterprise-inspired lessons covering phishing, malware and endpoints, SIEM/XDR, and incident response. Explore one clue at a time and work through a guided question challenge, with feedback and optional references.
- A separate fictional phishing investigation with evidence, a timeline, choices and explanatory feedback.
- Responsive layouts and a reduced-motion toggle that starts with the system preference. All progress is stored in this browser using localStorage, where available.

## Prototype limitations

The five modules use illustrative fictional enterprise cases, not actual incident records; they are introductory and do not cover every enterprise workflow. There is no account system, backend, real telemetry, threat intelligence or real-world security response. Progress is browser-local and clearing site data removes it; it doesn't sync between devices. The 3D scene requires WebGL; the node controls and lesson content remain usable if WebGL is unavailable. Some low-powered devices may render the 3D view slowly. Further-reading links point to external resources intended for older learners and trusted adults.

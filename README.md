# Cert Study Lab

A free, mobile-friendly practice platform for **CompTIA Security+ (SY0-701)** and **A+ Core 1 / Core 2 (220-1201 / 220-1202)**.

**Live site:** https://YOUR-USERNAME.github.io/cert-study-lab/

## What's inside
- **Practice:** fresh, randomized questions every set in four modes: Walkthrough, Tutors for Dummies, Tutor and timed Exam practice (90 questions, 90 minutes).
- **Pretest:** about 40 questions covering every SY0-701 objective, with a study path ordered by exam weight.
- **PBQ lab:** performance-based questions only. Firewall rule builder, hardening configs, log analysis, a Windows/Linux terminal simulator, drag-to-match and ordering.
- **Lessons:** 120 lesson notes that follow the order and titles of Professor Messer's free SY0-701 course, each with a Practice button.
- **Flashcards, study plan, ports reference and subnet calculator.**

## Use it on your phone
Open the live site, then use **Share → Add to Home Screen** (iPhone) or **Install app** (Android/Chrome). After the first visit it also works offline.

Progress is saved in your browser only. Use **Export progress / Import progress** at the bottom of the page to move it between devices.

## Notes
Unofficial study aid, not affiliated with or endorsed by CompTIA, Professor Messer or CyberKraft. Exam domains, weights and passing scores come from CompTIA's published exam pages (checked November 2026). All questions and notes are original practice material, not real exam content.

## Development
The site is a single static `index.html` built from `src/` by `node build.js` (which also writes `sw.js`). `test/ui.js` runs a Playwright smoke test at phone, tablet and desktop sizes.

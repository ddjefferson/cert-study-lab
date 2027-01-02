# Cert Study Lab

A free, mobile-friendly practice platform for **CompTIA Security+ (SY0-701)**, **Network+ (N10-009)**, **A+ Core 1 / Core 2 (220-1201 / 220-1202)** and the **ServiceNow Certified System Administrator (CSA)**.

**Live site:** https://ddjefferson.github.io/cert-study-lab/

## What's inside
- **Practice:** fresh, randomized questions every set in four modes: Walkthrough, Tutors for Dummies, Tutor and timed Exam practice (90 questions, 90 minutes). Every answer, right or wrong, gets a detailed explanation: why the correct answer is right, how the question's clue words point to it, why your pick is wrong, why each other choice is wrong, and the exam tell to remember, with a link to the matching Messer lesson.
- **Guided exam:** press Start and watch a simulated exam being taken. Each question's key words are highlighted one at a time, wrong answers are crossed out with the reason, the correct answer is selected, and then it is explained. Play, pause, step, change speed or skip.
- **Network+ N10-009:** about 90 scenarios and 220 key terms across all 25 objectives, 86 lesson notes that follow Professor Messer's free N10-009 course, subnetting and binary drills, OSI/DNS/tools/attack matching PBQs, troubleshooting-method ordering, firewall rules, switch and Wi-Fi config, and terminal practice.
- **ServiceNow CSA:** about 80 scenarios and 150 key terms across the six January 2026 blueprint domains (7/10/20/20/30/13%), 37 lesson notes, 60-question timed exams, matching drills (tables, catalog items, rule timing, navigation) and ordering drills (import steps, update sets, REQ/RITM/SCTASK, knowledge lifecycle).
- **Pretest:** about 40 questions covering every SY0-701 objective, with a study path ordered by exam weight.
- **PBQ lab:** performance-based questions only. Firewall rule builder, hardening configs, log analysis, a Windows/Linux terminal simulator, drag-to-match and ordering.
- **Lessons:** 120 lesson notes that follow the order and titles of Professor Messer's free SY0-701 course, each with a Practice button.
- **Flashcards:** spaced-repetition decks for acronyms, key terms (filter by domain), ports, commands and tools, commonly confused concepts and Messer lesson exam tells, plus a deck of your weak cards.
- **Free resources:** links to Professor Messer's free course, study groups and pop quizzes, CompTIA's objectives, CyberKraft PBQ videos and r/CompTIA.
- **Study plan, ports reference and subnet calculator.**

## Use it on your phone
Open the live site, then use **Share → Add to Home Screen** (iPhone) or **Install app** (Android/Chrome). After the first visit it also works offline.

Progress is saved in your browser only. Use **Export progress / Import progress** at the bottom of the page to move it between devices.

## Notes
Unofficial study aid, not affiliated with or endorsed by CompTIA, ServiceNow, Professor Messer or CyberKraft. Exam domains, weights and passing scores come from CompTIA's published exam pages (checked November 2026; Network+ December 2026). All questions and notes are original practice material, not real exam content.

## Development
The site is a single static `index.html` built from `src/` by `node build.js` (which also writes `sw.js`). `test/ui.js` runs a Playwright smoke test at phone, tablet and desktop sizes.

## AML Prep Lab (ACAMS prep)
A second, separate site lives in `acams/` and is published at https://ddjefferson.github.io/cert-study-lab/acams/

It has an 8-section study guide (also as PDFs in `acams/pdf/`), 74 practice questions with timed exam mode, 68 spaced-repetition flashcards, red-flag scenarios, a study plan and a cost-saving page. It is an unofficial study aid built from public sources and does not reproduce ACAMS content.

To change content, edit `acams-src/content_guide.py` or `acams-src/content_quiz.py` and run `python3 acams-src/build.py` (needs `reportlab`). That regenerates `acams/data.js` and the PDFs.

## ServiceNow CSA Prep Lab

A third, separate static site lives in `servicenow/` and is published at https://ddjefferson.github.io/cert-study-lab/servicenow/

It has a study guide for six domains, 164 original practice questions (not real exam questions) with domain drills, a weakest-first drill, a timed 60-question / 90-minute mock and a readiness score, 10 hands-on labs for a free Personal Developer Instance, 20 junior-admin scenarios, 15 interview questions with EXAMPLE answers, a portfolio README template and 30-day and 90-day plans. Progress is saved in the browser only (localStorage key `sncsa.v1`) and all lab data is invented.

Exam facts on the site carry a source and the date checked. Anything that could not be verified on an official page is marked UNVERIFIED. Confirm the current blueprint, release and fee on ServiceNow's own pages before booking.

To change content, edit `servicenow/sn-content.js` (guide, labs, plans) or `servicenow/sn-questions.js` (questions). There is no build step.

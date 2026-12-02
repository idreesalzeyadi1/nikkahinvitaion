# Royal Shia Muslim Nikaah & Reception Digital Invitation

An interactive, multi-stage digital wedding invitation designed for **Sayyed Mohammad Naqi & Sayyeda Tafsir Fatema**.

## Features
- **Stage 1 — Royal Sealed Curtain Gate:** Embossed dark-red and gold curtain gate with a glowing **Ya Ali (110)** seal button that parts the curtains and starts ambient melody.
- **Stage 2 — Sacred Shia Muslim Intro:** Rotating Islamic 8-point geometry, *Bismillah*, respectful invocations to **Maula Ali (A.S.)** & **Bibi Fatematuz Zahra (S.A.)**, and Urdu couplets.
- **Stage 3 — Scrollable Invitation & Countdown Podium:** Live countdown timer to **19 January 2027, 7:00 PM**, Nikaah & Reception schedule, a clickable **Hussainy Hall (Kodinar, Gujarat)** venue card that opens Google Maps directions, `.ics` calendar download, and interactive **Salawat counter** starting at `110`.
- **Wedding audio:** Plays `alzahra.mp3` when the invitation opens where browser autoplay is permitted. Some browsers require a tap on the invitation seal or music control before sound can start.
- **Family RSVP:** Guests can share their name, attendance, family guest count, optional contact, and duas in a neatly formatted WhatsApp message with the event and venue details. They must tap **Send** in WhatsApp; this static site does not send messages automatically or require a backend.

## Project Structure
```text
shia-nikaah-invitation/
├── index.html   # Main HTML structure for all 3 interactive stages
├── style.css    # Dark red & gold royal styling, animations, and responsive layout
├── script.js    # Stage transitions, live countdown, Web Audio melody, and particles
├── alzahra.mp3  # Wedding audio
└── README.md    # Project overview & GitHub deployment guide
```

## How to Run Locally in VS Code
1. Extract this ZIP folder and open `shia-nikaah-invitation` in **Visual Studio Code**.
2. Right-click `index.html` and choose **Open with Live Server** (or open `index.html` directly in your browser).
3. Push to GitHub and deploy directly on **Vercel**, **Netlify**, or **GitHub Pages**.

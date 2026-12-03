# Royal Shia Muslim Nikaah & Reception Digital Invitation

An interactive, multi-stage digital wedding invitation designed for **Sayyed Mohammad Naqi & Sayyeda Tafsir Fatema**.

## Features
- **Stage 1 — Royal Sealed Curtain Gate:** Embossed dark-red and gold curtain gate with a glowing **Ya Ali (110)** seal button that parts the curtains and starts ambient melody.
- **Stage 2 — Sacred Shia Muslim Intro:** Rotating Islamic 8-point geometry, *Bismillah*, respectful invocations to **Maula Ali (A.S.)** & **Bibi Fatematuz Zahra (S.A.)**, and Urdu couplets.
- **Stage 3 — Scrollable Invitation & Countdown Podium:** Live countdown timer to **19 January 2027, 7:00 PM**, Nikaah & Reception schedule, a clickable **Hussainy Hall (Kodinar, Gujarat)** venue card that opens Google Maps directions, `.ics` calendar download, and interactive **Salawat counter** starting at `110`.
- **Wedding audio:** Starts when the guest opens the invitation or taps the music control, respecting browser audio permissions.
- **Family RSVP:** Saves the guest's name, attendance, family guest count, optional phone number, and duas to Cloud Firestore. Each browser profile can submit once; a returning browser that submitted already will not see the reminder again. A gentle reminder appears 30 seconds after the invitation gate opens if no response is recorded on that browser.
- **Admin dashboard:** `admin.html` uses Firebase Email/Password sign-in and displays live RSVP totals and submission details. Firestore rules restrict reads to the authorized organizer email.

## Project Structure
```text
shia-nikaah-invitation/
├── index.html   # Main HTML structure for all 3 interactive stages
├── style.css    # Dark red & gold royal styling, animations, and responsive layout
├── script.js    # Stage transitions, live countdown, Web Audio melody, and particles
├── alzahra.mp3  # Wedding audio
├── firebase.js  # Firebase app, Auth, and Firestore setup
├── rsvp.js      # Public RSVP submission
├── firestore.rules # RSVP database access rules
├── admin.html   # Organizer-only RSVP dashboard
└── README.md    # Project overview & GitHub deployment guide
```

## Firebase setup
1. In Firebase Console, create a **Cloud Firestore** database for project `wedinf`.
2. Confirm **Authentication → Sign-in method → Email/Password** is enabled. Add the organizer account `Mohammadnaqi@gmail.com` in **Authentication → Users** if it does not exist yet.
3. In **Firestore Database → Rules**, publish the contents of `firestore.rules`. These rules allow guests to submit validated RSVP records, but only the organizer email can read them.
4. Deploy the site to Vercel. Open `/admin.html` and sign in with the organizer's Firebase email and password.

The Firebase web configuration in `firebase.js` identifies the public web app; it is not an admin credential. Keep the Firestore rules published before accepting RSVPs. Do not add a public admin sign-up page or loosen the read rules.

The one-submission check uses a persistent browser-local device ID and a create-only Firestore document. It prevents repeat submissions from the same browser profile, but clearing browser storage or using another browser/device can bypass it. This static Firebase setup does not enforce limits by IP address.

## Run locally
Serve the project over HTTP (for example, with VS Code Live Server). Firebase module imports do not work when opening `index.html` directly using a `file://` URL. Deploy the same static files to Vercel, Netlify, or GitHub Pages after completing Firebase setup.

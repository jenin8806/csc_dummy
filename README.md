# Cyber Security Club ITNU — MERN Stack Platform 🛡️⚡

The official full-stack web application for **Cyber Security Club, Institute of Technology, Nirma University (ITNU)**.

Built with the **MERN Stack** (MongoDB, Express.js, React + Vite, Node.js) featuring a clean, minimalist editorial dark-mode aesthetic with institutional typography and real-time telemetry.

---

## 📁 Project Structure

```
Cyber_Security_club/
├── frontend/                   # React + Vite Frontend
│   ├── src/
│   │   ├── components/         # Modular Components (Navbar, HUD, Hero, Bento, etc.)
│   │   │   ├── Navbar.jsx
│   │   │   ├── MouseTrackerHUD.jsx
│   │   │   ├── ScrollTracker.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── StatsSection.jsx
│   │   │   ├── ManifestoSection.jsx
│   │   │   ├── BentoGridTracks.jsx
│   │   │   ├── TerminalCLI.jsx
│   │   │   ├── CipherCTFLab.jsx
│   │   │   ├── EventsSection.jsx
│   │   │   ├── CouncilSection.jsx
│   │   │   ├── FAQSection.jsx
│   │   │   ├── RecruitmentModal.jsx
│   │   │   ├── CyberCanvas.jsx
│   │   │   └── Footer.jsx
│   │   ├── App.jsx
│   │   ├── index.css           # Minimalist Design System
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── backend/                    # Express.js & MongoDB Backend
│   ├── models/                 # Mongoose Schemas (Applicant, Flag, RSVP)
│   ├── routes/                 # REST APIs (/recruitment, /ctf, /events)
│   └── server.js
├── package.json                # Root package with concurrently runner
└── README.md
```

---

## ⚡ How to Run

### 1. Run Everything Together (Root Folder)
```powershell
# In Cyber_Security_club root:
npm run dev
```

---

### 2. Or Run Separately in 2 Terminals

#### **Terminal 1: Backend (Express API)**
```powershell
# From root folder:
npm run backend
# Or: node backend/server.js
```
👉 Server runs on: `http://localhost:5000`

#### **Terminal 2: Frontend (React + Vite)**
```powershell
cd frontend
npm run dev
```
👉 Frontend runs on: `http://localhost:3000` *(or assigned Vite port)*

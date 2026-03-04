# 📚 SUMTEO (숨터)

**"We close books alone, but we finish them together."**  
SUMTEO is a social utility platform that digitizes the immersive reading "flow" experienced at a cafe or a library. By leveraging the WorldLand EVM, it records users' reading achievements as permanent on-chain proofs of finish.

[Korean Version 🇰🇷](./README.md)

---

## 🚀 The Problem & Solution

**Problem:** Sixty percent of adults today fail to finish even a single book a year. This isn't just about willpower; it's the environment—we read isolated and alone.  
**Solution:** SUMTEO puts users in an online, visual shared space. As you take a virtual seat, an hourglass begins visualizing your focus. Sitting among others creates passive social pressure and motivation, keeping you engaged till the end.

## ✨ Core Features

- **Digital Focus Space (Metaverse):** A WebGL-based pixel-art forest designed to share the reading atmosphere with strangers.
- **Focus Timer:** The hourglass tracks genuine session blocks instantly as you "sit" at a spot.
- **Proof of Finish (Reading Verification):** Users pass quizzes (created by other users) or author their own reviews. Once verified, this meta-data is recorded as an immutable on-chain transaction.
- **Rewarding Habits:** By actively reading and contributing knowledge, readers accumulate rewards and forge connections to discover their next read.

## 🌍 Why the WorldLand Blockchain?

We chose the **WorldLand Network** to surpass the bipolar issues of traditional apps (ephemeral Web2 databases) and legacy blockchains (e.g., Ethereum's exorbitant transaction fees).

- **Infinite Preservation:** Even if the SUMTEO service shuts down, the user's reading legacy forever lives in their decentralized wallet.
- **Unbeatable Cost-Efficiency:** Standard verification transactions cost fractions of a cent (< 0.1 KRW). This paves the path for massive daily adoption without bleeding users' funds.

---

## 🛠️ Technology Stack

- **Frontend Stack:** Next.js (App Router), React, TailwindCSS, WebGL
- **Smart Contracts Hub:** Solidity, Foundry (Forge/Cast)
- **Network Used:** WorldLand EVM

---

## 💻 Local Setup & Usage

### 1. Installation

```bash
npm install
```

### 2. Smart Contract Build

Make sure you have `Foundry` explicitly installed. Building and deploying test files:

```bash
forge build
forge test
```

### 3. Run Client Environment

Configure your secrets in an `.env` (or `.env.local`), then kickstart your local host.

```bash
npm run dev
```

Browse `http://localhost:3000` to interact with the local client workspace.

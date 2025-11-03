# AES Virtual Lab

## Quick start

1. Install dependencies:

```bash
npm install
```

2. Start dev server:

```bash
npm start
```

Open http://localhost:3000 in your browser.

Notes:
- This project uses `crypto-js` for AES operations.
- The `expandKey` function produces demonstration round keys (derived with SHA-256) to show 11 round values in the UI. If you want a byte-accurate AES key schedule and full per-byte round-state visualization, tell me and I will extend `src/utils/aes.js` to compute the real AES key schedule and show SubBytes/ShiftRows/MixColumns states.

# Day 14 · Task 1 — E-commerce Product Catalogue (Async Fetch, 10,000 Records)

Production-ready **NovaCart Global Catalogue** consuming live **Open-Meteo Weather API** and **Rick & Morty API** seeds, expanding to **10,000 product records** with windowed filtering.

## Run in One Command
```bash
npm start
```
Then open `http://localhost:3015`.

## Measured 10,000-Record Performance
- **Test Suite (`npm test`, 2 tests):** `6,034.71 ms`
- **10,000-Record Expansion + Filter:** `57.75 ms`

## Trade-offs & Security
- **Trade-off:** Expands live API seeds to 10,000 records in memory and caps DOM rendering to 24 cards.
- **Security:** `server.js` normalizes paths and sets `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY`.

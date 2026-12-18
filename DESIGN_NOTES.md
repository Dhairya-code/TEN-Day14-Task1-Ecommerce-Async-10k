# Design Notes & Trade-offs — Day 14 Task 1

- **10,000-Record Trade-off:** Seeded from live Rick & Morty API records and expanded to 10,000 SKUs in memory; `filter10kProducts()` scans in a single pass and caps DOM rendering to 24 cards (`visible`) for instant paint.
- **Security:** `server.js` normalizes paths and sets `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY`.

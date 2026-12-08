# EMI Tracker

Static, mobile-friendly web app for a bird’s-eye view of multiple EMIs (Axio, IDFC, Snapmint, and others) in one place. Neon green dark UI.

## Live demo

**https://msiddhesh008.github.io/emi-tracker/**

Repo: [Msiddhesh008/emi-tracker](https://github.com/Msiddhesh008/emi-tracker)

## Features

- Enter lender, amount, interest %, tenure, deduction day, and first due date
- **Monthly EMI auto-calculates** (reducing-balance), e.g. ₹3,566.17 @ 24% × 6 mo → ₹636.65
- Full dues schedule with interest / principal / balance
- Dashboard totals: **pending**, **total paid**, active loans, next deduction
- Per-loan paid + pending amounts; mark installments paid / unpaid
- Data saved in the browser (`localStorage`) — no backend
- **Export / Import JSON** to back up or migrate between devices offline

## How to open locally

**Option A — open the file**

1. Open `index.html` in Chrome, Safari, or Firefox.

**Option B — local server**

```bash
cd "EMI Tracker"
python3 -m http.server 8080
```

Then visit [http://localhost:8080](http://localhost:8080).

Hosted via **GitHub Pages** from the `main` branch root.

## Backup & migrate (JSON)

All loans (including paid flags) live in `localStorage` under `emi-tracker-loans`.

1. On the dashboard, tap **Export JSON** — downloads `emi-tracker-backup-YYYY-MM-DD.json`.
2. On another browser or device, open the app and tap **Import JSON**.
3. Choose the backup file and confirm — this **replaces** all current EMIs with the file contents.

Export format:

```json
{
  "app": "emi-tracker",
  "version": 1,
  "exportedAt": "2026-12-08T14:30:00.000Z",
  "loans": []
}
```

A raw JSON array of loans is also accepted on import.

## Notes

- Deduction day is limited to 1–28 so every month has a valid due date.
- Editing a loan regenerates the schedule; paid flags for matching installment numbers are kept when possible.
- Clearing site data for this origin will wipe saved loans — export JSON first if you care about the data.

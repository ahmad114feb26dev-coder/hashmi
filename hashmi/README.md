# The Crease — Premium Indoor Cricket Website

Professional single-page **React.js (JavaScript)** website — **no TypeScript**.

All source files use `.jsx` / `.js` only. There is no `tsconfig.json` and no `.ts` / `.tsx` files.

Indoor cricket booking with login, registration, and local JSON data storage.

## Features

- **Hero Section** — Dark theme with neon green accents (matching your design)
- **Login & Sign Up** — User registration and authentication
- **Slot Booking** — Book lanes with date, time, players, and duration
- **My Bookings** — View and cancel your bookings
- **Local JSON Storage** — All data saved in browser localStorage (JSON format)
- **Export Data** — Download all users & bookings as JSON file
- **Responsive** — Works on mobile, tablet, and desktop

## Requirements

- [Node.js](https://nodejs.org/) (v18 or higher)

## How to Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open the URL shown in terminal (usually `http://localhost:5173`)

## Data Storage

All data is saved to **JSON files** in `src/data/` folder:

| File | Data |
|------|------|
| `src/data/users.json` | Registered users |
| `src/data/bookings.json` | All bookings |
| `src/data/messages.json` | Contact form messages |

Data is also backed up in browser localStorage. When you sign up, book, or send a message — the JSON files update automatically while the dev server is running.

To export all data, click **"Export Data (JSON)"** in the footer.

## Build for Production

```bash
npm run build
npm run preview
```

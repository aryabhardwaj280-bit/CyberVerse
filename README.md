# CYBERVERSE

CYBERVERSE is a browser-based cybercafé management demo. Owners can manage computer stations, timed sessions, customer requests, print jobs, and billing. Customers can request a computer, track their session, and submit print requests.

> **Demo only:** This project runs in the browser. It does not control physical computers or printers, and it is not suitable for real customer data or real passwords.

## Website screenshots

### Landing page

![CYBERVERSE landing page](screenshots/landing-page.png)

### Owner dashboard

![CYBERVERSE owner dashboard](screenshots/owner-dashboard.png)

### Live floor

![CYBERVERSE live computer floor](screenshots/live-floor.png)

### Customer dashboard

![CYBERVERSE customer dashboard](screenshots/customer-dashboard.png)

## Project versions

This repository contains two runnable versions of the demo:

- **Modular project from the uploaded ZIP:** `cyberverse/index.html`, with styles and JavaScript split into `cyberverse/css/` and `cyberverse/js/`.
- **Single-file version:** `cyberverse.html`, which bundles its styles and app code into one HTML file.

The modular project is the easiest version to extend by editing its separate CSS and JavaScript files. The standalone file can be opened on its own.

## Run the demo

No build step or package installation is required. Open either `cyberverse/index.html` or `cyberverse.html` in a modern browser. Keep an internet connection available so the page can load its externally hosted fonts and libraries.

The demo stores app data in browser storage. Owner and customer roles use the same browser profile’s data. Log out to switch roles. The owner settings include **Reset demo data** to restore the starting data.

## Demo accounts

| Role | Login | Password |
|---|---|---|
| Owner | `owner@cyberverse.demo` | `owner123` |
| Customer | Username `rahul` | `demo123` |

Choose **Customer login** for the customer account. You can also create another customer account from **Sign up**.

## Features

### Owner tools

- Overview with revenue, active sessions, the print queue, open balances, and a revenue chart.
- Live floor plan with computer stations, a printer corner, seating area, reception, and entrance.
- Add computers and inspect station status.
- Assign sessions to walk-ins or registered customers, reserve stations, mark computers for maintenance, extend sessions, or end them early.
- Approve or reject computer requests and print jobs.
- Manage printer status and paper levels. Print completion is simulated.
- Review members, session history, payment status, and pricing.
- Session alerts at 15, 5, and 1 minute remaining.

### Customer tools

- View free computers and request a station for a selected duration.
- Track the active session countdown, price, and payment status.
- Submit print requests with page count, copies, colour, duplex, and optional notes.
- View personal session history and print-job status.
- Create a demo account through the sign-up screen.

### Interface

- Responsive layout for desktop and smaller screens.
- Landing-page language selector for English, Hindi, Marathi, and Spanish.
- Multiple colour themes are included in the project code.

## Starting prices

| Service | Demo price |
|---|---:|
| Computer, per hour | ₹30 |
| Computer, per 30 minutes | ₹20 |
| Extra computer time, per minute | ₹1 |
| Black-and-white print, per page | ₹3 |
| Colour print, per page | ₹10 |
| Double-sided printing | 10% discount |

Owners can change prices in **Settings**. The demo does not collect payment.

## Browser demo limitations

- Sessions, requests, and print jobs are simulations. The app does not lock or control physical computers.
- Print jobs do not upload documents or communicate with physical printers.
- Data stays in the browser and does not sync across devices.
- Login credentials are stored in the browser and are not secure. Do not enter real passwords or customer information.
- The revenue chart uses sample values until demo payments are marked paid.
- External fonts and libraries load from CDNs, so an internet connection is needed for the full presentation.

## Technologies and credits

The project uses HTML, CSS, and JavaScript. It uses React and ReactDOM UMD builds for the revenue chart, Three.js for the animated landing-page logo, and browser `localStorage` and `sessionStorage` for demo state. The revenue chart uses ActivityRibbon from [React Bits](https://reactbits.dev).

## Repository contents

```text
.
├── README.md
├── cyberverse.html
├── cyberverse/
│   ├── README.md
│   ├── index.html
│   ├── css/style.css
│   └── js/
│       ├── app.js
│       ├── landing.js
│       ├── revenue-chart.js
│       └── theme.js
└── screenshots/
    ├── customer-dashboard.png
    ├── landing-page.png
    ├── live-floor.png
    └── owner-dashboard.png
```

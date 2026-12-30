# CYBERVERSE

CYBERVERSE is a browser-based cybercafé management demo. It gives café owners a live view of computer stations, session timers, customer requests, print jobs, and billing. Customers can request a computer, track their session, and submit print requests.

> **Demo only:** This project runs entirely in the browser. It does not control physical computers or printers, and it is not suitable for real customer data or real passwords.

## Website screenshots

### Landing page

![CYBERVERSE landing page](screenshots/landing-page.png)

### Owner dashboard

![CYBERVERSE owner dashboard](screenshots/owner-dashboard.png)

### Live computer floor

![CYBERVERSE live floor](screenshots/live-floor.png)

## Features

### Owner tools

- Overview with revenue, active sessions, print queue, open balances, and a sample or payment-based revenue chart.
- Live floor plan with computers, printer corner, seating area, reception, and entrance.
- Add computers and inspect a station’s status.
- Assign a session to a walk-in or registered customer, reserve a computer, mark it for maintenance, extend an active session, or end it early.
- Approve or reject computer requests and print jobs.
- Manage printer status, paper, and simulated print completion.
- Review members, session history, payment status, and pricing.
- Session countdown alerts at 15, 5, and 1 minute.

### Customer tools

- See available computers and request a station for a selected duration.
- Track the active session countdown, price, and payment status.
- Submit print requests with page count, copies, colour, duplex, and optional notes.
- View personal session history and print-job status.
- Create a demo account from the sign-up screen.

### Interface

- Responsive layout for desktop and smaller screens.
- Landing-page language selector for English, Hindi, Marathi, and Spanish.
- Multiple colour themes are included in the interface code.

## Run the demo

No build step or package installation is required.

1. Clone or download this repository.
2. Open `cyberverse.html` in a modern browser.
3. Keep an internet connection available so the page can load its externally hosted fonts and JavaScript libraries.
4. Choose **Sign in** to open the demo login screen.

The demo uses browser storage. Its data is shared between owner and customer roles in the same browser profile. Use **Log out** to switch roles. Use **Reset demo data** in owner settings to restore the starting data.

## Demo accounts

| Role | Login | Password |
|---|---|---|
| Owner | `owner@cyberverse.demo` | `owner123` |
| Customer | Username `rahul` | `demo123` |

For the customer account, choose **Customer login**. You can also create another customer account from **Sign up**.

## Starting prices

| Service | Demo price |
|---|---:|
| Computer, per hour | ₹30 |
| Computer, per 30 minutes | ₹20 |
| Extra computer time, per minute | ₹1 |
| Black-and-white print, per page | ₹3 |
| Colour print, per page | ₹10 |
| Double-sided print | 10% discount |

Owners can change prices in **Settings**. These are demo calculations; no payment is collected.

## Demo behavior and limitations

- Computer assignments, timers, requests, and print jobs are simulations in the browser.
- Print jobs do not upload documents or communicate with physical printers.
- Data is stored locally in browser storage and is not synchronized across devices.
- Login credentials are stored in the browser and are not secure. Do not enter real passwords or customer information.
- The revenue chart shows sample data until items are marked paid.
- External fonts and libraries load from CDNs, so an internet connection is needed for the full presentation.

## Built with

- HTML, CSS, and JavaScript
- React and ReactDOM UMD builds for the revenue chart
- Three.js for the animated landing-page logo
- Browser `localStorage` and `sessionStorage` for demo state

## Repository contents

```text
.
├── cyberverse.html
├── README.md
└── screenshots/
    ├── landing-page.png
    ├── live-floor.png
    └── owner-dashboard.png
```

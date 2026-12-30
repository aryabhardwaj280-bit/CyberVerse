# CYBERVERSE

CYBERVERSE is a browser-based cybercafé management demo. Owners can manage computer stations, timed sessions, customer requests, print jobs, and billing. Customers can request a computer, track their session, and submit print requests.

> **Demo only:** This project runs in the browser. It does not control physical computers or printers. Do not use it with real customer information or real passwords.

## Screenshots

### Landing page

![CYBERVERSE landing page](landing-page.png)

### Owner dashboard

![CYBERVERSE owner dashboard](owner-dashboard.png)

### Live floor

![CYBERVERSE live floor](live-floor.png)

### Customer dashboard

![CYBERVERSE customer dashboard](customer-dashboard.png)

## Run the demo

Open `index.html` in a modern browser. No build step or package installation is required. Keep an internet connection available so the page can load its externally hosted fonts and JavaScript libraries.

The application files are kept at the repository root. `index.html` is the entry point, with styling and JavaScript in separate files alongside it. `cyberverse.html` is also included as a standalone, single-file version.

## Demo accounts

| Role | Login | Password |
|---|---|---|
| Owner | `owner@cyberverse.demo` | `owner123` |
| Customer | Username `rahul` | `demo123` |

Choose **Customer login** to use the customer account. You can also create another customer account from **Sign up**.

## Owner features

- Overview of revenue, active sessions, print queue, open balances, and revenue chart.
- Live floor plan and computer status view.
- Add computers and assign or manage sessions.
- Reserve computers, mark them for maintenance, extend sessions, or end sessions early.
- Approve or reject customer computer and print requests.
- Manage printer status and paper levels. Print completion is simulated.
- Review members, session history, payment status, and pricing.
- Session alerts at 15, 5, and 1 minute remaining.

## Customer features

- View free computers and request a station for a selected duration.
- Track the active session countdown, price, and payment status.
- Submit print requests with page count, copies, colour, duplex, and optional notes.
- View personal session history and print-job status.
- Create a demo account through the sign-up screen.

## Starting prices

| Service | Demo price |
|---|---:|
| Computer, per hour | ₹30 |
| Computer, per 30 minutes | ₹20 |
| Extra computer time, per minute | ₹1 |
| Black-and-white print, per page | ₹3 |
| Colour print, per page | ₹10 |
| Double-sided printing | 10% discount |

Owners can change prices in **Settings**. The demo does not collect payments.

## Interface

The landing page supports English, Hindi, Marathi, and Spanish. The project includes multiple colour themes and a responsive layout for desktop and smaller screens.

## Limitations

- Sessions, requests, and print jobs are simulated in the browser.
- The app does not lock or control physical computers.
- Print jobs do not upload documents or communicate with physical printers.
- Data is saved in browser storage and does not sync across devices.
- Demo login credentials are not secure. Do not enter real passwords or customer information.
- The revenue chart uses sample values until demo payments are marked paid.
- External fonts and libraries load from CDNs, so an internet connection is needed for the full presentation.

## Files

```text
.
├── README.md
├── index.html
├── style.css
├── app.js
├── landing.js
├── revenue-chart.js
├── theme.js
├── cyberverse.html
├── customer-dashboard.png
├── landing-page.png
├── live-floor.png
└── owner-dashboard.png
```

## Credits

The revenue chart uses ActivityRibbon from [React Bits](https://reactbits.dev). The landing-page logo uses Three.js. React and ReactDOM UMD builds are used for the revenue chart.

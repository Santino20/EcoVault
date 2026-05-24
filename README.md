# EcoVault Contact Form Handler

This project includes a static website and a simple Node.js backend to send contact form messages to `okotsimonpeter05@gmail.com`.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy the environment example:

```bash
copy .env.example .env
```

3. Open `.env` and set your SMTP credentials. For Gmail, use an app password.

4. Start the server from the project root:

```bash
npm start
```

5. Open the site using the local server URL, not the file path:

```bash
http://localhost:3000/biogreen.html
```

4. Start the server:

```bash
npm start
```

5. Open the website in your browser at:

```bash
http://localhost:3000/biogreen.html
```

## How it works

- The static files are served from the project root.
- The contact form sends POST requests to `/send-message`.
- The server uses `nodemailer` to forward the form contents to the configured email.

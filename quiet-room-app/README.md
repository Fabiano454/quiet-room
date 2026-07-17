# Quiet Room

A private reflection app: journaling, mood check-ins, and a voice-enabled reflective chat powered by Claude.

## Why this exists

Running the app as a plain downloaded HTML file has two limits that fight each other:

- Opened as a local `file://` page, the microphone works, but the browser blocks calling Claude's API directly (that's a security restriction, not a bug).
- Opened inside the Claude.ai preview, the API works, but the microphone is blocked by the sandbox.

This tiny server fixes both at once by serving the app over `http://localhost`, which browsers treat as a normal, secure origin — so the mic is allowed — and by making the Claude API call from the server instead of the browser, so your API key never has to sit in client-side code and CORS isn't an issue.

## Setup

1. **Install Node.js** (v18 or later) if you don't have it: https://nodejs.org

2. **Get an Anthropic API key** from https://console.anthropic.com if you don't already have one.

3. **Install dependencies** — open a terminal in this folder and run:
   ```
   npm install
   ```

4. **Add your API key.** In this folder, make a copy of `.env.example` and rename it to `.env` (in Finder: select `.env.example`, press Cmd+D to duplicate, rename the copy to `.env`). Open `.env` in TextEdit and replace `paste-your-key-here` with your real key, then save.

5. **Start the server:**
   ```
   npm start
   ```

6. **Open the app** at http://localhost:3000 in Chrome. Voice call, microphone, spoken replies, journaling, and mood check-ins should all work.

## Notes

- Journal entries, mood history, and chat history are stored in your browser via the app's built-in storage, not on this server.
- This server only proxies chat messages to Claude — it doesn't log or store your conversations itself.
- The $30/month subscribe button is still a placeholder. To take real payments, connect it to a Stripe Checkout session — see below.

## Next step: real payments

To actually charge users $30/month with a 7-day trial:

1. Create a free Stripe account at https://stripe.com
2. Create a Product + recurring Price ($30/month) with a 7-day trial in the Stripe Dashboard
3. Add a small `/api/create-checkout-session` route to `server.js` using Stripe's Node SDK, and point the "Subscribe" button at it
4. Stripe handles the trial countdown, card charging, and paying out to your bank account

Happy to help wire that up when you're ready.

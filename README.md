# ElevenLabs Agent + GPT-4o Voice Integration (Starter)

This starter shows how to connect a **private** ElevenLabs Agent (LLM = GPT-4o) to a Next.js frontend via a Node/Express backend that mints **signed URLs**.

It matches your stack (Next.js/React/TS/Tailwind + Node/Express/TS) and keeps the ElevenLabs API key off the client.

## Architecture

- **Web (Next.js)**: requests a signed URL from the API and starts the voice session using the ElevenLabs React SDK.
- **API (Express)**: calls ElevenLabs to create a signed URL for your private agent.

## Setup

1. Create an ElevenLabs Agent and set **LLM = GPT-4o**.
2. In ElevenLabs, keep the agent **private**.
3. Copy `.env.example` to `.env` in `api/` and set your keys.
4. Copy `.env.example` to `.env.local` in `web/` and set the API base URL.

## Getting Started (Local)

### API

```
cd api
npm install
npm run dev
```

### Web

```
cd web
npm install
npm run dev
```

Open `http://localhost:3000` and click **Start Session**.

## Run (local)

### API

```
cd api
npm install
npm run dev
```

### Web

```
cd web
npm install
npm run dev
```

Open `http://localhost:3000` and click **Start Session**.

## Notes

- The client requests a **signed URL** from the API, then uses that URL to start the session.
- If your ElevenLabs SDK expects `url` instead of `signedUrl`, see the comment in `web/app/page.tsx`.

## Files

- `api/src/server.ts`: Express API that returns a signed URL
- `web/app/page.tsx`: React client that starts the voice session

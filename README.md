# NovaPanel

A premium Liquid Glass reseller dashboard starter built with **Next.js + TypeScript**.

## Stack

- Next.js 15 App Router
- React 19
- TypeScript (strict mode)
- Lucide React icons
- Custom responsive Liquid Glass UI

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Current scope (v1.0)

- Responsive dashboard shell and navigation
- Workspace overview and resource summary cards
- Server list preview
- Recent activity and balance cards
- Create-server modal UI
- Mobile sidebar navigation

> **Important:** v1.0 is the frontend foundation. Dashboard figures and server rows are preview data. Server creation, authentication, wallet, payments, and Pterodactyl integration are not connected yet.

## Planned backend

The next stage will add server-side authentication, database persistence, reseller plans, wallet transactions, and a protected Pterodactyl Application API integration. Pterodactyl API credentials must only be stored in server-side environment variables and must never be exposed to browser code.

Suggested environment variables (for the backend stage):

```env
PTERODACTYL_URL=https://panel.example.com
PTERODACTYL_API_KEY=your_application_api_key
DATABASE_URL=your_database_connection
AUTH_SECRET=replace_with_a_long_random_secret
```

Never commit real secrets to Git.

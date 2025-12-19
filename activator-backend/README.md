<<<<<<< HEAD
# Activators Backend

A gamified growth backend for campaigns, referrals, and user engagement.

## Features

- JWT Authentication
- Campaigns & Tasks
- Points Engine (ledger-based)
- Daily Engagement Game
- Referral System
- Ambassador Statistics
- Role-based Admin APIs

## Tech Stack

- Node.js + Express
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT Authentication

## Setup

```bash
git clone <repo-url>
cd activators-backend
npm install

Create .env from .env.example, then:

npx prisma migrate dev
npm run dev


Server runs on:
http://localhost:4000

API Overview

POST /auth/register

POST /auth/login

GET /campaigns

POST /tasks/complete

POST /daily-game/play

GET /ambassador/me

GET /admin/users

Known Issues

/leaderboard route currently mounted but not resolving due to routing order.
(To be fixed in a follow-up commit)
=======
# Activator
>>>>>>> 0b88f4b87b1c7df3ad08179bb6b9f5a52ae03005

<div align="center">

# Hifazat AI

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?style=flat-square&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![tRPC](https://img.shields.io/badge/tRPC-11-2596BE?style=flat-square&logo=trpc&logoColor=white)](https://trpc.io/)
[![Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![GitHub stars](https://img.shields.io/github/stars/AliAbdullahpgr/Hifazat-AI?style=flat-square&logo=github)](https://github.com/AliAbdullahpgr/Hifazat-AI/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/AliAbdullahpgr/Hifazat-AI?style=flat-square&logo=github)](https://github.com/AliAbdullahpgr/Hifazat-AI/network/members)

<br/>

**Health records with AI risk checks for diabetes and hypertension**

The web app is branded HealthTrack. It stores personal health measurements and turns the latest record into diabetes, hypertension, and overall risk scores.

<br/>

[Overview](#overview) &nbsp;•&nbsp; [Screenshots](#screenshots) &nbsp;•&nbsp; [Features](#features) &nbsp;•&nbsp; [Requirements](#requirements) &nbsp;•&nbsp; [Quick Start](#quick-start) &nbsp;•&nbsp; [Repository Layout](#repository-layout) &nbsp;•&nbsp; [Contributing](#contributing)

</div>

---

## Overview

Hifazat AI is a full-stack health records app. After signing in, a user can log vitals, blood sugar, body measurements, lipids, and lifestyle factors, then request an AI risk assessment for that record.

The product covers three day-to-day flows:

- **Capture**: create and review dated health records with clinical range checks
- **Review**: scan history, BMI, and the latest risk scores from the dashboard
- **Assess**: send the newest record to Google Gemini and keep the summary, warnings, and recommendations with the record

HealthTrack is the name shown in the interface. Hifazat AI is the repository and project name.

## Screenshots

<div align="center">

| Landing | Sign in |
| ------- | ------- |
| ![Landing page](docs/screenshots/landing.png) | ![Sign in](docs/screenshots/signin.png) |
| Sign up | Dashboard |
| ![Sign up](docs/screenshots/signup.png) | ![Dashboard](docs/screenshots/dashboard.png) |
| Health records | New health record |
| ![Health records](docs/screenshots/records.png) | ![New health record](docs/screenshots/record-new.png) |
| Record detail and risk scores | AI risk analysis |
| ![Record detail](docs/screenshots/record-detail.png) | ![AI risk analysis](docs/screenshots/analysis.png) |

</div>

## Features

### Health records

- **Dated entries** for blood pressure, heart rate, glucose, HbA1c, weight, height, BMI, waist circumference, and lipids
- **Lifestyle fields** for smoking status, alcohol use, and physical activity
- **Automatic BMI** calculated from weight and height when a record is saved
- **Record history** with blood pressure, glucose, BMI, and the latest risk score
- **Record detail** view with vitals, labs, lifestyle, notes, and any saved analysis

### AI risk checks

- **Gemini analysis** of the selected record against diabetes and hypertension signals
- **Risk scores** from 0 to 100 for diabetes, hypertension, and overall risk
- **Written output** with a summary, warnings, and practical recommendations
- **Analysis history** so later checks can be compared with earlier ones
- **Dashboard snapshot** of the latest scores, warnings, and next actions

### Accounts and data

- **Email and password** sign-up and sign-in with hashed passwords
- **Protected pages** for the dashboard, records, and analysis views
- **Per-user data** so records and analyses stay attached to the signed-in account
- **Type-safe API** with tRPC procedures and Zod validation on the server

## Requirements

| | Local development |
| --- | --- |
| **Runtime** | Node.js 18 or newer |
| **Package manager** | npm |
| **Database** | PostgreSQL 14+ (local or hosted, including Neon) |
| **AI** | Google Gemini API key |
| **Auth secret** | Random string for NextAuth (`AUTH_SECRET`) |

### Stack

- **Frontend**: Next.js 15 App Router, React 19, Tailwind CSS 4
- **API**: tRPC 11 with TanStack Query
- **Database**: PostgreSQL with Prisma 6
- **Auth**: NextAuth.js credentials provider and JWT sessions
- **AI**: Google Generative AI (`gemini-1.5-flash`)
- **Validation**: Zod schemas for sign-up, profile updates, and health records

## Quick Start

1. **Clone the repository**

   ```bash
   git clone https://github.com/AliAbdullahpgr/Hifazat-AI.git
   cd Hifazat-AI
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set environment variables**

   ```bash
   cp .env.example .env
   ```

   Fill in `.env`:

   ```bash
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/hifazat"
   DIRECT_URL="postgresql://USER:PASSWORD@HOST:5432/hifazat"
   AUTH_SECRET="replace-with-a-long-random-string"
   GEMINI_API_KEY="your-gemini-api-key"
   ```

   Generate a secret with `openssl rand -base64 32`. `DIRECT_URL` can match `DATABASE_URL` for a local Postgres instance. Hosted providers such as Neon often use a pooled URL for `DATABASE_URL` and a direct URL for `DIRECT_URL`.

4. **Create the database tables**

   ```bash
   npm run db:push
   ```

5. **Start the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000), create an account, add a health record, and run an analysis from the AI Analysis page.

### Useful scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | Run the TypeScript checker |
| `npm run db:push` | Push the Prisma schema to the database |
| `npm run db:studio` | Open Prisma Studio |

## Repository Layout

```text
Hifazat-AI/
├── docs/
│   └── screenshots/          # README screenshots of the running app
├── prisma/
│   └── schema.prisma         # Users, auth tables, health records, risk analyses
├── public/                   # Static assets
├── src/
│   ├── app/                  # App Router pages, auth screens, and API routes
│   │   ├── analysis/         # AI risk analysis view
│   │   ├── auth/             # Sign-in and sign-up pages
│   │   ├── dashboard/        # Signed-in overview
│   │   ├── records/          # Record list, create form, and detail view
│   │   └── api/              # NextAuth and tRPC HTTP handlers
│   ├── lib/                  # Zod schemas and BMI helper
│   ├── server/
│   │   ├── api/              # tRPC routers for users, records, and analysis
│   │   ├── auth/             # NextAuth configuration
│   │   ├── db.ts             # Prisma client
│   │   └── services/         # Gemini risk analysis
│   ├── styles/               # Global CSS
│   ├── trpc/                 # Client and server tRPC setup
│   └── env.js                # Environment variable schema
├── .env.example              # Required environment variables
├── next.config.js
├── package.json
└── tsconfig.json
```

## Core Components

- `src/app/page.tsx` - public landing page
- `src/app/auth/` - sign-in and sign-up screens
- `src/app/dashboard/` - record counts, latest scores, and shortcuts
- `src/app/records/` - health record list, create form, and detail page
- `src/app/analysis/` - run a new Gemini check and review analysis history
- `src/server/api/routers/healthRecord.ts` - create, list, update, and delete records
- `src/server/api/routers/riskAnalysis.ts` - run analysis and read saved results
- `src/server/services/geminiAnalysis.ts` - prompt, parse, and clamp Gemini risk output
- `src/server/auth/config.ts` - credentials login and session mapping
- `prisma/schema.prisma` - `User`, `HealthRecord`, `RiskAnalysis`, and NextAuth models
- `src/lib/validations.ts` - clinical ranges and BMI calculation

## Contributing

Contributions are welcome.

You can help by:

- reporting bugs with reproduction steps and screenshots
- improving record forms, validation, or analysis output
- tightening auth, data access, or error handling
- clarifying setup docs for local Postgres or hosted databases
- sending pull requests for focused, tested changes

If you are making a larger change, open an issue first so the direction stays aligned with the project.

## License

This repository does not currently include a license file.

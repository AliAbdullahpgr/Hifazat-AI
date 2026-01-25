# HealthTrack - AI-Powered Health Record Management System

A modern, full-stack web application for securely storing health records and receiving AI-powered risk assessments for diabetes, hypertension, and other lifestyle-related diseases.

## 🎯 Overview

HealthTrack is a comprehensive health management platform that enables users to:
- **Record Health Data**: Track vital signs, blood sugar metrics, body measurements, lipid profiles, and lifestyle factors
- **AI-Powered Risk Analysis**: Get intelligent risk assessments using Google's Generative AI
- **Secure Authentication**: Sign up/sign in with NextAuth.js integration
- **Comprehensive Dashboard**: View all health records and AI-generated insights in one place
- **Detailed Health Insights**: Receive personalized recommendations and health warnings

## 🏗️ Technology Stack

Built with the modern [T3 Stack](https://create.t3.gg/):

- **Frontend**: [Next.js 15](https://nextjs.org) - React framework with App Router
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com) - Utility-first CSS
- **Backend**: [tRPC 11](https://trpc.io) - Type-safe API layer
- **Database**: [PostgreSQL](https://www.postgresql.org) with [Neon](https://neon.tech)
- **ORM**: [Prisma 6](https://prisma.io) - Database client and migrations
- **Authentication**: [NextAuth.js v5 Beta](https://next-auth.js.org) - Secure auth with JWT
- **AI Integration**: [Google Generative AI](https://ai.google.dev) - LLM for health analysis
- **Data Validation**: [Zod](https://zod.dev) - TypeScript-first schema validation
- **State Management**: [TanStack Query](https://tanstack.com/query) - Server state management
- **Real-time**: [WebSocket support](https://nodejs.org/en/docs/guides/nodejs-websockets) for live updates

## 📂 Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx               # Root layout with Navbar
│   ├── page.tsx                 # Landing page
│   ├── dashboard/               # Dashboard page
│   ├── records/                 # Health records management
│   │   ├── page.tsx             # Records list
│   │   ├── new/                 # Create new record
│   │   └── [id]/                # Record details
│   ├── analysis/                # Analysis and insights
│   ├── auth/                    # Authentication pages
│   │   ├── signin/
│   │   └── signup/
│   └── api/                     # API routes
│       ├── auth/[...nextauth]/  # NextAuth API
│       └── trpc/[trpc]/         # tRPC API endpoints
├── server/
│   ├── db.ts                    # Database client configuration
│   ├── auth/                    # Authentication configuration
│   │   ├── config.ts            # NextAuth options
│   │   └── index.ts             # Auth exports
│   ├── api/
│   │   ├── root.ts              # Root tRPC router
│   │   ├── trpc.ts              # tRPC context & middleware
│   │   └── routers/
│   │       ├── user.ts          # User procedures
│   │       ├── healthRecord.ts  # Health record CRUD
│   │       └── riskAnalysis.ts  # AI analysis procedures
│   └── services/
│       └── geminiAnalysis.ts    # Google Generative AI service
├── lib/
│   └── validations.ts           # Zod schemas and utilities
├── trpc/
│   ├── react.tsx                # React hooks for tRPC
│   ├── server.ts                # Server-side tRPC setup
│   └── query-client.ts          # React Query client config
└── styles/
    └── globals.css              # Global styles
```

## 📋 Database Schema

### Core Tables

**User** - Authentication and user profile
- Email, name, profile image
- Date of birth, gender
- Timestamps for creation/updates

**HealthRecord** - Comprehensive health data
- **Vital Signs**: Blood pressure (systolic/diastolic), heart rate
- **Blood Sugar**: Fasting glucose, random glucose, HbA1c
- **Body Metrics**: Weight, height, BMI, waist circumference
- **Lipid Profile**: Total, LDL, HDL cholesterol, triglycerides
- **Lifestyle**: Smoking status, alcohol consumption, physical activity
- **Metadata**: Record date, notes, timestamps

**RiskAnalysis** - AI-generated health insights
- Risk scores for diabetes, hypertension, overall risk (0-100 scale)
- AI-generated summary, recommendations, and warnings
- Model information and raw response storage
- Linked to specific health records

**NextAuth Tables** - Authentication state
- Account, Session, VerificationToken

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/pnpm
- PostgreSQL database (Neon recommended)
- Google API key for Generative AI

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dip_project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Configure the following in `.env.local`:
   ```
   # Database
   DATABASE_URL=postgresql://user:password@host/dbname
   DIRECT_URL=postgresql://user:password@host/dbname
   
   # NextAuth
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key
   
   # Google Generative AI
   GOOGLE_API_KEY=your-google-api-key
   ```

4. **Setup database**
   ```bash
   npm run db:push
   ```

5. **Generate Prisma Client**
   ```bash
   npm run db:generate
   ```

6. **Start development server**
   ```bash
   npm run dev
   ```

   Visit [http://localhost:3000](http://localhost:3000)

## 📜 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run db:generate` - Generate Prisma migrations
- `npm run db:push` - Push schema to database
- `npm run db:studio` - Open Prisma Studio
- `npm run typecheck` - Run TypeScript type checking
- `npm run preview` - Build and preview production build

## 🔐 Authentication Flow

1. **Sign Up**: Users register with email and password
2. **NextAuth.js**: Manages sessions and JWT tokens
3. **Protected Routes**: Dashboard and records require authentication
4. **Password Security**: Passwords hashed with bcryptjs
5. **Session Management**: Automatic session handling via middleware

## 🤖 AI Health Analysis

The application integrates Google's Generative AI to:
- Analyze health metrics against clinical guidelines
- Generate risk scores for chronic diseases
- Provide personalized health recommendations
- Identify potential health warnings
- Explain findings in user-friendly language

API calls are handled through the `geminiAnalysis` service with:
- Error handling and validation
- Structured response processing
- Caching for performance optimization

## 📊 Key Features

- **Multi-metric Health Tracking**: Track 25+ health parameters
- **Real-time BMI Calculation**: Automatic BMI computation
- **AI Risk Assessment**: Machine learning-powered health insights
- **Secure Data Storage**: Database-backed persistence
- **Type-Safe API**: Full TypeScript support end-to-end
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS
- **User Dashboard**: Overview of all health data and trends
- **Record History**: Complete audit trail of health records

## 🔒 Security Features

- **Password Hashing**: bcryptjs for secure password storage
- **JWT Authentication**: Secure session management
- **Database Cascades**: Automatic cleanup on user deletion
- **Environment Variables**: Sensitive config management
- **Type Safety**: TypeScript prevents common vulnerabilities
- **tRPC Validation**: Server-side validation with Zod

## 🌐 Deployment

The application is optimized for deployment on:
- **Vercel**: Recommended for Next.js apps
- **Netlify**: Alternative hosting platform
- **Docker**: Containerized deployment option

Follow [deployment guides](https://create.t3.gg/en/deployment) for detailed instructions.

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [tRPC Documentation](https://trpc.io/docs)
- [Prisma Guide](https://www.prisma.io/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs and issues
- Suggest new features
- Submit pull requests

## 📄 License

This project is built using the [T3 Stack](https://create.t3.gg/) and follows the same licensing guidelines.

## ✨ Built with T3 Stack

This is a [T3 Stack](https://create.t3.gg/) project. Learn more about the technologies and best practices at [create.t3.gg](https://create.t3.gg/).

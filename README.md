# Dr. Amr Tolba — Physiotherapy & Sports Rehabilitation

A fresh, private-first Next.js starter for a physiotherapy and rehabilitation workspace.

## Included in this first build
- Arabic RTL responsive workspace and personal brand header.
- AI rehabilitation-program draft generator (OpenAI server-side route).
- AI clinical-report draft generator (OpenAI server-side route).
- Initial Supabase schema for owner-scoped patients, assessments, programs, and reports with RLS.
- No fake clinical records or fake research citations.

## Important status
This is a **first implementation foundation**, not a finished clinical system.
The AI routes become active after you configure an OpenAI API key and model.
The current patient and assessment forms are working UI flows but are not yet persisted.
Supabase schema is provided, but authentication, database CRUD, file storage, PDF export,
video analysis, and exercise media library still need implementation and testing.

## Run locally
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add `OPENAI_API_KEY` and set `OPENAI_MODEL` to a model enabled for your API project.
5. Optionally add your Supabase URL and anon key after creating a private Supabase project.
6. Run `npm run dev` and open http://localhost:3000.

## Deploy
Push the project to a private GitHub repository, import it into Vercel, and add the same
environment variables in Vercel Project Settings → Environment Variables.

## Privacy and clinical safety
Do not use real patient-identifying data until authentication, access control, backups,
retention, and hosting compliance are reviewed and tested. AI output is a draft for a
qualified clinician to review; it must not independently diagnose, prescribe, or clear
return to sport. Remove direct identifiers before sending case details to an AI service.

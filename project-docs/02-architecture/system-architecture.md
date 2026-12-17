# System Architecture

## Overview
High-level system architecture for Grand Gardenia CMS.

## Approved Technology Stack
- **Frontend:** Next.js 14, TypeScript, Tailwind CSS
- **Backend/Data:** Supabase (PostgreSQL, Auth, Storage)
- **Database Security:** PostgreSQL Row-Level Security (RLS)
- **Hosting/Deployment:** Cloudflare-first
- **Budget:** Strict zero-budget policy

## Architecture Direction
- Frontend: Next.js App Router
- Backend: Supabase serverless functions
- Database: PostgreSQL with RLS
- Authentication: Supabase Auth (email/password + Google)
- Storage: Supabase Storage for media assets

## Constraint
Architecture direction is approved for design and feasibility work only. No implementation authorized without explicit approval.

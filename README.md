# Premium Investor Portfolio Portal

## Tech Stack
- React + Vite
- Tailwind CSS
- Framer Motion
- React Router
- Supabase
- Lucide React

## Setup
1. Copy `.env.example` to `.env` and fill in your Supabase credentials.
2. Run `npm install`
3. Run `npm run dev`

## Admin Access
Navigate to `/secure-access` to access the admin dashboard.

## Investor Portfolio URLs
Portfolios are accessible at `/portfolio/:slug` where slug is generated as:
`lowercase-name-account_number` (e.g., `/portfolio/john-doe-1001`)

## Netlify Deploy
Build command: `npm run build`
Publish directory: `dist`

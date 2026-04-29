# Accredian Enterprise Clone

This project is a Next.js implementation of the Accredian enterprise landing page, including a responsive enquiry modal and Supabase-backed lead capture API.

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the root using the values from `.env.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### 3. Create the Supabase table

Run the SQL inside [supabase/schema.sql](./supabase/schema.sql) in the Supabase SQL editor.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Production build check

```bash
npm run build
npm run start
```

## Approach Taken

- Built the page using the Next.js App Router.
- Recreated the landing page section-by-section with custom React and CSS instead of using a UI library.
- Kept the styling in a single global stylesheet for quick iteration and visual consistency.
- Added an enquiry modal connected to a `POST /api/leads` API route.
- Validated lead data on the server before saving it to Supabase.
- Prepared the project for Vercel deployment by removing local-only storage and using environment variables for backend configuration.

## AI Usage

AI was used in a limited supporting role for a few iterations during UI refinement and cleanup. The implementation decisions, structure, integration flow, and final adjustments were reviewed and shaped manually.

## Improvements With More Time

- Make the enquiry modal fully responsive across more screen sizes and edge cases.
- Add better form validation and field-level error messages on the client side.
- Add success analytics / lead tracking for submissions.
- Improve accessibility for keyboard navigation, focus states, and screen readers.
- Break large page sections into smaller reusable components for maintainability.
- Add automated testing for the API route and key UI interactions.

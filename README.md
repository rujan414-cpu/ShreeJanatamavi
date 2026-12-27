# Shree Janata Ma Vi – School Portal

Starter web application for Shree Janata Ma Vi, Khudunabari.

## Included
- Public school homepage
- Supabase email/password login
- Authenticated dashboard with profile/role lookup
- Initial class labels for Grade 10A, 10B and 10C
- Responsive layout for desktop and mobile

This is the first deployable foundation, not the complete school management system. Homework workflows, marks entry, parent messaging, notifications, attendance, admin user management, and production-grade authorization tests still need to be implemented before real student data is entered.

## 1. Configure Supabase
Copy `.env.example` to `.env.local` and fill in:
- `NEXT_PUBLIC_SUPABASE_URL`: Supabase Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase publishable key (or legacy anon key)

Find these in Supabase: Project Settings → API (or API Keys). Never use the `service_role` or secret key in browser code or a `NEXT_PUBLIC_` variable.

## 2. Run locally
Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## 3. Push to GitHub
Create a private GitHub repository named `shree-janata-ma-vi`. Upload the project files (contents of this folder) to the repository root. Do not upload `.env.local`.

## 4. Deploy to Vercel
- Import the GitHub repository into Vercel.
- Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Project Settings → Environment Variables.
- Deploy.

## Security notes
- Keep Supabase Row Level Security enabled.
- Never expose Supabase service-role/secret keys in frontend code.
- The existing database policies are an initial draft and must be reviewed and tested with separate admin, teacher, parent, and student accounts before production use.
- Create users through a controlled admin process. Do not enable unrestricted public sign-up for student/parent accounts.
- Enable email confirmation and use strong passwords.

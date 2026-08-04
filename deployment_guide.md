# 🚀 Deployment Guide (Production)

## Architecture

```
Users Browser
     ↓
Vercel (Next.js Frontend)
     ↓  supabase.functions.invoke('execute')
Supabase Edge Function  ← JDoodle API key stored securely as Supabase Secret
     ↓  POST https://api.jdoodle.com/v1/execute
JDoodle API (Code Execution Engine)
     ↓
Output returned to browser
```

---

## Step 1 — Get JDoodle API Credentials (Free)

1. Go to **[https://www.jdoodle.com/compiler-api](https://www.jdoodle.com/compiler-api)**
2. Sign up for a free account.
3. After login, go to **My Account → API Credentials**.
4. Copy your `Client ID` and `Client Secret`.

> Free tier gives you **200 code executions/day**.

---

## Step 2 — Create a Supabase Project

1. Go to **[https://supabase.com](https://supabase.com)** and sign up.
2. Create a new project (any name, e.g., `compilify`).
3. From **Project Settings → API**, copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## Step 3 — Deploy the Supabase Edge Function

Install Supabase CLI if you don't have it:

```bash
npm install -g supabase
```

Login and link your project:

```bash
supabase login
supabase link --project-ref your-project-ref
```

Set your JDoodle secrets (replace with your actual values):

```bash
supabase secrets set JDOODLE_CLIENT_ID=your-client-id
supabase secrets set JDOODLE_CLIENT_SECRET=your-client-secret
```

Deploy the Edge Function:

```bash
supabase functions deploy execute --project-ref your-project-ref
```

> Your Edge Function will be live at:
> `https://your-project-ref.supabase.co/functions/v1/execute`

---

## Step 4 — Deploy Frontend to Vercel

1. Push your project to **GitHub**.
2. Go to **[https://vercel.com](https://vercel.com)** → Add New Project → Import your repo.
3. In project settings:
   - **Framework**: `Next.js`
   - **Root Directory**: `apps/web`
4. Add these **Environment Variables** in Vercel:

   | Key | Value |
   |-----|-------|
   | `NEXT_PUBLIC_SUPABASE_URL` | `https://your-project.supabase.co` |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `your-anon-key` |

5. Click **Deploy**. ✅

---

## ✅ Done!

Your Online Compiler is now live at `https://your-app.vercel.app` powered by:

- 🎨 **Vercel** — Next.js frontend
- ⚙️ **Supabase Edge Function** — Secure backend proxy (no Express needed)
- ⚡ **JDoodle API** — Cloud code execution for Python, JS, TS, C, C++, Java

# Online Compiler Deployment Guide (Public Production)

This guide provides step-by-step instructions for deploying your Programiz-inspired Online Compiler so users across the internet can access and execute code.

---

## 🎯 Architecture Overview

```text
[ Users Browser ]
       │
       ▼
┌──────────────┐       HTTP POST       ┌──────────────┐       Docker / API       ┌────────────────┐
│ Vercel (Web) │ ────────────────────> │ Render/VPS   │ ───────────────────────> │ Piston Engine  │
│ (Next.js 16) │ <──────────────────── │ (Express API)│ <─────────────────────── │ (Code Execution)│
└──────────────┘      JSON Output      └──────────────┘       Execution Result   └────────────────┘
```

---

## 🚀 Option 1: Render / Railway + Vercel (Recommended & Free Tier Friendly)

### Step 1: Deploy Backend to Render.com / Railway.app
1. Push your project repository to **GitHub**.
2. Go to [Render.com](https://render.com) and create a **Web Service**.
3. Select your repository and configure:
   - **Root Directory**: `apps/server`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start`
   - **Environment Variables**:
     - `PORT`: `5000`
     - `NODE_ENV`: `production`
     - `CLIENT_URL`: `https://your-vercel-app.vercel.app`
     - `PISTON_API_URL`: `https://emkc.org/api/v2/piston` (or your Piston Docker URL)
4. Once deployed, copy your backend URL (e.g., `https://compiler-backend.onrender.com`).

### Step 2: Deploy Frontend to Vercel
1. Go to [Vercel.com](https://vercel.com) and click **Add New Project**.
2. Import your GitHub repository.
3. In project settings:
   - **Framework Preset**: `Next.js`
   - **Root Directory**: `apps/web`
   - **Environment Variables**:
     - `NEXT_PUBLIC_API_URL`: `https://compiler-backend.onrender.com/api`
4. Click **Deploy**. Your compiler frontend will be live on `https://your-compiler.vercel.app`!

---

## ⚡ Option 2: Request Piston Public API Whitelist (100% Free)

If your app is non-commercial/educational:
1. Join the EngineerMan Discord server: [https://github.com/engineer-man/piston#public-api](https://github.com/engineer-man/piston#public-api)
2. Submit your deployed backend domain / IP address for whitelisting.
3. Once approved, the official Piston API will execute Python, JS, TS, C, C++, Java seamlessly worldwide!

---

## 🐳 Option 3: Self-Hosting Piston Engine via Docker (Production Grade)

If you deploy your backend on a $5/mo VPS (DigitalOcean / Hetzner / AWS EC2), run Piston in Docker with 1 command:

```bash
docker run -d \
  --name piston_engine \
  -p 2000:2000 \
  --privileged \
  ghcr.io/engineer-man/piston
```

Then set your backend environment variable in `.env`:
```env
PISTON_API_URL=http://localhost:2000/api/v2
```

---

## 📁 Environment Variables Checklist

### Frontend (`apps/web/.env.local` or Vercel Environment Variables)
```env
NEXT_PUBLIC_API_URL=https://your-backend-api-domain.com/api
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### Backend (`apps/server/.env` or Render Environment Variables)
```env
PORT=5000
NODE_ENV=production
CLIENT_URL=https://your-frontend-domain.vercel.app
PISTON_API_URL=https://emkc.org/api/v2/piston
```

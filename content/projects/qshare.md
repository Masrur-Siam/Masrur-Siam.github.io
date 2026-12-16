---
title: "QShare — Privacy-First File Sharing SaaS"
date: 2026-12-06
description: "A secure, privacy-first ephemeral file sharing platform with an automated 5-minute self-destruction engine powered by Supabase Edge Functions."
category: "Web & SaaS"
featured: true
showInHome: true
badges: ["Next.js", "TypeScript", "Supabase", "Deno", "SaaS"]
tags: ["Next.js", "TypeScript", "Supabase", "Edge Functions", "Deno", "SaaS"]
external_link: "https://qshare69.vercel.app"
repo_link: "https://github.com/Masrur-Siam/qshare"
image: "/images/qshare-thumb.png"
---

### Project Overview
**QShare** is a modern, privacy-centric file-sharing solution built for users who prioritize ephemeral data security. Uploaded files automatically expire and are permanently scrubbed after **5 minutes**, ensuring zero residual data remains on storage servers.

### Key Highlights
* **Automated Self-Destruction:** Powered by **Supabase Edge Functions (Deno)** and `pg_cron` / `pg_net` scheduled jobs that scan and wipe expired files from both PostgreSQL and storage buckets.
* **Seamless QR & P2P Support:** Integrates `qrcode.react` and `peerjs` for instant cross-device mobile-to-desktop transfers without login friction.
* **Zero-Footprint Security:** Enforces private Supabase Storage buckets with unique folder IDs and Row Level Security (RLS).

### Technical Stack
* **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, Lucide Icons
* **Backend & Automation:** Supabase (PostgreSQL & Storage), Deno Edge Functions, `pg_cron`
* **Deployment:** Vercel (`qshare69.vercel.app`)

### Links
* **Live App:** [qshare69.vercel.app](https://qshare69.vercel.app)
* **GitHub Repository:** [Masrur-Siam/qshare](https://github.com/Masrur-Siam/qshare)

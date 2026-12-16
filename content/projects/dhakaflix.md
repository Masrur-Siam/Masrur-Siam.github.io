---
title: "DhakaFlix — Built-In Streaming & Download Platform"
date: 2026-12-15
description: "Netflix-style web catalog & built-in FFmpeg media streaming engine indexing 39,565+ titles across 17 categories with live MKV remuxing and subtitles."
category: "Web & SaaS"
featured: true
showInHome: true
badges: ["TypeScript", "React 19", "Vite", "Tailwind CSS", "FFmpeg"]
tags: ["TypeScript", "React", "Vite", "FFmpeg", "Node.js", "Streaming"]
external_link: "https://masrur-siam.github.io/DhakaFlix/"
repo_link: "https://github.com/Masrur-Siam/DhakaFlix"
image: "/images/projects/dhakaflix-thumb.png"
---

### Project Overview
**DhakaFlix** is a fast, lightweight Netflix-style web catalog and built-in **FFmpeg media streaming engine** built for DhakaFlix ISP media servers (`172.16.50.7/10/12/14`). It indexes **39,565+ titles** across **17 categories** with sharded instant JSON loading and zero database overhead.

### Key Highlights
* **Built-In FFmpeg Streaming Proxy (`scripts/media-proxy.mjs`):** Demuxes MKV/MP4 containers, probes tracks via `ffprobe`, converts AC3/EAC3/DTS/TrueHD audio to synced stereo AAC, and transcodes HEVC (x265 10-bit) into universal 8-bit H.264 (`/api/remux`) for in-browser playback.
* **Multi-Source Subtitles:** Progressive embedded MKV WebVTT extraction (`/api/subtitle-stream`), FTP `.srt`/`.vtt` discovery, and automatic Bengali, English & Hindi online subtitle fetching.
* **Full-Screen Touch & TV Player:** Edge-to-edge viewport, pinch-to-zoom, 4 aspect ratio modes, swipe seek/volume/brightness, playback speed (`0.25x–2.5x`), and Auto-Play Next Episode.
* **Auto-Sync Pipeline:** Automated catalog sync (`npm run sync`, Windows Task Scheduler & GitHub Actions Pages deployment) keeping `home.json` and category shards updated.

### Technical Stack
* **Frontend:** TypeScript, React 19, Vite, Tailwind CSS v4, Lucide Icons
* **Backend Proxy & Tooling:** Node.js (`media-proxy.mjs`), FFmpeg / FFprobe, GitHub Actions

### Links
* **Live Catalog:** [masrur-siam.github.io/DhakaFlix](https://masrur-siam.github.io/DhakaFlix/)
* **GitHub Repository:** [Masrur-Siam/DhakaFlix](https://github.com/Masrur-Siam/DhakaFlix)

<p align="center">
  <img src=".github/banner.svg" alt="ENG SPECS CMS" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="" /> <img src="https://img.shields.io/badge/Tailwind-Vite-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="" /> <img src="https://img.shields.io/badge/Backend-Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="" />
</p>

## Overview

A customizable CMS for engineering teams to upload, organize, and edit technical specifications across a **Category → Job → Page** hierarchy. All persistence is backed by Firebase Realtime Database and Firebase Storage, with a built-in Schema Editor for defining custom page blocks (file uploads, Markdown, checkboxes).

## Features

- **Structured Navigation:** Filter and jump directly to specifications by Category, Job ID, and Page Number.
- **Schema Editor:** Create and reorder reusable page templates and field blocks per category.
- **Real-time Search:** Instant filtering across jobs, categories, and specification pages.
- **Firebase Persistence:** Realtime Database for structured spec data and Firebase Storage for attachments.

## Getting Started

```bash
npm install
npm run dev      # Start Vite development server
npm run build    # Build for production
npm test         # Run Playwright end-to-end tests
```

See `PRD.md` for full architecture and schema details.

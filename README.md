<p align="center">
  <img src=".github/banner.svg" alt="ENG SPECS CMS" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="" /> <img src="https://img.shields.io/badge/Tailwind-Vite-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="" /> <img src="https://img.shields.io/badge/Backend-Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="" />
</p>

## Overview

A customizable CMS for engineering teams to upload, organize, and edit technical specifications across a **Category → Job → Page** hierarchy, backed exclusively by Firebase Realtime Database and Firebase Storage.

## Features

- Structured Category → Job → Page specification navigation and CRUD views.
- Built-in Schema Editor to define and reorder custom page blocks (file uploads, Markdown, checkboxes).
- Real-time search and filtering across jobs, categories, and pages.
- Firebase Realtime Database + Storage persistence with Playwright end-to-end tests.

## Getting Started

```bash
npm install
npm run dev      # Start Vite development server
npm run build    # Build for production
npm test         # Run Playwright end-to-end tests
```

## Project Layout

- `src/` — React + TypeScript + Tailwind application source
- `tests/` & `playwright.config.ts` — Playwright end-to-end tests
- `PRD.md` — Product requirements, data architecture, and schema documentation
- `index.html`, `theme.json`, `components.json` — Entry point and UI configuration

# Danny Blacka — Creative Portfolio
![App Preview](https://imgix.cosmicjs.com/6416bc00-2704-11f1-9754-d7196a81e564-autopilot-photo-1611606063065-ee7946f0787a-1774303523770.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, dark-themed developer portfolio built with **Next.js 16** and **Cosmic CMS**. Showcases projects with screenshots and live demos, professional work experience in a beautiful timeline, and skills organized by category with proficiency indicators.

## Features

- 🏠 **Dynamic Homepage** — Hero section, featured projects, skills overview, recent experience
- 🚀 **Projects Gallery** — Grid layout with screenshots, tech stack badges, live/GitHub links
- 💼 **Work Experience Timeline** — Chronological career history with detailed descriptions
- 🛠️ **Skills Dashboard** — Categorized skills with proficiency bars and icons
- 📱 **Fully Responsive** — Mobile-first design that looks great on all devices
- ⚡ **Server-Side Rendering** — Fast page loads with Next.js 16 App Router
- 🎨 **Dark Theme** — Bold, modern design with indigo-violet gradient accents
- 🔒 **Type-Safe** — Full TypeScript with strict mode and comprehensive type definitions
- 🌐 **SEO Optimized** — Proper metadata for all pages

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69c1b8d6ec4fb67837106d90&clone_repository=69c1ba22ec4fb67837106dbf)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a developer portfolio with projects (including screenshots, tech stack, and live URLs), skills, and work experience."

### Code Generation Prompt

> "Build a Next.js application for a creative portfolio called 'Danny Blacka'. The content is managed in Cosmic CMS with the following object types: projects, work-experience, skills. Create a beautiful, modern, responsive design with a homepage and pages for each content type."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [React 19](https://react.dev/) — UI library
- [TypeScript 5](https://www.typescriptlang.org/) — Type-safe JavaScript
- [Tailwind CSS 3](https://tailwindcss.com/) — Utility-first CSS framework
- [Cosmic CMS](https://www.cosmicjs.com/docs) — Headless content management
- [@cosmicjs/sdk](https://www.npmjs.com/package/@cosmicjs/sdk) — Cosmic JavaScript SDK

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with a bucket containing `projects`, `work-experience`, and `skills` object types

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd danny-blacka-portfolio

# Install dependencies
bun install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Cosmic credentials

# Run development server
bun dev
```

### Environment Variables

Create a `.env.local` file with:

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

### Fetching Projects
```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: projects } = await cosmic.objects
  .find({ type: 'projects' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a Single Project by Slug
```typescript
const { object: project } = await cosmic.objects
  .findOne({ type: 'projects', slug: 'my-project' })
  .props(['id', 'title', 'slug', 'metadata', 'content'])
  .depth(1)
```

## Cosmic CMS Integration

This portfolio uses three Cosmic object types:

| Object Type | Slug | Key Metafields |
|---|---|---|
| Projects | `projects` | description, screenshot, tech_stack, live_url, github_url, featured |
| Work Experience | `work-experience` | company, role, start_date, end_date, description |
| Skills | `skills` | category, proficiency, icon |

All data is fetched server-side using the Cosmic SDK with proper error handling for empty results (404 responses).

## Deployment Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository on [Vercel](https://vercel.com)
3. Add environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Deploy

### Netlify

1. Push your code to GitHub
2. Import on [Netlify](https://netlify.com)
3. Set build command: `bun run build`
4. Set publish directory: `.next`
5. Add environment variables
6. Deploy

<!-- README_END -->
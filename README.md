# Gilberto's Portfolio Website

[https://gilber.to](https://gilber.to)

## 🔄 Forking

You can copy and fork this repo for your own site as long as you link back to [my site](https://gilber.to)

## 🛠 Stack

- [Next.js](https://nextjs.org/) - A React framework with hybrid static & server rendering, and route pre-fetching.
- [Vercel](https://vercel.com/) - A platform for frontend frameworks and static sites.
- [Tremor](https://www.tremor.so/) - A library for creating area charts.
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework for rapid UI development.
- [TypeScript](https://www.typescriptlang.org/) - A typed superset of JavaScript that compiles to plain JavaScript.

## 📁 Project structure

```
$PROJECT_ROOT
├── public                    # Images, favicon, resume, social previews
├── src
│   ├── app
│   │   ├── api               # Weekly visitor-summary cron route
│   │   ├── layout.tsx        # Root layout, fonts, analytics
│   │   ├── not-found.tsx     # 404 page
│   │   └── page.tsx          # Home page
│   ├── assets
│   │   └── icons             # SVG icons
│   ├── components
│   │   ├── AreaChart         # Visitor and load-time sparklines in the nav
│   │   ├── VisitorGlobe      # Globe and "Hello from" greeting
│   │   └── ...               # Bio, projects, nav, footer, theme toggle
│   ├── lib                   # Server actions, database queries, metadata
│   ├── styles                # Global CSS and theme colors
│   └── utils                 # Client hooks (page load time, scroll tracking)
├── tailwind.config.ts
└── vercel.json               # Cron schedule
```

# Ruqaiya Electricwala: Portfolio

My personal portfolio site, built with Next.js, TypeScript and Tailwind CSS.

## Run it on your computer

```bash
npm install     # first time only: downloads the libraries the site uses
npm run dev     # starts the site at http://localhost:3000
```

Other commands:

- `npm run build`: builds the production version and checks for errors
- `npm run lint`: checks the code style

## Where things live

| To change… | Edit this file |
| --- | --- |
| Hero, About, Skills, Contact text, links | `src/data/site.ts` |
| Experience timeline | `src/data/experience.ts` |
| Recommendations | `src/data/recommendations.ts` |
| Projects (text, tags, links, screenshots, order) | `src/data/projects.ts` |
| Colors, light and dark mode | `src/app/globals.css` |
| Page title and link-preview text | `src/app/layout.tsx` |
| Link-preview image | `src/app/opengraph-image.tsx` |

The words live in `src/data/`, and the design lives in `src/components/`.
Updating your content never requires touching the design code.

### Add your photo

1. Put the photo in the `public` folder, for example `public/ruqaiya.jpg`.
2. In `src/data/site.ts`, change `photo: null` to `photo: "/ruqaiya.jpg"`.

### Add or change a project screenshot

1. Put the image in `public/projects/<project-slug>/`.
2. Add its path to that project's `images` list in `src/data/projects.ts`.
   The first image is the cover; any others appear in a Gallery on the
   project page.

### Add a project

Copy one of the project blocks in `src/data/projects.ts` and change it.
`featured: true` puts it on the home page; every project appears on
`/projects` and gets its own page at `/projects/<slug>`.

## How the pieces fit

- `src/app/` holds the pages. Each folder is a web address:
  - `page.tsx` is the home page
  - `projects/page.tsx` is `/projects`
  - `projects/[slug]/page.tsx` is one template for every project page
  - `not-found.tsx` is the 404 page
  - `layout.tsx` wraps every page with the navbar and footer
- `src/components/` holds the reusable building blocks (Navbar, Hero,
  ProjectCard and so on).
- Dark mode: `ThemeScript.tsx` applies your saved choice before the page is
  drawn, and `ThemeToggle.tsx` switches it and remembers it.

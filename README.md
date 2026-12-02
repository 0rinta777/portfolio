# Orinta Juodgudytė · Portfolio

My personal portfolio website, built with Vue, Vite and Tailwind CSS.

**Live site:** [orintajuodgudyte-portfolio.web.app](https://orintajuodgudyte-portfolio.web.app)

![Portfolio preview](portfolio/public/og-image.jpg)

## About

I'm a 3rd semester Multimedia Design student at Syddansk Erhvervsakademi in Esbjerg, heading toward a future in web development and UX/UI design. This site brings together my development and design work in one place, and I designed and built it myself.

## Features

- **Single-page layout** with smooth scrolling between About, Skills, Development, Design and Contact
- **Project carousels** for development and design work, with a lightbox for image galleries and direct links to live sites
- **All projects in one data file** (`src/data/projects.js`), so adding a new project doesn't touch any component code
- **Small interactive details:** a typing effect in the hero, a pink sparkle cursor trail, a scroll progress bar and hover animations on the skill icons
- **Responsive** on phones, tablets and desktops
- **Accessible motion:** animations switch off for visitors who have "reduce motion" turned on
- **Optimised images** and a custom link preview for sharing on LinkedIn and other platforms

## Tech stack

- [Vue 3](https://vuejs.org/) with the Composition API (`<script setup>`)
- [Vite](https://vite.dev/) for development and building
- [Tailwind CSS 4](https://tailwindcss.com/) for styling
- [Firebase Hosting](https://firebase.google.com/docs/hosting) for deployment
- Git and GitHub for version control
- [Claude](https://claude.ai) as an AI coding assistant during development

## Project structure

```
portfolio/
├── public/
│   ├── assets/            # Images, project covers and skill icons
│   ├── CV_ORINTA_JUODGUDYTE.pdf
│   └── og-image.jpg       # Link preview image
├── src/
│   ├── components/        # Page sections (Hero, About, Skills, Works, Contact...)
│   ├── composables/       # Reusable logic (carousel, scroll reveal)
│   ├── data/
│   │   └── projects.js    # All development and design projects
│   ├── App.vue
│   └── main.js
├── index.html
└── firebase.json
```

## Running it locally

You need [Node.js](https://nodejs.org/) installed.

```bash
cd portfolio
npm install
npm run dev
```

Then open the local link shown in the terminal, usually `http://localhost:5173`.

## Adding a project

Open `portfolio/src/data/projects.js` and add an object to `developmentProjects` or `designProjects`:

```js
{
  title: 'Project name',
  description: 'A short description of the project.',
  cover: '/assets/dev/projectcover.jpg',
  type: 'link',               // 'link' opens a URL, 'gallery' opens images, 'none' does nothing
  url: 'https://example.com',
}
```

Put the cover image in `portfolio/public/assets/`.

## Deploying

```bash
cd portfolio
npm run build
firebase deploy
```

## Contact

- Email: [orinta1133@gmail.com](mailto:orinta1133@gmail.com)
- LinkedIn: [linkedin.com/in/orinta-juodgudyte](https://www.linkedin.com/in/orinta-juodgudyte/)
- GitHub: [github.com/0rinta777](https://github.com/0rinta777)

<<<<<<< HEAD
# Livetha Sree — Portfolio

Personal portfolio for data analyst and data scientist applications. Content lives in `src/data` so pages can be updated without editing layout components.

## Edit content

| What | Where |
| --- | --- |
| Name, headline, education, social links | `src/data/profile.js` |
| Projects and case studies | `src/data/projects.js` |
| Skills | `src/data/skills.js` |
| Timeline | `src/data/journey.js` |
| Navigation labels | `src/data/navigation.js` |

Leave unknown links and claims empty. The interface shows a placeholder or “coming soon” state instead of a broken button.

## Photograph

1. Save the photo as `public/images/profile.jpg`.
2. In `src/data/profile.js`, set `photo.available` to `true`.

## Resume PDF

1. Save the file as `public/documents/Livetha-Sree-Resume.pdf`.
2. In `src/data/profile.js`, set `resume.available` to `true`.

## Contact form

The form uses [Web3Forms](https://web3forms.com). It does not report success unless that service accepts the message.

1. Copy `.env.example` to `.env`.
2. Set `VITE_WEB3FORMS_ACCESS_KEY`.
3. Restart the dev server.

Add a public email and LinkedIn URL in `src/data/profile.js` when you want those links to appear. GitHub already points to `https://github.com/Livetha-sree`.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Vercel

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Add `VITE_WEB3FORMS_ACCESS_KEY` in the project environment settings

`vercel.json` rewrites all routes to `index.html` so React Router pages work on refresh.
=======
# livetha-portfolio
>>>>>>> 63f1ac8ef3602515ccff56b67f9d51fd07a3e4e9

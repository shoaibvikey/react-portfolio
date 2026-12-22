# React portfolio

A minimal, responsive portfolio built with React and Vite.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed in the terminal. To produce a production build, run `npm run build`. The generated site is in `dist/`. Use `npm run preview` to preview that build.

## Personalize

- Edit `src/content.js` for your name, role, summary, email, experience, projects, education, certifications, and tools. All current personal and career details are examples.
- Put your photo in `public/portrait.jpg` and set `profile.photo` to `'/portrait.jpg'` in `src/content.js`. An illustrated placeholder appears until you add a photo.
- Add a `url` field to a project to show a visit link in its detail dialog. The project artwork is a simple illustrative preview.
- Adjust the colors in the `:root` variables in `src/styles.css`.
- Update the description in `index.html` for search engines.

The contact button opens the visitor’s email application using the address in your profile. Replace the example address before publishing.

## Optional additions

A downloadable résumé, links to your professional profiles, or a short writing section can be useful once you have content to share.

## GitHub Pages

The included GitHub Actions workflow builds and deploys the site on every push to `main`. In the repository settings, set Pages → Build and deployment → Source to GitHub Actions. The Vite configuration uses relative asset paths so the site works under a repository URL.

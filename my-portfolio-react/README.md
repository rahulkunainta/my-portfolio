# Rahul Kunainta Portfolio

React, Vite, React Router, Tailwind CSS, GSAP, vanilla-tilt and lottie-player.

## Commands
    npm install
    npm run dev       # development server
    npm run build     # production build in dist/
    npm run preview   # serve the build

## Structure
- `src/components`: one folder per section, plus shared and layout pieces
- `src/data`: projects, certificates, skills and card text
- `src/hooks`: typing, scroll and reveal behaviour
- `src/styles/original.css`: the original stylesheet, unchanged
- `public/assets`: original images, Lottie JSON and resume
- `docs`: Mermaid diagrams and notes

## Routing
`/` is the single-page portfolio; `#about`, `#showcase` and `#contact` scroll as before. Any other path shows NotFound.

## Deployment
Vercel or Netlify: build command `npm run build`, output `dist`. Add an SPA rewrite to `index.html` so unknown paths reach the app.

## Carried over from the original
- The splash screen was commented out, so it is not shown.
- "View All Certificates" only changes its label; no certificate is hidden.
- Project overlay links point to `#`.
- Project images (Unsplash) and the About animation (LottieFiles) load from external URLs.
- The contact form posts to Web3Forms.

## Not yet verified
Dependencies have not been installed, and the app has not been built, run or compared with the original in a browser.

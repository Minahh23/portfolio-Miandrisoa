Developer Portfolio
===================

This is a minimal, responsive developer portfolio scaffold. It includes:

- `index.html` — the site markup (Hero, About, Projects, Skills, Contact)
- `css/styles.css` — responsive styles and simple theme variables
- `js/main.js` — mobile nav toggle, footer year, and demo contact form validation

Getting started
---------------

Open a terminal (PowerShell) in the `portfolio` folder and run one of the following to serve locally.

Using Python's simple HTTP server (recommended if Python is installed):

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

If you have Node.js installed, you can install `serve` quickly:

```powershell
npm install -g serve
serve -l 8000
```

Customizing the site
--------------------

- Replace `Your Name` in `index.html` and update the hero text.
- Add project links and descriptions in the `#projects` section.
- Update skills in the `#skills` list.
- Replace the contact form handling in `js/main.js` with your email provider or server endpoint.

Deploying
---------

This site can be deployed on GitHub Pages. Create a repository and push the `portfolio` folder as the repository root or use the `gh-pages` branch.

Next steps I can help with
-------------------------

- Add a build step (Parcel/webpack/Vite) and TypeScript
- Wire the contact form to an email endpoint (Netlify Forms, Formspree, or your server)
- Add analytics, SEO meta tags, or Open Graph images

If you'd like, I can now:
- Commit these files into a git repo and create a README commit
- Wire the contact form to a demo Formspree endpoint
- Convert the layout to a static React/Vue app

Tell me which next step you prefer.

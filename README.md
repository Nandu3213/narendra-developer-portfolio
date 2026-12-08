# Narendra Medarametla — Developer Portfolio

A React portfolio for a final-year B.Tech CSE student focused on Python, machine learning, generative AI and backend development. It includes interactive project architectures, expandable case studies, an engineering journal, education, resume and contact sections.

## Local setup

Install Node.js 22 LTS or later. Open a terminal in this folder and run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To verify the production output:

```sh
npm run build
npm run preview
```

The build compiles the client and prerenders the HTML into `dist/`, so crawlers can read the portfolio before JavaScript loads. The interactive controls hydrate in the browser.

## Make it yours

Copy `.env.example` to `.env.local`, then fill in the values you want to publish. Restart the development server or rebuild after editing environment values. Vite embeds these values in the site, so use public information.

| What to edit | Where |
| --- | --- |
| Professional email | Set `VITE_CONTACT_EMAIL`. The email link and copy button appear when the address is set. |
| LinkedIn | Set `VITE_LINKEDIN_URL` to your complete public profile URL. |
| Resume PDF | The site uses `public/resume.pdf` by default. When updating it, replace the PDF and regenerate `public/assets/resume-preview.webp` and `src/data/resume-text.txt` from the same source. A different `VITE_RESUME_PATH` uses the browser’s PDF viewer for that file. |
| Public site URL | Set `VITE_SITE_URL` to the complete deployed origin, such as `https://your-portfolio.vercel.app`. This enables absolute canonical and social image URLs. |
| Education | Edit the entries in `profile.education` in `src/data/portfolio.js`. |
| Project and skill details | Edit `projects` and `skillGroups` in `src/data/portfolio.js`. |
| New engineering logs | Append a record with a unique `id`, `number`, `title`, `summary`, `tags`, and `sections` to `engineeringLogs` in the same file. |

Project URLs are external. CampusMind AI redirected to Streamlit sign-in during delivery checks, so visibility and app functionality depend on that deployment’s access settings.

## Publish the source on GitHub

1. Create an empty GitHub repository such as `narendra-portfolio`. Skip GitHub's option to initialize the repository if using these commands.
2. In this folder, run:

```sh
git init
git add .
git commit -m "Build developer portfolio"
git branch -M main
git remote add origin https://github.com/Nandu3213/narendra-portfolio.git
git push -u origin main
```

If you picked another repository name, use its actual URL. Ensure any resume you commit is suitable for the intended audience.

## Deploy to Vercel

1. Import the portfolio repository as a new Vercel project. Use the folder containing `package.json` as the root directory.
2. The included `vercel.json` selects the Vite preset, `npm ci`, `npm run build` and `dist` output. Choose Node.js 22.x or later in Project Settings.
3. Add the confirmed `VITE_*` values in Project Settings → Environment Variables. Set `VITE_SITE_URL` to the final production origin and redeploy after adding or changing it.
4. Open the deployed URL and check the project links, mobile navigation and enabled contact/resume controls.

See [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite) for the provider’s current deployment workflow.

## Folder structure

```text
public/
  assets/                 Dashboard screenshot and social sharing card
  favicon.svg
scripts/
  prerender.mjs           Renders the portfolio into the built HTML
src/
  components/             Navigation, visuals, projects, resume and contact
  data/portfolio.js       Profile, skills, projects and journal entries
  App.jsx                 Page sections
  entry-server.jsx        Static rendering entry point
  main.jsx                Browser entry and hydration
  styles.css              Tailwind and portfolio styles
index.html                Metadata and document shell
package.json              Scripts and dependencies
package-lock.json         Reproducible dependency lock
vercel.json               Vercel build and headers
vite.config.js            React, Tailwind and URL metadata configuration
```

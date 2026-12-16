# Abdul Azeem Sikander · Portfolio

My personal portfolio: ML & Data Science, Working Student at Fraunhofer HHI, based in Berlin.
It covers my work experience, education, skills, and a downloadable CV.

A static site with no build step, deployed on Netlify from the `main` branch.

## Features

- **Glass design.** Frosted panels, cards, chips and buttons with an iOS-style "liquid glass" look over soft mesh gradients.
- **Floating navigation.** A glass capsule with a pill that slides to the section in view; on mobile it becomes a compact menu.
- **Light and dark mode.** Follows the system setting, can be switched in the nav, and is remembered per browser.
- **Sidebar intro.** Portrait, name, role and location animate in one after another. The animations are turned off for visitors who prefer reduced motion.
- **Experience and education cards.** Company logos, date pills (the current role is marked), short bullet points and tech tags.
- **Responsive.** Fixed sidebar on desktop; stacked layout on tablets and phones.

## Tech

- HTML, CSS and vanilla JavaScript, built on top of the [Strata](https://html5up.net/strata) template by HTML5 UP
- [Inter](https://rsms.me/inter/) font, [Font Awesome](https://fontawesome.com/) icons
- Hosted on [Netlify](https://www.netlify.com/)

## Project structure

```
netlify.toml              Netlify settings (publish directory: public, no build)
public/
  index.html              all page content
  cv.pdf                  CV offered by the "Download CV" button
  assets/css/
    main.css              Strata template (unchanged)
    nav.css               glass navigation bar
    custom.css            themes, typography, sidebar, cards, animations
    glass.css             gradient backgrounds and glass surfaces
    preview.css           owner-only customize panel
  assets/js/
    main.js               Strata template (unchanged)
    nav.js                mobile menu and active-section highlight
    theme.js              light/dark mode
    preview.js            gradient picker (owner-only customize panel)
  images/                 portrait, sidebar photo, company and university logos
```

## Run locally

No install needed. Serve the `public` folder with any static server, for example:

```bash
python -m http.server 8000 -d public
```

Then open http://localhost:8000.

### URL options

| Option | What it does |
| --- | --- |
| `?theme=light` or `?theme=dark` | Forces a colour mode for that visit |
| `?bg=sunset` | Previews a background gradient: `aurora` (default), `sunset`, `ocean`, `lavender`, `mint`, `dune`, `dusk`, `graphite` or `plain` |
| `?customize` | Shows the customize panel and any unfinished sections on this browser; `?customize=0` turns it off again |

## Deployment

Every push to `main` is published by Netlify. The publish directory is `public`, and there is no build command.

## Credits

- Template: [Strata](https://html5up.net/strata) by [HTML5 UP](https://html5up.net), licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) (see `public/LICENSE.txt`)
- Sidebar photo: [Lizixi Zhu on Unsplash](https://unsplash.com/de/fotos/ein-wunderschones-palastgebaude-mit-einer-kuppel-3605MWgS8N0)
- Company and university logos belong to their respective owners.

## Contact

- LinkedIn: [linkedin.com/in/azeemsikander](https://www.linkedin.com/in/azeemsikander/)
- GitHub: [@abdulazeemsikander](https://github.com/abdulazeemsikander)
- Fiverr: [fiverr.com/azeemsikander](https://www.fiverr.com/azeemsikander)
- Email: azeemsikander@hotmail.com

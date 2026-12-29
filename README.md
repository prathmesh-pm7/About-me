# Prathmesh.dev · Developer portfolio

[Visit my portfolio](https://about-me-two-henna.vercel.app/) · [Browse my projects](https://about-me-two-henna.vercel.app/#work) · [View my GitHub profile](https://github.com/prathmesh-pm7)

I built this site to give projects useful entry points. Try the live web apps or follow the public source links to see how they work. Iris has a Windows setup guide. Shelf and Campus, my college bot, have private repositories.

## Project gallery

| [Plan](https://task-manager-web-psi.vercel.app/) | [School](https://school-manager-two-kohl.vercel.app/) |
| --- | --- |
| [![Plan workspace](about-me/images/task-manager-preview.jpg)](https://github.com/prathmesh-pm7/plan) | [![School workspace](about-me/images/school-manager-preview.jpg)](https://github.com/prathmesh-pm7/school) |
| [RPS](https://rock-paper-scissor-game-self-delta.vercel.app/) | [Prathmesh.id](https://profile-card-hazel-omega.vercel.app/) |
| [![RPS game](about-me/images/rock-paper-scissors-preview.jpg)](https://github.com/prathmesh-pm7/rps) | [![Digital visiting card](about-me/images/profile-card-preview.jpg)](https://github.com/prathmesh-pm7/prathmesh.id) |

Select a title to open the app or a screenshot to read its code.

**[Shelf](https://shelfbyprathmesh.vercel.app/)** — Mobile-first cloud inventory for small businesses, with a photo catalogue, custom fields, multiple businesses, team invitations, administrative controls and exports. Sign-in required; source repository is private.

## One page, two layouts

Choose **Print / Save as PDF** to turn the portfolio into a compact résumé. The [HTML](about-me/index.html) holds the projects, skills, education and certificates. The [stylesheet](about-me/styles.css) handles screen and print layouts. The [JavaScript](about-me/script.js) opens the browser’s print dialog.

## Preview locally

Open [about-me/index.html](about-me/index.html) in a browser, or run this from the repository root with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory about-me
```

Visit [localhost:8000](http://localhost:8000/). No build step is required. After editing a project, check its demo link, screenshot and print preview.

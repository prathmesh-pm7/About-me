# Prathmesh.dev · Developer portfolio

[Visit Prathmesh.dev](https://prathmesh-pm7.vercel.app/) · [Browse my projects](https://prathmesh-pm7.vercel.app/#work) · [View my GitHub profile](https://github.com/prathmesh-pm7)

I built this site to give projects useful entry points. The [app launcher](https://prathmesh-pm7.vercel.app/#apps) opens the six browser apps directly; it is especially useful as a home-screen shortcut on a phone. Try the live web apps or follow the public source links to see how they work. Iris has a Windows setup guide. Shelf and [Campus](https://campusbyprathmesh.vercel.app/), my college bot, have private repositories.

## Project gallery

| [Plan](https://planbyprathmesh.vercel.app/) | [School](https://schoolbyprathmesh.vercel.app/) |
| --- | --- |
| [![Plan workspace](about-me/images/task-manager-preview.jpg)](https://github.com/prathmesh-pm7/plan) | [![School workspace](about-me/images/school-manager-preview.jpg)](https://github.com/prathmesh-pm7/school) |
| [RPS](https://rpsbyprathmesh.vercel.app/) | [Prathmesh.id](https://prathmesh-id.vercel.app/) |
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

## Security and ownership

This portfolio publishes intentionally public project and contact information, with no login, database, private records, or in-app editing. The live deployment uses an enforced content security policy, clickjacking and MIME-sniffing protection, restricted browser permissions and HTTPS transport. Site changes are made through the owner’s authenticated GitHub/Vercel workflow; public visitors do not need a Google account or an admin role.

## Privacy, terms and app readiness

- [Privacy policy](https://prathmesh-pm7.vercel.app/privacy.html)
- [Terms & conditions](https://prathmesh-pm7.vercel.app/terms.html)

You can add the public site to your home screen using a supported browser. It is an online portfolio/contact page, not a native app; it has no offline service worker.

This is a web release, not an Android store release. Before any store submission, validate the packaged Android build on devices, app-specific Data safety declarations, current target SDK/signing and developer account requirements, store content/ratings and the current privacy/terms language. Confirm minimum functionality under [Google Play’s policies](https://support.google.com/googleplay/android-developer/answer/18977446). Review privacy disclosures against actual hosting settings; no Play Store approval is implied.

Project search filters the existing published cards locally, with no saved search history or external requests. Project links remain stable.

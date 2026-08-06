# Personal Portfolio

Riccardo Pastrone's personal portfolio — a static, single-theme-toggle website built with plain HTML, CSS and vanilla JavaScript (no frameworks, no build step).

**Live pages**

| Page | File | Description |
|---|---|---|
| Home | `index.html` | Landing page with a typewriter intro animation |
| UniTO | `unito.html` | Interactive browser for University of Turin exercises (year → subject → exercise → code terminal) |
| Twitch | `live.html` | Embedded live stream player |
| About | `about.html` | Bio, location and tech stack |
| Setup | `setup.html` | Hardware/workspace showcase |
| Contacts | `contact.html` | Contact form and social links |

## Tech stack

- HTML5 / CSS3 (custom properties for theming, CSS Grid, `clamp()` for fluid typography)
- Vanilla JavaScript (no dependencies)
- Light/dark theme toggle, persisted via `localStorage`
- Fully responsive, from desktop down to small phones

## Project structure

```
├── index.html          Home page
├── unito.html           UniTO exercises browser
├── unito-data.js         Exercise data (years → subjects → exercises)
├── unito.js               UniTO page logic (dropdown, cards, terminal)
├── about.html            About page
├── setup.html            Setup / workspace page
├── contact.html          Contact page
├── live.html              Twitch embed page
├── style.css               Shared stylesheet for all pages
└── script.js                Shared behavior: theme toggle, scroll reveal, typewriter
```

## Adding a UniTO exercise

Exercises shown in the UniTO terminal live in `unito-data.js`. Add an entry to the right subject's `exercises` array:

```js
{
    title: "Exercise name",
    filename: "exercise1.c",
    language: "c",
    code: `your code here`
}
```

No other file needs to change — `unito.html` reads this data and builds the menu, subject cards and exercise list automatically.

## Version history

### v3.0 — UniTO exercises service online
- Launched the interactive UniTO exercises browser: pick a year, then a subject, then an exercise, and the code opens in a terminal-style viewer.
- Added `unito-data.js` as the single source of exercise content, so new exercises can be added without touching any HTML, CSS or page logic.
- Published the feature site-wide via the main navigation.

### v2.0 — Setup page and mobile/readability improvements
- Added the Setup page showcasing current and past hardware.
- Reworked layout and typography to scale smoothly across screen sizes, from desktop down to small phones, without changing the overall visual design.
- General readability and spacing improvements across all pages.

### v1.0 — Initial release
- First public version of the portfolio: Home, About, Twitch and Contacts pages.
- Light/dark theme toggle with persisted preference.
- Responsive glassmorphism design with scroll-reveal animations.

## License

Personal project — all rights reserved unless stated otherwise.

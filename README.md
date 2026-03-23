# FlowCounter — Occupancy Counter App
 
A mobile-first occupancy counter app I built while learning JavaScript through Scrimba. Practiced vanilla HTML, CSS, and JavaScript — added features like save history, max capacity warnings, and a light/dark mode toggle along the way.
 
## Features
 
- **Increment / Decrement** — tap Enter or Exit to track people going in and out
- **Save entries** — saves the current count with a timestamp to a history list
- **Max capacity warning** — set a limit in Settings; the counter turns red when reached
- **History view** — see all previously saved entries in one place
- **Light / Dark mode** — toggle between themes from the Settings panel
- **Clear history** — wipe all saved entries from Settings
 
## Built With
 
- HTML
- CSS (custom properties / design tokens, no frameworks)
- Vanilla JavaScript
 
## What I Learned
 
- Structuring CSS with design tokens using `--custom-properties`
- Separating concerns across `index.html`, `index.css`, and `index.js`
- DOM manipulation with `createElement`, `prepend`, and `classList`
- Building show/hide navigation without a framework
- Theming with CSS variable overrides instead of JavaScript color-swapping
 
## Project Structure
 
```
Tally-WebApp/
├── index.html
├── index.css
└── index.js
```
 
## Course
 
Built as part of the [Scrimba](https://scrimba.com) JavaScript curriculum.
 

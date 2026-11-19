# Command Palette — Six Decisions

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/command-palette-six-decisions/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable command-palette recreation based on the uploaded 101-second video.

## Six visible UX upgrades and specifications

1. **Hierarchy — The input comes first.** Search input: 68px (before: 44px); query text: 26px; details: 14px.
2. **Grouping — Sort by what it does.** Three groups: Actions, Pages, Recent; 24px icons; 52px rows.
3. **Match — Show why it matched.** Typed letters are highlighted in every matching result. The video demonstrates query `inv`.
4. **Focus — Enter needs a target.** First row selected; 18px radius; lifted shadow with y=30 and blur=64.
5. **Shortcuts — Teach the keys.** ⌘N for New invoice, ⌘I for Invite teammates, ↑/↓ navigate, Enter opens, Esc closes. Footer teaches the keys.
6. **Motion — Every key answers.** Palette opens in 150ms, filters on every key, selection slides in 120ms, Enter shows an opening state.

## Included searchable records

**Actions**
- New invoice — Billing — ⌘N
- Invite teammates — Team — ⌘I

**Pages**
- Invoices — Billing
- Inventory — Products

**Recent**
- Invoice #1042 — Opened 2h ago

The command palette starts with `inv` cleared so the user can test typing from scratch; try `inv`, `team`, `stock`, or `invoice`.

## Run locally

No dependencies or build step required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Files

- `index.html` — command palette, demo intro, six decision notes
- `styles.css` — dark UI, hierarchy, grouped rows, focus, shadow, 150ms/120ms transitions
- `app.js` — filtering, match highlighting, keyboard navigation, shortcuts, opening state

## Accuracy note

The video shows a UI design breakdown and interaction specs, not original HTML/CSS/JavaScript source. This project is a complete runnable recreation of the visible command palette and its six decisions, not a claim that the creator's original source code was extracted. The command actions are local demo feedback; they do not connect to an invoicing or team-management backend.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)

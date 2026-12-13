# A Deck of Dietetics

A free, public, static revision website built with HTML, CSS and vanilla JavaScript. No account is needed to use it.

## What's included

- Searchable flashcards with a reveal-answer interaction and four self-rating buttons (Again, Hard, Good, Easy)
- Simple review interval scheduling, so harder cards come back sooner
- Quick multiple-choice quizzes and multi-step case studies, by learning level
- Progress summary by topic, saved in the browser (`localStorage`), with optional email or Google sign-in to sync between devices (Supabase)
- Useful resources and patient signposting pages
- Topic card styles (Classic, Soft, Clean) and an About page

## Files

- `index.html`: page structure
- `styles.css`: styling
- `app.js`: site logic
- `cards.js`: the flashcards
- `scenarios.js`: the case studies

## Editing the cards

Open `cards.js`. Each card is an object in the `cards` array. Fields:

- `id`: unique short identifier (for example `REN03`)
- `level`: `fresh`, `placement` or `band5`
- `topic`: category name
- `q`: question
- `a`: answer/explanation
- `extendedAnswer`: optional extra detail, shown under "More detail"
- `reference`, `referenceUrl`, `referenceNote`: the source, a link to it, and a note such as "Date accessed: 15th November 2026"
- `lastReviewed`: optional, for example `"2026-11"` or `"2026-11-23"`. Shown on the card as "Last reviewed November 2026"
- `reviewedBy`: optional, for example `"Jane Smith, RD"`. Shown after the review date

Example:

```js
{id:"REN03",level:"band5",topic:"Renal",q:"Why should potassium advice be individualised in CKD?",a:"...",reference:"NICE ...",referenceUrl:"https://...",referenceNote:"Date accessed: 15th November 2026",lastReviewed:"2026-12",reviewedBy:"Name, RD"},
```

Only add `lastReviewed` once someone has actually checked the card against its source, and only add `reviewedBy` for a named reviewer who agreed to be named.

## How cards are written and reviewed

- Cards are written in the author's own words from UK sources where possible (NICE, BNF, NHS, patient charities).
- Each card should focus on one idea and, where possible, cite its source with the date it was accessed.
- "Date accessed" means when the author looked at the source. "Last reviewed" means when the card's content was checked against it, and by whom if a reviewer is named.
- The author is a dietetics student. Cards are not clinically reviewed unless the card says so.

## Reporting a mistake

Each flashcard has a "Report a mistake" link, and the About page and footer have a feedback link. By default these open a new GitHub issue with the card details filled in. To receive reports by email instead, set `FEEDBACK_EMAIL` near the bottom of `app.js`.

## Publish with GitHub Pages

1. Create a public repository.
2. Upload the site files to the repository's root as individual files (not a zip).
3. Open **Settings > Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.

## Important limitations

- Progress is saved in the visitor's browser unless they sign in to sync.
- The review intervals are a simple scheduler, not a validated implementation of the full Anki algorithm.
- Content is educational and not clinical advice. Check current guidance, local policies and professional judgement.
- Topic icons are from [Lucide](https://lucide.dev) (ISC licence).

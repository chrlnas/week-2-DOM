# Week 2 lab page — one page, two meetings

This is the page you work on all of week 2. It grows: Monday you make it change
itself, Wednesday you make it answer you.

| File | Who writes it | When |
|---|---|---|
| `index.html` | given, complete | never edited by you |
| `styles.css` | given, complete | never edited by you |
| `app.js` | you — 5 TODOs | **meeting 1**, ★Lab 3 (S6) |
| `widgets.js` | you — 5 TODOs | **meeting 2**, S7 (Parts 5 and 6) |

`index.html` loads both scripts from the start, in that order. On Monday
`widgets.js` is empty and does nothing — leave it alone. On Wednesday you fill
it in, and because it runs second, its version of the skills list is the one
you see.

Before meeting 1: drop a photo at `src/images/profile.jpg`, or let students
reuse their week 1 image. Confirm the page opens with no console errors and an
empty Skills list.

`widgets.js` is wrapped in a pair of braces `{ }`. That is deliberate: both
scripts share one global scope, and `app.js` already used the names `skills`
and `list`, so declaring them again outside a block would be
`SyntaxError: Identifier 'skills' has already been declared`. Write your code
inside the braces and otherwise ignore them. (Week 5 replaces the trick with
modules, which give every file its own scope.)

Solutions: `week2-dom-lab-solution/` — every TODO filled in, each with the
`why` line and an explain-your-code question. Also narrated in
`lecture-notes-week2-meeting1.md` Part 10 (`app.js`) and
`lecture-notes-week2-meeting2.md` Parts 5 and 6 (`widgets.js`).

Lab 4 (S8, fetch and JSON) has its own folder, `week2-fetch-lab/`, because it
uses different data and a different page.

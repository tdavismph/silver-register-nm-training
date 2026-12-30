# SILVER Register Training: New Mexico

An interactive training manual for the [SILVER Register: New Mexico](https://tdavismph.github.io/silver-register-nm/), organized by role. Directions are on the left; the learner does each task in the Register itself, on example data, on the right. The manual checks what was done and answers at once.

It works the way the CMD Register Training and the MCH Register Training do, and its engine was adapted from the CMD one.

- `index.html`, `app.css`, `app.js`: the manual.
- `lessons.js`: the course. A lesson with `steps` is built; one without is listed as "being written". `lessons2.js` holds lessons 2.6 to 2.14 and replaces their planned entries.
- `outline.html`: the outline of all the lessons, drawn from `lessons.js`, so it always matches the course.
- `tests/replay.js`: replays every built lesson in a browser, at desktop and phone widths, and reports any step the manual does not accept.

The manual must be served from the same site as the Register (tdavismph.github.io), because it reads the Register in the other pane. Turn on GitHub Pages for this repository (Settings, Pages, Deploy from a branch, main, root). The address is then the repository's name under tdavismph.github.io.

## Status

Version 0.2, for SILVER Register build NM 0.8.1 or later. 20 of 45 lessons are built. Part 2, the volunteer visitor's, is complete:

| Lesson | For | Teaches |
|---|---|---|
| 1.1 How this manual works | Everyone | The two panes, the score, finding a person |
| 1.2 The words the Register uses | Everyone | CHW, "Flagged for", Yes as the safe answer, example data |
| 2.1 The Today list | Volunteer visitor | Who is due and why |
| 2.2 A monthly visit from start to finish | Volunteer visitor | Blood pressure, the three questions, phone messages, the question from the program, a check that is due, saving |
| 2.3 An urgent reading: save and call | Volunteer visitor | The rest of the visit is set aside; the range a reading must be in |
| 2.4 A first visit | Volunteer visitor | "Are monthly visits welcome?", a No with its reason |
| 2.5 When a person wants visits to stop | Volunteer visitor | Stop visits and Resume visits |
| 2.6 A reading above the line on the card | Volunteer visitor | The line at 140 over 90; two visits in a row |
| 2.7 The seasonal checks | Volunteer visitor | The heating check in full; cooling and vaccines |
| 2.8 The home safety check after a fall | Volunteer visitor | Adding a check that is not due; items left in the home |
| 2.9 Mood questions, and a safety concern | Volunteer visitor | Reading the questions as written; what the safety question covers |
| 2.10 The diabetes risk test, vision and hearing | Volunteer visitor | The scored test; what is urgent on the vision check |
| 2.11 A person in a CHW episode | Volunteer visitor | Who receives flags during an episode; the handoff |
| 2.12 Working without a connection | Volunteer visitor | Records waiting to upload; phoning anything urgent |
| 2.13 Paper forms, the map and My results | Volunteer visitor | Printing a form in two languages; the target of 90% |
| 2.14 Volunteer check | Volunteer visitor | Three whole tasks with no help |
| 3.1 Flags: urgent first | Volunteer coordinator | Recording what was done about a flag |
| 3.2 Reports | Volunteer coordinator | Stopped visits and the pulse survey |
| C.1 When a patient stops volunteer visits | Clinic staff | The To do card and the notices |
| 5.1 The pulse survey | Administrator | Writing and starting a question |

The other 25 are planned and appear in the list of lessons and in `outline.html`.

## Differences from the CMD and MCH manuals

- **No sign-in and no server.** The SILVER Register has no sign-in yet, so scores are kept in the learner's browser. The Leader board and the Team screen show invented names beside the learner's own row, and say so. When the Register has sign-in, a `server/training.sql` like the other two can be added.
- **English only.** The practice copy of the Register is shown in English during a lesson. A Spanish version of the lessons would follow the pattern of `lang_sw.js` in the MCH manual.
- **One logo.** CBIO Initiatives for Global Health.
- A lesson may prepare the practice copy so that it runs the same on any day: lesson 2.2 makes the food questions the one check due, and asks the phone-message question again. Lessons 2.6 to 2.14 make the check they teach the only one due and answer the question from the program, and they tell the learner so.

## Writing a lesson

A step is `info` (reading), `do` (a task checked in the Register), `ask` (a question) or `task` (a whole task with no help). `ok`, `bad`, `partial`, `setup` and `pre` are small expressions run inside the Register; `V` holds what the lesson's `setup` returned. Each `do` step also has a `sol`: what a learner who gets it right would do, written with `click(selector)`, `type(selector, text)` and `pick(selector, choice)`. The replay test uses it, so a change in the Register that breaks a lesson is found before a learner finds it.

    python3 -m http.server 8765        # in the folder that holds both repositories
    PW=<path to playwright> node tests/replay.js "http://localhost:8765/<this folder>/?reg=../silver-register-nm/"

# Deep Mind — your study space

A static, responsive flashcard website for GitHub Pages. No build step, account, or API key required.

## Use it

Open `index.html` in your browser, or serve this folder with any static web server. Create sets, add text and images to either side of a card, study with flip cards, or take multiple-choice quizzes. Edit or delete the included example sets whenever you like.

Your sets and images are saved in IndexedDB in the current browser. Data does not sync between devices or between local and hosted versions. Export a backup before switching browsers, clearing site data, or moving to GitHub Pages. Private browsing may discard data when closed. The site needs no backend. Optional Google Fonts fall back to system fonts when offline.

## Question images

Open a set and choose **Edit set**. Add a file under **Question image**, or paste a direct HTTPS URL into **Question image link**. The definition side has the same upload and link options. **Use link** applies the URL and shows a preview; **Save study set** also applies links you typed without using the preview button. Pending links stay in their fields when another card's preview is updated. Uploaded PNG, JPEG, WebP, and GIF files up to 10 MB remain supported.

Use a link that opens the image itself, rather than a webpage containing it. Query strings and image URLs without a file extension work when the server returns an image. A preview message explains links that fail to load. Remove an image with **Remove image**, or clear its link field and save. Linked images depend on the host and an internet connection; uploading a file keeps a self-contained copy instead. Image requests do not send the study page as a referrer.

CSV backups use `term_image` for the question image and `definition_image` for the definition image. They preserve uploaded images as base64 data and linked images as HTTPS URLs; they do not download linked files into the backup. Both sources can be used together in the same set, including image-only question sides.

The question image appears with its question in both flashcards and tests, including full-group sessions and shuffled cards. It remains visible when a flashcard is flipped to its definition; a separate definition image also appears when attached. A definition image is never substituted for a missing question image. Cards that contain only an image on their question side also work.

Choose **View question image** or **View definition image** to open the preview, then select Fit to width, 150%, 200%, or 300% zoom. Zoomed images scroll inside the preview. Close it with the close button or Escape; preview keys do not flip or advance the underlying flashcard. These views use the images already attached to the card; cards without an image show their text as usual.

## Study-set groups

In **My library**, choose **New group** to create a named group, such as One More Push or NASPA. Open its folder and choose **Add study sets**, select existing sets, and click **Add study sets** to put them in the group. Search helps find sets; selections stay checked when you change the search. Sets already in the group are excluded. Sets from another group move into the chosen group. **Create a set in group** opens the editor with that group selected.

You can also open **All sets**, select individual sets or **Select visible sets**, choose a destination in **Move to**, and click **Move selected**. Search narrows the sets selected by Select visible sets. Each set can belong to one group; choose **Ungrouped** to remove its assignment. The set editor also includes a Group selector, and new sets default to the group you are viewing.

**All sets** lists only sets outside groups. Once assigned, a set disappears from that list and appears inside its group folder. Moving it to Ungrouped or removing the group makes it visible in All sets again. Folder counts show the number of sets in each group.

Inside a group, **Study entire group** combines every card from every member set into one flashcard session. **Test entire group** creates one multiple-choice question per card, with no question limit; answer choices come from that group. Both include every card even if a search is filtering the set list. Use **Shuffle cards** to mix their order, or turn it off to study in set order. Each card/question shows its source set. Read-aloud uses the existing settings, including definitions when flashcards are flipped. The result shows the total covered and the test's score and percentage. **Back to group** returns to the folder; restarting starts another full group session. Empty groups cannot start a session, and tests require at least two cards. Sessions are kept until you leave or reload the page, as with individual-set sessions.

Use the group buttons to filter the library. **Rename group** updates all its member sets. **Remove group** moves its sets to Ungrouped without deleting cards. Groups, including empty ones, stay saved in this browser across reloads. Existing libraries begin in Ungrouped; no study content is changed automatically.

CSV backups include group assignments in the optional `set_group` column. Existing CSV, TSV, and JSON backups still import; backups without groups import into Ungrouped. Imports restore populated groups and reuse matching group names. Empty groups have no card rows and are not included in CSV exports. The header's Export CSV continues to export the entire library, even when a group or search filter is active.

## Import and export

- **Export CSV** in the library downloads all sets into one CSV file. Within a set, it exports only that set.
- CSV exports preserve set titles, descriptions, card text, images, and image links. Uploaded images are stored as base64 data inside image columns; linked images keep their HTTPS URLs.
- **Import CSV** accepts a Deep Mind CSV export or a simple two-column CSV with term and definition. An optional header can be `term,definition`, `front,back`, or `question,answer`. Quoted fields support commas, double quotes, and line breaks.
- Full export columns: `set_id,set_title,set_description,term,definition,term_image,definition_image,set_group`. Each row represents one card. Sets are grouped by set_id, so sets with identical titles remain separate. The original seven-column format is still accepted.
- Imports add new sets; importing a file twice creates duplicates. Existing sets are never overwritten.
- Legacy JSON backups and two-column TSV files can still be imported.
- Images may make CSV files large. Preserve the original exported file for reimport; spreadsheet editors can truncate long image cells. Import files are limited to 100 MB.

Example simple CSV:

```csv
term,definition
Hola,Hello
Gracias,Thank you
```

## Publish on GitHub Pages

1. Create a GitHub repository and upload `index.html`, `style.css`, `deep-mind.css`, `groups.css`, `speech.css`, `study-images.css`, `neural-field.svg`, `app.js`, `naspa-cpe.js`, `math.js`, `algebra2.js`, `max.js`, `calculator.js`, `speech.js`, and `.nojekyll` to its root (or push this folder using Git).
2. In repository **Settings → Pages**, select **Deploy from a branch**, branch `main`, folder `/ (root)`, and Save.
3. Open the website URL GitHub shows once deployment completes.

Relative asset paths support both repository Pages sites and custom domains. Your personal study content stays in your browser; it is not committed to the repository. Export on one device and import on another to transfer it.

## Checks

Run `node --check app.js` and `node test.cjs` for JavaScript syntax and import validation checks.

Run `node groups-test.cjs` for group backup compatibility, filtering, validation, empty groups, atomic saves, and storage failure checks. The workspace's `../groups-browser-check.cjs` exercises group management at desktop and phone widths with an isolated Chrome profile and the supplied One-More-Push CSV, including all 217 cards and 20 diagrams.

Run `node group-study-test.cjs` for complete group coverage, root filtering, source sets, images, quiz choices, results, restart/navigation, empty groups, and large tests. The browser checks also complete all 217 flashcards and all 217 quiz questions at phone, tablet, and desktop widths, and verify that CSV export still includes grouped sets.

Run `node study-images-test.cjs` for question/definition image separation, image-only questions, preview validation, zoom, and modal keyboard safety. The workspace's `../study-images-browser-check.cjs` verifies all 20 diagrams from the supplied CSV in individual and group flashcards/tests, including shuffled association, actual image decoding, upload, reload, preview, zoom, and CSV export at phone, tablet, and desktop widths.

Run `node image-links-test.cjs` for HTTPS URL validation, escaping, upload preservation, pending links, link removal, and grouped CSV round-trip. The workspace's `../image-links-browser-check.cjs` checks the editor, direct links with queries, unavailable images, saved links, every study mode, and backup/reload at phone, tablet, and desktop widths. Its HTTPS requests are intercepted and served with local test images.

## Read aloud

Open **Settings → Read aloud** to turn automatic reading on or off. It starts off by default. When enabled, Chrome reads each flashcard's visible side: the term on the front and the definition when you flip it. **Read term**, **Read definition**, or **Read question** replays the visible text, and **Stop reading** cancels it. Flipping a card stops the previous reading and starts the new side. Quizzes read only questions; answer choices and image-only sides stay silent. Answering a quiz question, leaving study mode, or hiding the tab stops the current reading.

Choose **Female**, **Male**, or **Browser default / all voices** under **Voice gender**, then optionally select a specific voice. **Preview voice** plays a sample even when automatic reading is off. Preferences save in this browser and are separate from study-set CSV backups.

The voices come from Chrome and the device; this feature uses the browser's Web Speech API and needs no site API key. Gender choices use explicit gender labels and the known Windows voices David/Mark (male) and Zira (female). Voices without a known gender remain available under Browser default / all voices. If no voice matches the chosen gender, the page explains this and stays silent until another choice is made. Chrome does not provide a standard voice gender field. See the [SpeechSynthesisVoice properties](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice) and [Windows voice names](https://support.microsoft.com/en-us/accessibility/windows/narrator/appendix-a-supported-languages-and-voices).

The voice list identifies on-device and online voices. An online voice may send the text to its speech provider. Read aloud handles voices that load after the page, missing saved voices, unavailable speech support, and failed browser storage. Include `speech.js` and `speech.css` when publishing. Run `node speech-test.cjs` for voice selection, saved settings, both flashcard sides, quiz-question reading, cancellation, and fallback checks. The workspace's `../speech-browser-check.cjs` verifies the UI at phone, tablet, and desktop widths with mocked speech, so it generates no audio.

## NASPA Certified Peer Educator (CPE) Training

My Library includes the supplied NASPA CPE Modules 1–8 study material: eight sets of ten cards (80 total). Search for `NASPA` to find all modules, then study flashcards or take a quiz. The supplied titles, descriptions, questions, and answers are preserved.

The sets are added once for new and returning visitors. Existing study sets stay intact, and edits or deletions of the CPE sets survive reloads. They support the library's existing CSV export and editing tools. Include `naspa-cpe.js` when publishing; it must load before `app.js`. Run `node naspa-cpe-test.cjs` for content, CSV round-trip, and migration checks.

## Math / Algebra

Open **Math** in the sidebar, then choose an Algebra topic: one-step equations, two-step equations, variables on both sides, or the distributive property. Each session generates 10 problems. Foundations uses positive answers; Challenge includes negative numbers and larger coefficients.

Enter a number, decimal, or fraction and check your answer. Incorrect answers can be retried. Reveal up to two hints or open the complete worked solution, including a substitution check. Use the inline notepad for working. Session results separate unassisted solutions from problems completed with hints or a revealed solution. Practice progress is session-only and is separate from the saved flashcard library and CSV exports.

Run `node math-test.cjs` to check generated equations, answer parsing, hints, scoring, and session completion.

## 3ds Max workshop

Open **3ds Max** in the sidebar for six lessons covering the modifier stack, polygon operations, edge loops, Chamfer, Symmetry, and UV unwrapping. Each has an exercise to try in 3ds Max, a hint, an expected result, a knowledge check, and an Autodesk reference. Completion is tracked for the current page session. **Export lesson cards CSV** creates a CSV you can import into your study library. The website does not run 3ds Max or inspect your models.


## Algebra 2
Choose Math → Algebra 2 for quadratic, exponential, logarithmic, and radical equations. Each topic has two difficulty levels, ten-problem sessions, hints, and worked solutions. Quadratic answers require both real roots, separated by a comma, in either order.


## Math workspace tools
During Algebra and Algebra 2 practice, the problem panel includes a notepad on the left and a calculator on the right. On smaller screens they stack vertically. Notes and calculator contents carry between problems during the page session; reloading clears them. Use Clear notes to empty the notepad. The former Thinking Space sidebar and floating calculator dropdown have been removed.


## Overclock

Overclock is the starting dashboard, above My Library. Complete quests to earn XP and develop Mind, Body, Psychology, Charisma, Comedy, and Entertainment skills. Global levels require 200 XP; each skill level requires 100 XP. Every completion earns 25 XP. Streaks count local calendar days, with yesterday keeping an active streak until today is completed.

Create or edit daily or one-time quests, record targets, minutes and notes, and undo completions. Body quests use your own exercises and targets with gain/lose weight, muscle, cardio, or mobility goals. The game does not prescribe training or weight targets. XP records activity, not health outcomes or proven expertise.

Completed flashcard sessions, quizzes, math sessions, and correct 3ds Max knowledge checks earn Mind XP once per activity per local day. This begins with this update; prior sessions are not backfilled. All progress is browser-local. Overclock has its own Export progress CSV / Import progress CSV controls; study-card CSV files remain separate. Imports merge quests and activities by ID without duplicates and restore the exported profile. Removing a quest retains its activity history.

Publish `overclock.js` and `overclock.css` alongside the other site files. Run `node overclock-test.cjs` for progression, persistence, daily completion, backup, and learning-hook checks.


## Psychology

Psychology includes 23 illustrated lessons in Social skills, Daily habits, Wellbeing, Self-confidence and Relationships. When a group overflows, use the row arrows, swipe, or focus a card and press the left and right arrow keys. Start with [Speaking with more enthusiasm](./?psychology=enthusiasm) and [Showing you care](./?psychology=engagement) or open a specific lesson using its ID in the psychology query parameter. Daily habits covers procrastination, tidying, sleep schedules and focused effort. Each lesson has a scenario, a hint, practice and further reading. Correct checks earn 25 Psychology XP once per lesson per local day. Reflection notes clear on reload and stay out of logs and CSV exports. Include `psychology.js`, `psychology.css` and `psychology-art/` when publishing. Run `node psychology-test.cjs` for navigation, XP and CSV checks.

## Mobile and tablet layout

Publish `responsive.css` and `mobile.js` with the site. At widths of 900px and below, the sidebar becomes a collapsible Sections menu. Cards, lessons, forms, and math tools reflow for smaller screens; inputs use readable text and controls have larger touch targets. Math tools keep their saved size settings, with a mobile minimum width and button height for usability. Oversized tools scroll within their own workspace. Starting a math problem on a touch device does not automatically focus the answer field or open the keyboard.

Verified in headless Chrome at 320, 390, 600, 768, 900, and 1280px: section navigation, study cards and quizzes, lesson layouts, settings, dialogs, calculator interaction, and small/large saved math-tool widths (105 page/viewport overflow checks). Phone screenshots were also reviewed. This is browser emulation, not testing on physical iOS or Android devices.

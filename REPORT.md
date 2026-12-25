# Site redesign report

This report lists the changes from the redesign of the Haru Team site.
The look is the same: dark zinc, white text, blurred background, glass pills.
The layout and the code structure are new.

## Layout and pages

- New shared header: a logo pill on the left and a round menu button on the right.
  The button opens a glass menu with Home, Projects, and Members.
  It closes on an outside click or the Escape key.
- New shared page frame (`PageShell`) with the background, header, and footer.
- Home page has two link cards: Projects and Members.
- Projects page is a numbered list instead of a card grid.
- Members page uses a 3-column grid. Each card shows a profile picture or the name's first letter.
  The team leader has a crown.
- Member profiles come from one data file (`src/data/members.ts`).
  The default profile card shows the picture, role, bio, facts, and links.
- New About section on the `/felzeth` page, before the setup section.
  It has the bio text and a tech stack list: TypeScript, React, Vite, Tailwind CSS, Node.js, Git.
- All URL names are lowercase. Unknown paths show a 404 page.
- The "top" button on the Rek page works again.

## Fixes

- The scrollbar that showed on page load is gone.
  The page entrance animation no longer moves the page down.
- The mobile profile card on `/felzeth` is centered and no longer breaks.
- Felzeth and Rek galleries use local files.

## Pictures

- Added `axon.jpg`, `felzeth.jpg`, `kelvorn.jpg`, and `rek-1..3.webp` to `public/images/`.
- Felzeth uses the CDN picture copied to `felzeth.jpg`.
- Kelvorn's data now comes from his own site.
- Panaz and Satan have no picture yet. Their cards show the first letter of the name.

## Project files

- `src/` uses the new folders: `components/layout`, `components/ui`, `features`, and `data`.
- `index.html` now loads the Inter font.
- `package.json` has pinned versions. `omniroute` is removed.
- `postcss.config.js` and `tailwind.config.ts` point to the config file by path.
- `.gitignore` now ignores the local `experiment/` folder.
  The folder holds the backup, screenshots, and the screenshot tool.

## Checks

- `npm run build` passes (type check and Vite build).
- I served the build and opened `/` and `/felzeth` in Chrome at 1440px and 390px.
  There were no page errors and no missing files.
- I did not open `/projects`, `/members`, or `/rek` after the move.
- I did not deploy.

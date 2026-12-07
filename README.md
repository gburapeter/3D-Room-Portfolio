# Studio

Enter the studio built in Blender and scroll past the record player, desk and chessboard.

[Visit the studio](https://www.gburapeter.art/)

![The studio welcome screen, with a record player, desk and chessboard in a cutaway room.](docs/studio.webp)

## Run locally

Use Node.js 24. This project was tested locally with Bun 1.4.5. From the repository root, run

```bash
bun ci
bun run dev
```

Open the local URL printed by Vite.

## How the tour works

- [StudioStage](src/studio/StudioStage.jsx) shows a still image while the React Three Fiber scene loads. If WebGL fails, the welcome screen offers a direct route to the CV.
- [StudioScene](src/studio/StudioScene.jsx) sets the Theatre.js playhead from the scroll position. That same playhead drives the camera and the rising CV bookmark.
- [FolioContents](src/cv/FolioContents.jsx) holds the work history, projects and paper links. The CV is HTML, so you can select its text and follow its links with the keyboard.

## Browser test

Run `bunx playwright install chromium` once, then `bun run test:e2e`. The test starts a local production build, enters the studio, scrolls to the CV and opens the research paper. Set `PLAYWRIGHT_BASE_URL` to test an existing preview.

# Studio

Enter the studio built in Blender and scroll past the record player, desk and chessboard.

[Visit the studio](https://www.gburapeter.art/)

![The studio welcome screen, with a record player, desk and chessboard in a cutaway room.](docs/studio.webp)

## Run locally

From the repository root, use Node.js 24 to install dependencies and start Vite. These commands run Bun 1.4.5 even if you have another version installed.

```bash
npx --yes bun@1.4.5 ci
npx --yes bun@1.4.5 run dev
```

Open the local URL Vite prints. To check the code or preview a production build, replace `dev` with `lint`, `build`, or `preview`. Run `build` before `preview`.

## How the tour works

- [StudioStage](src/components/StudioStage.jsx) shows a still image while the React Three Fiber scene loads. If WebGL fails, the welcome screen offers a direct route to the CV.
- [Experience](src/components/Experience.jsx) sets the Theatre.js playhead from the scroll position. That same playhead drives the camera and the rising CV bookmark.
- [FolioContents](src/components/TextContent/FolioContents.jsx) holds the work history, projects and paper links. The CV is HTML, so you can select its text and follow its links with the keyboard.

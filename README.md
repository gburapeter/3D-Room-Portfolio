# Studio

Enter the studio built in Blender and scroll past the record player, desk and chessboard.

[Visit the studio](https://www.gburapeter.art/)

![The studio welcome screen, with a record player, desk and chessboard in a cutaway room.](docs/studio.webp)

## Run locally

Use Node.js 24 and Bun 1.4.5. From the repository root, run:

```sh
bun ci
bun run dev
```

Open the local URL printed by Vite. Run `bun run lint` to check the source. To preview a production build, run `bun run build` followed by `bun run preview`.

## How the tour works

- [StudioStage](src/components/StudioStage.jsx) shows a still image while the React Three Fiber scene loads. If WebGL fails, the welcome screen offers a direct route to the CV.
- [Experience](src/components/Experience.jsx) sets the Theatre.js playhead from the scroll position. That same playhead drives the camera and the rising CV bookmark.
- [FolioContents](src/components/TextContent/FolioContents.jsx) holds the work history, projects and paper links. The CV is HTML, so you can select its text and follow its links with the keyboard.

# Peter Ghiurutan-Bura’s studio

My portfolio is a 3D room built in Blender. Enter the studio and scroll past the record player, desk and chessboard. My CV and selected projects appear at the end of the tour.

[Visit the studio](https://www.gburapeter.art/)

![The studio welcome screen, with a record player, desk and chessboard in a cutaway room.](docs/studio.webp)

## Run locally

Use Node.js 24 and Yarn Classic (1.x). Run these commands from the repository root.

```sh
yarn install --frozen-lockfile
yarn dev
```

Open the local URL printed by Vite. To try the production build, run `yarn build` followed by `yarn preview`.

## How the tour works

- [StudioStage](src/components/StudioStage.jsx) shows a still image while the React Three Fiber scene loads. If WebGL fails, the welcome screen offers a direct route to the CV.
- [Experience](src/components/Experience.jsx) sets the Theatre.js playhead from the scroll position. That same playhead drives the camera and the rising CV bookmark.
- [FolioContents](src/components/TextContent/FolioContents.jsx) holds the work history, projects and paper links. The CV is HTML, so you can select its text and follow its links with the keyboard.

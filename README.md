# Comicwerx

A lightweight, zero-dependency comic book rough layout, thumbnailing, and lettering placement web application built with vanilla HTML5 Canvas, CSS, and JavaScript.

## Features

- Immediate Panel Rendering on New Page & Load: Panels render immediately when creating a new page or opening the app without requiring a click on the canvas first.
- Storyboard Pro & Flash Style Select Art (`V` / `L`): Switch to **Select Art** (`V`) and use **Box Select** or freehand **Lasso Select** (`L`) to select individual vector strokes or lift bitmap paint regions—complete with 8-point scale handles, top rotation handle, Flip H/V, Copy/Paste, and Vector-to-Bitmap flattening.
- Dual Vector & Bitmap Brush Engines: Toggle between **Vector Brush** (crisp, individually editable strokes) and **Bitmap Brush** (per-panel raster pixel painting layer with soft airbrush washes, textured brush stamps, and pixel eraser).
- Tabbed Saved Brush Palettes on the Right (`SBP`, `PSD`, `Krita`, `Custom`): Imported brushes automatically route into their matching tab—Storyboard Pro (`.tbr`, `.xml`), PSD (`.abr`), or Krita (`.kpp`, `.gbr`, `.bundle`)—and custom presets save to the active tab.
- Custom Saved Color Palette: Pick any color and click `+ Save Color` to store reusable color swatches alongside Non-Photo Blue (`#4da6ff`).
- Shift-Constrained Straight Lines & Spacebar Stage Panning: Hold `Shift` while drawing to snap a straight line at any angle, hold `Space + Drag` to pan the stage, press `1` / `2` to zoom out/in, and press `[` / `-` or `]` / `+` to shrink or grow the brush size.
- Collapsible Sidebars & Full-Canvas Mobile Mode: Click the header Hide buttons, top bar Tools / Balloons / Full Canvas toggles, floating canvas edge tabs, or press `Alt+[` / `Alt+]` / `Tab` to collapse either or both sidebars.

## Deploying to GitHub Pages

1. Upload these repository files to the root of your GitHub repository.
2. Open Settings -> Pages in your GitHub repository.
3. Under Build and deployment, set Source to Deploy from a branch, select main and / (root), and click Save.
4. Your live app will be published at https://YOUR_USERNAME.github.io/comicwerx/.

## License

MIT License — see LICENSE for details.

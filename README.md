# Comicwerx

A lightweight, zero-dependency comic book rough layout, thumbnailing, and lettering placement web application built with vanilla HTML5 Canvas, CSS, and JavaScript.

## Features

- Import Krita, Photoshop & Storyboard Pro Brushes: Click `Import Brushes` in the Brush Palette to import Krita brushes (`.kpp`, `.gbr`, `.bundle`), Adobe Photoshop brushes (`.abr` v1/v2 and v6+ raster tips), and Toon Boom Storyboard Pro brushes (`.tbr`, `.xml`) directly into your saved Brush Palette.
- Expanded Soft Brushes & Saved Brush Palette: Adjust Brush Size (`1–60 px`), Softness / Feather (`0–100%`), and Opacity (`5–100%`), and save custom brush presets (`+ Save Brush`) directly to your persistent Brush Palette.
- Custom Saved Color Palette: Pick any color and click `+ Save Color` to store reusable color swatches in your persistent Color Palette alongside Non-Photo Blue (`#4da6ff`).
- Shift-Constrained Straight Lines at Any Angle: Hold `Shift` while drawing with the Brush or Eraser to snap a straight line from your starting point to any angle.
- Default Full-Page Fit View & Spacebar Stage Panning: Opens automatically fitted to show the entire comic page from top bleed to bottom bleed on desktop, tablet, and phone screens; hold `Space + Drag` anywhere on the stage or canvas to move the page around, Hold `Space + Drag` anywhere on the stage or canvas to move the page around, press `1` / `2` to zoom out/in, and press `[` / `-` or `]` / `+` to shrink or grow the brush size.
- Collapsible Sidebars & Full-Canvas Mobile Mode: Click the header Hide buttons, top bar Tools / Balloons / Full Canvas toggles, floating canvas edge tabs, or press `Alt+[` / `Alt+]` / `Tab` to collapse either or both sidebars.
- Exact Custom Page Dimensions & Bendable Word Balloons: Configure decimal dimensions (`in`, `mm`, `px`), DPI/PPI, bleed/margin/gutter guides, copy/paste/resize drawings and balloons, and bend balloon tails along a quadratic Bezier spine.

## Deploying to GitHub Pages

1. Upload these repository files to the root of your GitHub repository.
2. Open Settings -> Pages in your GitHub repository.
3. Under Build and deployment, set Source to Deploy from a branch, select main and / (root), and click Save.
4. Your live app will be published at https://YOUR_USERNAME.github.io/comicwerx/.

## License

MIT License — see LICENSE for details.

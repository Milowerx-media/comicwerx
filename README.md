# Comicwerx

A browser app for comic book rough layouts, thumbnails, drawing and lettering. It is one HTML file with no installs: open `index.html` or visit the live site.

**Live site:** https://milowerx-media.github.io/comicwerx/

## What's new in v2.44

- **PDF Reader now reads like an eBook.** The new **Text** view (the default) re-flows the words to fit the reader, so lines always wrap and you never scroll sideways.
  - **− / +** make the text smaller or bigger, and it re-wraps as you go. **Fit** goes back to normal size.
  - Make the reader wider or narrower and the text re-wraps to match.
  - **Pages** switches back to the original PDF pages, for pictures and layouts.
- **Copy text from PDFs.** Select text in either view, then press **Copy** (or Ctrl/Cmd+C). On iPad, press and hold to select, then use Copy.
- **💬 To Balloon:** select a line of dialogue and press it. If a balloon is selected, its text is replaced. If not, a new speech balloon is made with that text.
- Scanned PDFs (pages that are only pictures) have no text to re-flow. The reader tells you so, and **Pages** still shows them.

## Also new in v2.43

- **New PDF Reader.** Open it from **Window > PDF Reader** (or **Window > Open PDF...**).
  - It shows the real PDF pages (pictures, layouts and text), not just extracted text.
  - It sits in its own column to the right of the comic page, beside the palettes. The page moves over to make room, so the reader never covers your drawing.
  - Scroll through pages, or use **◀ ▶** and type a page number to jump.
  - **− / +** zoom, and **Fit** fits the page width to the reader. Ctrl or Cmd plus the mouse wheel also zooms.
  - Drag the left edge to make the reader wider or narrower.
  - Drag the reader by its title bar to float it anywhere. Press **⇥** to dock it back beside the page.
  - Drop a PDF file onto the reader to open it.
  - The reader remembers whether it was open and where it was.
- The old reader that drew text over the drawing area has been removed.
- The page viewer loads its PDF library from the internet the first time. Offline, the reader shows any plain text it can find in the file instead.

## Also new in v2.42

- **New Sketchwerx Studio layout.** Comicwerx now uses the same workspace as Sketchwerx Studio v2.6:
  - **Slim 38 px top bar:** File, Edit, View and Window menus, Undo, Redo, Full Canvas, page size, Hide Blue and Export PNG, then the saved indicator and zoom on the right.
  - **Tools rack:** grab **⋮⋮ TOOLS** and drag it to the left, right, top or bottom edge. A dashed preview shows where it will dock, or drop it anywhere to leave it floating.
  - **Full-bleed canvas:** the page is centred in the space between the tools rack and the palettes.
  - **Right palette column:** Layers, Tool Properties and Color Editor stack down the right side and share the height. Big palettes scroll.
  - **Tab docking:** drag a palette by its header onto another to dock it as a tab (**⊕ Drop to Dock as Tab**). Click tabs to switch. Drag a tab out, or press **↗**, to undock it. Drag a palette back to the right edge to rejoin the column.
  - **Collapse and close:** **–** collapses a palette, and **×** closes it. Reopen palettes from the **Window** menu.
  - **Layers:** **▾** in the header has Duplicate, Clear Layer Art and Delete. **+ Layer** sits at the bottom.
  - **Tool Properties:** the options for the active tool (brush, size, hardness, smoothing, fills, stamps, balloons) plus the brush settings.
  - **Brush size puck** (bottom left): shows the brush size at the current zoom. Drag up or down on it to change the size.
- The palette layout and the tools rack position are remembered.
- **Tab** still hides all palettes for a clear canvas; the tools rack stays.

## Also new in v2.41

- **New brush engine: the Sketchwerx engine** (`sketchwerx-brush-engine.js`, shared with Sketchwerx). Smooth spline strokes, even spacing with no beading, a soft bell-curve edge, opacity capped per stroke so overlaps inside one stroke don't go blotchy, and a fine paper grain.
- **Sketchwerx presets** are the new default, in the **Sketchwerx** tab of the brush palette and at the top of the brush list on the bar above the page: Brush 1, Texture 1 to 14, Solid Brush 1, 2B Pencil, Velvet Mist (airbrush) and Soft Kneaded (eraser).
- Size, Hardness, Opacity, Flow, Grain and Smooth all adjust the Sketchwerx brushes.
- Strokes stay editable: lasso, cutter, edit points, undo and saving redraw them with the same engine, so they look the same after editing.
- Apple Pencil and pen pressure control size and opacity.
- The **Classic** brushes and imported Photoshop and Krita brushes still use the previous engine, since they need picture tips and dynamics.

To update the engine later, replace `sketchwerx-brush-engine.js` in this repository with a newer copy.

## Also new in v2.40

- **Panel editing is one click away.** Open **Window > Panels** (or the **Panels** shelf button, or the Panels tool on the left strip) and every panel gets resize squares on its corners and edges.
  - **Resize:** drag any white square. The selected panel's squares are blue.
  - **Move:** drag inside a panel.
  - **Add:** drag on empty page space to draw a panel.
- **+ New Panel button** in the Panels palette. It puts the new panel in the largest empty space on the page. If the page is full, it splits the largest panel in two with a proper gutter, so you can keep pressing it for more panels.
- Split, Delete and page layouts now live in the Panels palette.

## Also new in v2.39

- **Imported brushes now look like the originals.** Before, every imported brush came out as a plain round line.
  - **Photoshop (.abr):** reads each preset's real diameter, hardness, angle, roundness, spacing, scatter, size and angle jitter, and pen pressure for size and opacity. Picture-tip brushes use their actual tip image.
  - **Krita (.kpp, .bundle):** reads Krita's compressed preset data. Tip size, softness (fade), roundness, angle, opacity, flow, pressure curves, random rotation, scatter and follow-direction all carry over. Picture tips inside a .bundle or embedded in the preset are used.
  - **Tip images (.png, .gbr)** can be imported on their own, or dropped together with Krita presets so they find the tips they need.
- If a Krita preset uses a tip image that is not inside the file, the import message names it so you can add it.
- Brush palette thumbnails show each brush's tip shape, and hovering a brush lists its settings.
- Brush size now goes up to 300 px.

Not every effect can be copied: Photoshop dual brush, wet edges and pattern textures, and Krita colour-smudge and watercolour mixing, are approximated.

## Also new in v2.38

- **One simple Panels tool.** Pick Panels on the left strip, then:
  - **Move:** drag a panel.
  - **Resize:** drag any of the 8 handles on its corners and edges.
  - **Add:** drag on empty page space to draw a new panel, or press **+ Panel**.
  - **Split, Delete and preset layouts** are on the bar above the page.
- **Snapping.** Panel edges snap to other panels, the margins, the page centre and the gutter gap. Hold **Alt** to turn snapping off.
- Resizing a panel keeps your drawings where they are instead of stretching them.
- Apply Layout asks before replacing panels that have art in them.

## Also new in v2.37

- **Smooth, flowing brush strokes.** Lines now curve through every point instead of joining straight segments.
- **No more stutter.** The app catches every pen and mouse sample, and finished strokes are remembered instead of redrawn from scratch. A page full of strokes now redraws in about a millisecond instead of about a second.
- **Smooth slider** on the bar above the page (Brush and Eraser). Raise it for steadier, more flowing lines; lower it for quicker, looser sketching.
- Pen pressure and speed changes are eased so line width flows instead of jumping.

## Also new in v2.36

- **Seamless balloon tails.** Speech and shout balloons no longer draw a line across the tail. The outline opens where the tail joins, like hand-lettered comics.
- **Cleaner thought balloons.** The trailing bubbles are now full circles that sit just outside the cloud.

## Also new in v2.35

- **Comic lettering fonts for balloons.** Select a balloon and pick a font in the Balloon Inspector: Comic Sans, Comic Neue, Bangers, Luckiest Guy, Permanent Marker, Kalam, Patrick Hand, Gochi Hand, Architects Daughter, Walter Turncoat, Bubblegum Sans, Chewy, Special Elite, Creepster, Chalkboard and Impact.
- New balloons use the last font you picked.
- **All capitals** can now be switched off per balloon for mixed-case lettering.

The extra fonts are free Google Fonts and need an internet connection the first time they load.

## Also new in v2.34

- **Lasso Select only picks art on the active layer.** Choose a layer in the Layers palette first, then lasso. Lines on other layers are left alone.

## Also new in v2.33

- **Detailed colour icons** on every tool in the left strip, so each tool is easy to tell apart at a glance.
- **Hover labels:** rest the pointer on any tool to see its name and a short explanation of what it does.

## Also new in v2.32

- **Tool strip on the left.** Every tool now lives in one fixed strip that stays on screen all the time, even in Full Canvas. Tools are no longer repeated in the toolbar, sidebars or floating bar.
- **Lasso Select:** draw a loop around any art to select it, including bitmap art. Drag inside the box to move it, use the handles to resize, Delete to remove.
- **Select by Colour:** click a line to select every line of that colour on its layer. Shift+click adds more.
- **Edit Points:** click a line to show its points, then drag a point to reshape it smoothly.
- **Cutter:** draw a loop through art to cut it. The cut piece is selected so you can move or delete it.
- **Paint Bucket:** click inside a closed shape to fill it. Click a fill to recolour it. Tolerance and texture are on the bar above.
- **Gradient / Texture:** drag across a shape or fill to set a linear or radial gradient. Add halftone dots, hatching, cross-hatching or grain.
- **Rectangle and Ellipse:** hold Shift for a perfect square or circle. Tick Filled for solid shapes.
- **Balloon / Text** tool places speech, thought, shout or caption balloons where you click.
- **Tool options bar:** the bar above the page now shows only the settings for the tool you are using.

See [CHANGELOG.md](CHANGELOG.md) for earlier versions.

## Quick guide

### Palettes and workspace
- **Window menu:** open or close any palette (Brush Settings, Brush Presets, Colour, Layers, Grid, Notes, Stamps, Balloons, PDF Reader).
- **Shelf:** the Palettes buttons on the bar above the page toggle the most used palettes.
- **Workspaces** (top of the Window menu): Drawing, Page Layout, Everything, or Canvas Only.
- A sidebar hides itself when nothing in it is open. **Tab** hides or shows both sidebars.

### Tools (left strip, top to bottom)
Lasso Select, Select by Colour, Edit Points, Cutter, Panels, Brush, Eraser, Line, Rectangle, Ellipse, Paint Bucket, Gradient / Texture, Stamp, Balloon / Text. Press **Esc** to drop a selection.

### Stamps
1. Draw something small, such as a snowflake or a circle.
2. Pick the **Stamp** tool on the left strip, then press **+ New Stamp** on the bar above.
3. Draw a loop around the art and let go. Name the stamp.
4. Click or drag inside a panel to stamp it.
5. For natural-looking snow, tick **Scatter** in the Stamps palette and set Smallest low (around 15 to 30%). Then drag across the panel, or click **Fill Panel**.

Press **Esc** to cancel while drawing a loop. Double-click a stamp to rename it.

### Drawing
- Pick the Brush tool, then choose Pencil, Ink, Airbrush, Charcoal, Marker and more on the bar above.
- Hold **Shift** to draw a straight line. Hold **Space** and drag to move around the page.
- **[** and **]** change brush size. **1** and **2** zoom.

### Panels and balloons
- Open **Window > Panels** to move, resize, add, split and delete panels. Every panel shows resize squares while it is open.
- Right-click a panel, a balloon or selected art for quick actions.

### Saving
- Your work autosaves in the browser.
- **File > Save Layout (.json)** saves the whole project, including your stamps, to a file.
- **File > Export Page PNG** saves the current page as an image.

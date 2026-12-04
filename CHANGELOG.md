# Changelog

## v2.44 (2026-12-04)
- PDF Reader Text view: pdf.js text content rebuilt into paragraphs and re-flowed to the reader width
- Text size controls re-wrap; Pages view keeps the original pages
- Selectable text layer in Pages view; Copy button and normal copy shortcuts work in the reader
- To Balloon puts selected text into the selected balloon or a new speech balloon

## v2.43 (2026-12-03)
- Floating PDF Reader window using pdf.js (pdfjs-dist 4.10.38 from jsDelivr), lazy page rendering
- Docks in its own column right of the page; studio layout reserves the space and refits the page
- Drag to float, resize, zoom, fit width, page jump, drag and drop, state saved
- Removed the canvas-drawn eBook reader and its palette; text fallback when pdf.js can't load

## v2.42 (2026-12-03)
- Sketchwerx Studio v2.6 layout: 38px top bar, edge-docking tools rack, full-bleed viewport
- Right column of floating palettes with fair height sharing, drag-to-dock tabs, tear-off and undock
- Layers actions menu and footer; Tool Properties palette holds the tool options
- Floating brush size puck; layout and rack position saved

## v2.41 (2026-12-03)
- Sketchwerx brush engine (sketchwerx-brush-engine.js) is the default engine
- Live strokes painted incrementally; saved strokes replayed with renderStrokePoints, cached per stroke
- Sketchwerx presets in the brush palette and brush list; sliders map to engine settings
- Classic and imported brushes keep the previous engine

## v2.40 (2026-12-03)
- Opening the Panels palette switches to panel editing
- Resize squares on every panel; any panel can be resized directly
- + New Panel fills the largest empty space, or splits the largest panel when the page is full
- Split, Delete and layouts moved into the Panels palette

## v2.39 (2026-11-30)
- Photoshop ABR v6+ reader: preset descriptors (diameter, hardness, angle, roundness, spacing, scatter, jitter, pressure) linked to sampled tips
- Krita KPP reader: compressed preset data, auto-brush shape, pressure curves, rotation, scatter; tips from bundles, embedded resources or dropped files
- Brush engine draws picture tips with angle, roundness, follow-direction, jitter, scatter and pressure opacity
- Tip library stores each tip once; saved with projects
- Brush thumbnails show tip shapes; size up to 300 px

## v2.38 (2026-11-29)
- Panels tool: 8 resize handles, drag on empty space to draw a new panel
- Panel buttons (+ Panel, Split, Delete, layouts) on the tool options bar
- Snapping to panels, margins, centre and gutters (Alt to turn off)
- Resizing keeps bitmap art in place; Apply Layout confirms first

## v2.37 (2026-11-29)
- Brush strokes follow smooth curves through every sample
- Captures all pen and mouse samples; redraws throttled to the screen
- Finished strokes cached, so drawing no longer stutters on busy pages
- Smooth slider for Brush and Eraser
- Pressure and speed width changes eased

## v2.36 (2026-11-29)
- Balloon outline opens where the tail joins (speech and shout)
- Thought balloon bubbles drawn as full circles outside the cloud

## v2.35 (2026-11-29)
- Balloon font choice with 16 comic and lettering fonts
- All capitals can be switched off per balloon

## v2.34 (2026-11-29)
- Lasso Select only selects art on the active layer

## v2.33 (2026-11-29)
- Detailed colour icons for every tool in the left strip
- Hover labels with each tool's name and what it does

## v2.32 (2026-11-29)
- New fixed tool strip on the left with every tool in one place; duplicate tool buttons removed elsewhere
- New tools: Lasso Select (vector and bitmap), Select by Colour, Edit Points, Cutter, Paint Bucket, Gradient / Texture fill, Balloon / Text
- Rectangle and Ellipse: Shift for square or circle, optional Filled
- Tool options bar shows settings for the active tool only
- Header decluttered (Tools, Palettes, Undo and Save JSON buttons removed; they are in the menus)

## v2.31 (2026-11-29)
- Stamps palette: make a stamp by drawing a loop around any art (Stamp, then +), or load an image file
- Scatter (random array) per stamp: count, spread, smallest and largest size, random turn, random fade
- Fill Panel scatters a stamp across the selected panel
- Stamped copies can be selected, moved, resized, flipped, copied and undone
- Stamps are saved in the browser and inside project .json files
- Drag the inner edge of either sidebar to resize it; double-click to reset

## v2.30 (2026-11-29)
- Window menu to open and close each palette, with workspaces (Drawing, Page Layout, Everything, Canvas Only)
- Palette shelf on the toolbar and a close button on each palette
- Sidebars hide themselves when empty, giving the page more room
- Flip, warp and flatten added to the right-click menu for selected art
- Brush Settings sliders no longer run off the edge

## v2.29 (2026-11-29)
- Fixed: the app did not start (leftover code for a removed toolbar)
- Fixed: autosave never restored, and a new blank page could overwrite saved work
- Fixed: Delete or Backspace removed a panel while drawing; now only in Panels mode
- Moving or resizing art keeps pen pressure

## v2.28 and earlier
- Multi-page timeline, layers, vector and bitmap brushes, brush import (Storyboard Pro, Photoshop, Krita), swatches, word balloons, PDF eBook reader, page setup with bleed and margins

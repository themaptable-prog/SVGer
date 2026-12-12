# Validation — SVGer 3.0

Automated document and geometry checks: **33 passing**. JavaScript syntax checks and standalone build passed. Paper.js is bundled locally with its MIT licence. No runtime external scripts, stylesheets, fonts or images are required for the editor itself.

The document suite executes the actual application code against DOM events in jsdom. Its SVG coordinate/layout functions are stand-ins, so these tests establish state/transaction behavior, not browser paint fidelity or device usability. The Boolean tests execute the bundled Paper.js geometry engine without a browser canvas.

## Before production deployment

- Desktop Chrome/Firefox/Safari: open the single file and hosted page; confirm artwork, tools, selection boxes and inspector remain aligned after zoom/pan/sidebar resize.
- iPhone/Android portrait and landscape: show/hide/resize inspector, place points, edit handles, multi-select nodes, move objects, empty-space pan, pinch/zoom, long-press and More.
- Import a styled SVG with gradients, clipping, transforms, metadata, hidden objects, text and embedded images. Compare preview and exported SVG in another application.
- Run the exact regression: hide an object → Code → Apply source → export. Confirm it remains in source/export and remains editor-hidden after applying source.
- Select two objects; resize diagonally and by each side, rotate, shear and undo. Repeat with two interior nodes.
- Test open/closed paths, endpoint labels, split, joins in all direction combinations, continuation, multiple subpaths, close/open and reversed arcs.
- Test right-click without moving, right-drag, middle-drag, Space-drag, Escape, and interruption by a second touch.
- Test PNG transparency/background and a complex filter/font document; compare with SVG rendering.
- Save/open project; refresh for recovery; test an old SVGer JSON project with an original source tree and tracing image.
- Test import/export with CSS transforms and referenced group IDs. Advanced CSS/compositing may intentionally require source editing instead of unsafe automatic flattening.
- Test clipboard permission denial, download prompts, storage-full behavior and a large embedded image on a phone.

Limits and operations requiring explicit conversion are documented in README and in-app Help. The live GitHub Pages deployment was not modified by this build.

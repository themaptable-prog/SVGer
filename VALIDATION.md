# Validation — SVGer 3.0.2

Automated document and geometry checks: **75 passing**. JavaScript syntax checks and standalone build passed. Paper.js is bundled locally with its MIT licence. No runtime external scripts, stylesheets, fonts or images are required for the editor itself.

The document suite executes the actual application code against DOM events in jsdom. Its SVG coordinate/layout functions are stand-ins, so these tests establish state/transaction behavior, not browser paint fidelity or device usability. The Boolean tests execute the bundled Paper.js geometry engine without a browser canvas.

## v3.0.2 checks

- A compound path with four subpaths: existing parent/child transforms, relative resize, rotation and repeated Move preserve the linear matrix and original path data.
- Four separately selected paths retain their transformations after shared resize/move; undo restores the transformed state.
- Inline CSS transform previews are updated during drag and preserved on later movement.
- Matrix dictionaries are handled with a strict sequence/string constructor stand-in. Missing measurements abort movement without identity fallback or source mutation.
- Non-modal Code tab, element selection, command-to-node selection, segment highlight, canvas-to-code selection, multi-node selection, original implicit/compact syntax mapping and nested text-span navigation.
- Source scroll requests target the selected command; Follow selection can be disabled. Closing segments highlight both seam anchors; Escape clears linked highlights.

The new matrix tests exercise the actual application against DOM/SVG stand-ins. They are not proof of browser-specific CTM, CSS transform-origin or rendered layout fidelity. Physical device/browser verification remains outstanding.

## v3.0.1 checks

- One shape flyout with native circle/polygon/polyline geometry and persistent active shape.
- Dark default, View-menu Light/Dark switching and saved preferences.
- Individual child hit-testing; explicit group mode; Move selected with protected siblings/parent and selected-node movement.
- Exact line/cubic/quadratic/arc outline subdivision; multiple crossings; finite cutters; vertex/seam deduplication; no empty pieces.
- Dotted cutting path committed only on Finish/Enter; scissors undo; filled Knife pieces in a transformed parent; open-path Knife rejection without a false success message.
- Two-endpoint midpoint Weld without an extra bridge.
- All 63 W3C indexed element creation actions; 259 regular attribute names and 62 property entries; CSS editing; filter parent creation; scale-aware 24-unit shape creation; inspection of nested definitions.

The catalogue's count/creation tests do not certify normative SVG rendering support. Browser/device QA remains pending.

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

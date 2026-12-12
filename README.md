# SVGer 3.0.2

A rebuilt, browser-local SVG workspace. The ready-to-use editor is a **single offline HTML file**. Development source, geometry tests and document regression tests are included separately.



## Changes in v3.0.2

### Transform followed by Move

Movement composes with the existing transform instead of using an identity fallback when a matrix cannot be measured. Preview matrices are copied through their numeric components, avoiding constructor differences between DOM/SVG implementations. Non-finite or unavailable matrix measurements stop the operation and leave the document unchanged. CSS transforms/classes are synchronised during dragging, including explicit transform priority.

Regression cases include a single path containing four subpaths, four separately selected paths, transformed parent groups, resize/rotate followed by repeated movement, inline CSS transforms, and movement failure without source changes. Original `d` data is retained during whole-object transforms.

### Linked Code tab

The inspector's **Code** tab is now a non-modal, read-only SVG navigator beside the canvas. View → Linked SVG code and Ctrl/Cmd Shift E open it too.

- Click an opening/closing element tag to select that exact element.
- Click a command within a path's `d` value to select its segment and endpoint. The segment is highlighted on the canvas. A closepath command highlights the closing segment and its seam anchors.
- Shift-click commands (or use Multi-select) to select several nodes through the code view.
- Canvas object/node selection highlights the matching code and scrolls it into view. Follow selection can be turned off; highlighting remains active.
- The code mirrors committed changes automatically. Refresh rebuilds the view. Line wrapping and horizontal scrolling are available.
- Reveal on canvas fits the selection. Selecting off-screen content through code also recentres the canvas without changing its zoom.
- Hidden or non-rendered elements stay hidden/non-rendered when selected through code; selection does not change visibility or execute source content.
- **Edit full source** / Ctrl/Cmd E opens the existing source-draft editor. Apply is still an explicit undoable operation. Copy SVG copies canonical source, rather than the viewer's display indentation.

The linked view uses original command ranges, including implicit repeated commands, relative syntax and compact arc flags, so a compound path's subpaths map to their actual node indices.

## Changes in v3.0.1

- **Shapes flyout:** one rail button; the filled black lower-right triangle expands Rectangle, Ellipse, Circle, Line, Polyline, Polygon and Star. Long-press/right-click the shape button or use its Down/Right arrow key to open the same choices.
- **Move selected (M):** preserves the selected objects or nodes and moves them by dragging anywhere on canvas. Canvas selection defaults to individual elements. Select parent group and View → Selection target make group targeting explicit.
- **Scissors (K):** drag a straight cutting line across selected outlines, or choose Cut options → dotted cutting path, place points and press Enter / Finish cut. Intersections subdivide lines, cubic/quadratic curves and arcs; pieces become separate path objects.
- **Knife:** Cut options → Knife slices closed filled shapes along the full straight line through the drag points. Results remain in the original parent coordinate space. This filled-outline boolean operation approximates arcs and uses the browser's rendered paint values.
- **Weld / splice:** select two square open endpoints in Nodes mode, then choose Path → Weld. It moves them to their shared midpoint and joins them. Bridge retains their positions and inserts a connecting segment. An outline cut and a filled-area slice have separate modes.
- **Dark by default:** View → Theme offers Dark, Light and System. The choice persists. SVG artwork colours are preserved.
- **W3C SVG catalogue:** View → SVG elements, attributes & properties provides all names extracted from the reviewed SVG 2 indexes: 63 elements, 259 regular attribute names and 62 properties. Every element has a creation action; properties have a CSS/presentation editor with unset/initial/inherited/rendered state, keyword suggestions and reference links; attribute entries provide direct fields. Filter primitives and other nested resources are placed into suitable parents automatically. Inspect can target any element in the document, including definitions and metadata.

The catalogue covers the W3C index entries. Direct graphical editors remain partial and are labelled separately from structural/source editing and browser rendering support. This release does not claim full SVG 2 conformance or a graphical editor for every feature linked from the specification. DOM interfaces, font/layout rules and advanced animation behavior depend on browser implementation. Scripts, animation and foreign content remain isolated from the editor preview.

Project format and recovery keys remain compatible with v3.0. Back up an applied project before updating; source drafts are session-only.

## Open it

- Open `SVGer.html` in a modern desktop browser, or serve `index.html` from your existing GitHub Pages repository.
- On mobile, use the hosted page in Safari or Chrome. Some phone file-preview apps display HTML without executing it; use a browser rather than a file preview.
- No account, CDN, network-loaded JavaScript, remote font, or backend is required. Artwork stays in the browser. Images are embedded as data URLs.
- The editor opens a small sample composition on first use. File → New document creates a blank artboard. Subsequent loads recover the last locally saved SVGer 3 workspace when storage is available.

## Update the existing GitHub Pages site

1. Download and extract this archive.
2. In `themaptable-prog/SVGer`, replace the root `index.html` with the supplied root `index.html`.
3. Commit the file using GitHub's normal editing/upload workflow.
4. Wait for the existing Pages deployment to complete, then reload the site. A hard reload may be needed to bypass the old cached page.

The existing live site has **not** been changed by this delivery. Keep a copy of the old HTML and download any old project backups before replacing it. The rebuilt editor uses a separate recovery-storage key, so it does not overwrite v2 recovery data. Legacy SVGer JSON projects can be imported through File → Open.

## Workspace

| Area | Purpose |
|---|---|
| Top menus | File, Edit, Object, Path, View, Help |
| Left rail | Select, Move selected, Nodes, Pen, Freehand, Shapes flyout, Cut, Text, Eyedropper, Hand, Zoom, touch Multi-select |
| Context bar | Commands for the current object/node selection; More opens contextual actions |
| Canvas | Artwork, selection box, tangent handles, endpoints and snapping guides |
| Right inspector | Properties, actual SVG hierarchy, attributes and full source |
| Footer | Status, zoom, fit, grid and snapping |
| Mobile inspector | Collapsible bottom sheet with a draggable height grip; landscape uses a side panel |

Drag the desktop divider to resize the inspector. It also supports left/right arrow keys. Layout and drawing preferences persist when browser storage permits.

## Essential workflows

### Import and source

File → Open replaces the current document, with Undo available. It accepts SVG, SVGer 3 `.svgp` project backups, and legacy SVGer JSON projects. File → Import adds SVG or fragments to the current drawing.

Import accepts complete `<svg>` documents, element blocks such as `<path .../>`, and raw `M…` path data. Full SVG documents preserve viewport, definitions, styles, metadata, unknown elements and extension attributes. Added fragments become a real group and the view fits the import. Replacing with a fragment automatically frames its geometry.

The linked Code tab contains the full document, including editor-hidden artwork, with clickable element/command navigation. Choose **Edit full source** to type changes, then **Apply source** to update the drawing. **Validate** checks XML and path syntax. **Reload source** brings in the drawing's current text; a typed draft is retained until applied or explicitly discarded. Closing and reopening Code retains the unapplied draft within the current session. Applying source is one undo step. Stable element IDs preserve associated layer state where possible. Node metadata is cleared when path geometry changes rather than silently attaching notes to different nodes.

### Select and transform

- **Select** operates on objects; **Nodes** operates on path anchors and control handles.
- Shift-click adds/removes selection. Touch **Multi-select** provides the equivalent toggle.
- With a mouse, drag empty canvas for a marquee. With touch, empty-space drag pans by default; enable touch marquee in Document settings when needed.
- Drag selected objects or anchors to move. A shared selection box transforms the selection relative to a common origin.
- Corner handles scale proportionally; Shift permits independent scaling. Edge handles scale one axis. Alt scales around the centre.
- The round handle rotates. Shift snaps rotation to 15°. Ctrl/Cmd-drag a resize handle shears.
- Properties provides numeric X/Y/width/height, proportional resizing, rotation, centre/corner pivots, horizontal/vertical flips, movement and shear.
- Object transforms preserve the original path commands, including exact elliptical arcs. Node transforms move the selected anchors and their attached tangent handles. Some node transforms touching arcs require explicit arc-to-cubic conversion first.
- Arrow keys nudge by one document unit; Shift changes this to ten.

### Draw and edit paths

Pen: click corners, drag tangent handles, click the first point to close, Enter to finish. Freehand creates a sampled polyline. Polygon and Star create a six-sided polygon and a five-point star respectively as polygon elements; Convert to path enables node editing. They do not currently expose a procedural side-count inspector.

In Nodes mode:

- Round nodes are interior/closed-path anchors. Square **S** and **E** nodes identify start/end endpoints of open subpaths.
- Drag a node, drag a tangent handle, or select several nodes for a shared transform.
- Corner, Smooth and Symmetric tangent types are available. Smooth aligns opposing handles while preserving their lengths; Symmetric makes those lengths equal. Straight neighbouring segments can be converted to cubic curves when a tangent is created.
- Double-click a line, quadratic, cubic or arc segment to insert a point on the curve. Midpoint subdivision is also available in the context bar/menu.
- Select an interior anchor and Split to produce two open subpaths. Splitting a closed subpath opens it at the chosen anchor.
- Select two square endpoints and Join. This connects matching subpaths, reverses direction when necessary and uses the first path's style. A line bridges endpoints at different locations. Joining the two ends of one subpath closes it.
- Continue extends an endpoint of an open, single-subpath path using the Pen tool.
- Open, Close, Reverse, Convert segment, Break apart, Combine and Boolean operations are separate commands with separate meanings.

A node is a command within `d`, not an SVG element. Node coordinate fields, tangent type and editor notes are shown when one node is selected. Notes and tangent constraints are saved in SVGer projects rather than invented SVG presentation attributes.

### Groups, layers and tracing

Layers reflects actual SVG nesting and paint order. Select rows, Shift-select more, rename by double-click, hide, lock, or use the inline More button. Desktop row dragging moves a layer after another row or into a group. Raise/lower/front/back commands are available on touch as well.

**Ungroup / delete group, keep contents** moves children to the parent while preserving representable transforms and inherited paint. **Delete group and its contents** removes the entire selected group. Ungrouping is refused when group compositing, CSS classes, effects or external ID references would make flattening unsafe; adjust those in Inspect/Code or retain the group. Show and unlock a group before ungrouping it.

Image → tracing reference embeds PNG/JPG/WebP/GIF behind the artwork, at reduced opacity, locked and excluded from normal artwork export. Unlock it in Layers to move/resize it. Properties changes opacity. Multiple reference images can be layered independently. Add an ordinary image by clearing the tracing checkbox. References remain in project backups and can be included explicitly during export.

Editor visibility, lock state, names, reference flags and filtered-export inclusion are stored separately from SVG presentation. Hiding an object does not delete it from source. To hide it in the actual SVG, set its SVG `display`/`visibility` attribute or CSS in Inspect/Code.

### Appearance, resources and inspection

Properties provides fill/stroke paint strings and colour pickers, none, opacity, stroke width, dashes, caps, joins and fill rule. It accepts references such as `url(#gradient)` without replacing unknown paint with a guessed colour. Appearance edits create explicit inline presentation declarations; exact attribute and CSS cleanup is available in Inspect/Code.

Resources lists gradients, gradient stops, filters, patterns, masks, clips, symbols and styles from definitions. Select a resource to inspect its attributes. Create a two-stop linear gradient, create a clip/mask from the topmost selected shape, release clipping/masking, and create a reusable symbol from an object. Advanced resource structure is edited in Code.

Inspect displays every existing attribute and offers a broad common/element-specific catalogue of unset fields. It distinguishes explicit, unset, empty and rendered values. Data/extensions and nonstandard names are identified. ARIA accessibility fields are labelled separately. Existing attributes are never discarded just because they are absent from the catalogue. The indexed catalogue is not a complete SVG standards conformance validator: advanced SVG, animation and filter structures can always be inspected/edited in full source.

### Save and export

- **Save project** downloads `.svgp`: full SVG plus editor settings, tracing references and node metadata.
- **SVG export** supports the full document, selection plus shared definitions, or layers marked for filtered export. Editor-hidden artwork remains in full-document export.
- **PNG export** provides an output width and transparent/colour background, retaining document aspect ratio. The browser rasterises the SVG. Embed external fonts/images for portable results.
- Static export omits scripts, event handlers, animation and foreign content by default. Clear that option only for source you trust when a full source-preserving SVG is required. The canonical document and project retain those elements regardless.
- Local autosave is recovery, not a substitute for downloaded backups. Large embedded images may exceed storage quotas; the status will request a backup.

## Navigation and menus

Mouse: middle-drag or Space-drag pans; wheel zooms at the cursor. Right-drag can pan, while a stationary right-click opens contextual actions. Turn right-drag off in Document settings if preferred.

Touch: drag empty space to pan, drag an object/node to edit it, and use two fingers for pan/zoom. Long-press or visible More opens the same contextual commands. Multi-select avoids modifier-key dependence. Right-click menus support arrow-key navigation, Enter/Space and Escape; Shift F10 opens selection actions.

Use Help inside the app for shortcuts and interaction instructions.

## Compatibility and deliberate limits

This is a comprehensive workspace with explicit levels of support, not a claim to visually edit every feature in the SVG specification.

| Support level | Coverage |
|---|---|
| Direct canvas editing | Common shapes, paths, anchors and cubic/quadratic handles, basic text, images, groups, object/node transforms, split/join, alignment and object distribution |
| Inspector/commands | Common presentation and geometry, existing/custom attributes, resource fields, gradients, clips/masks, symbols, Boolean filled-outline operations |
| Full source preservation/editing | Definitions, CSS, metadata, namespaces, unknown attributes/elements, advanced text/resource/filter/animation structures |
| Isolated from preview | Scripts, event handlers, foreign content, animation, external resources; these remain in the document |
| Not implemented as direct graphical editors | Mesh gradients, animation timeline, full text layout/shaping, font-to-outline, offset/inset/stroke outlining, automatic raster tracing, procedural polygon/star options |

Boolean operations are provided by bundled Paper.js 0.12.18. They operate on filled outlines, approximate SVG arcs as cubic curves, and use the first object's rendered paint. They do not perform stroke outlining. Path combine and joining paths with differing transforms may require explicit arc conversion. Arc cubic conversion uses segments of at most 90° and is an approximation. Break apart can fill former compound-path holes. Current tangent constraints work on neighbouring cubic segments; complex closed seams and shared quadratic handles may need explicit segment conversion/source editing. Imported CSS transforms, CSS-dependent group structure and font-dependent text can require source adjustment for advanced transformations. External resource rendering is deliberately restricted. SVG export is preferable to PNG for retaining vector structure and full document semantics.

The source draft is retained during the session, but only the applied document is included in recovery and project downloads. Applying a draft replaces the document; use Undo or keep a project backup if you want alternatives.

## Development

Requires Node.js 20+ and npm for rebuilding/testing; end users do not need them.

```sh
npm ci
npm test
npm run build
npm run dev
```

Open the Local URL printed by the server. `npm run build` produces identical `SVGer.html`, root `index.html` and `dist/index.html` files. Use root `index.html` for GitHub Pages. Source consists of HTML shell, CSS, pure path geometry/cutting, generated W3C catalogue data, standards-editor and linked-code fragments, and the document/UI/command application. Paper.js is bundled at build time, including its MIT licence. No runtime CDN dependency exists.

75 automated tests pass, including creation actions for all 63 indexed elements, the new movement/cutting/welding/theme workflows, and previous document regressions. Tests cover path syntax, exact subdivision, reversal, nearest-point location, Boolean filled-area results, full-source preservation, source drafts, malformed-input rollback, hidden-layer regression, undo/redo, group choices, multi-node symmetry, relative resizing, source/export separation, static-export filtering, fragments, migration and keyboard context actions. Document tests run in jsdom with explicit geometry/layout stand-ins; they are not browser-rendering tests.

Browser visual review, PNG rasterisation, OS clipboard/download prompts and physical multitouch gestures could not be verified in this build session. Perform the checklist in `VALIDATION.md` before treating a deployed copy as production-certified.

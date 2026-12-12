# SVG 2 authoring coverage — v3.0.1

References reviewed 13 December 2026:

- https://www.w3.org/TR/SVG2/
- https://www.w3.org/TR/SVG/propidx.html
- https://www.w3.org/TR/SVG2/eltindex.html
- https://www.w3.org/TR/SVG2/attindex.html

The offline catalogue was generated from these indexes. It contains 63 element names, 259 unique regular attribute names with element applicability, and 62 property names from the property/presentation indexes. This is an index-coverage statement, not a standards-conformance certification. References to separate CSS, filter and animation specifications can entail additional requirements beyond these index entries.

| Authoring area | Usable entry points | Current limit |
|---|---|---|
| Basic shapes | Shapes flyout; native geometry fields; catalogue creation; Convert to path | Polygon/star counts are fixed presets |
| Paths | Pen, Nodes, Freehand; command fields; subdivision, scissors, Knife, bridge, Weld, split, reverse, close/open, combine and booleans | Node affine operations touching arcs can require explicit conversion; complex closed seams need manual adjustment |
| Structure | Actual Layers tree, groups, parent selection, stacking, symbol/use creation, full-element inspector target | Unsafe ungrouping is refused rather than flattening compositing incorrectly |
| Geometry and coordinate systems | Numeric coordinates, viewBox, units as SVG strings, viewport dimensions, matrix transforms and pivots | Advanced CSS transforms/layout may need structural/source adjustment |
| Paint and stroke | Properties; complete indexed CSS/presentation editor; gradient/pattern/marker creation and resource fields | No dedicated mesh/pattern visual design surface; CSS syntax acceptance depends on the browser |
| Text | Text tool, font/anchor fields, tspan/textPath creation, path-reference fields, indexed text properties | No font-to-outline, advanced shaping UI, paragraph layout editor or font embedding workflow |
| Clipping and masks | Create/release from selected shapes; resource creation and complete attribute editing | Complex nested masks/clip geometry use Nodes/Inspect/Code rather than a dedicated mask canvas |
| Filters | Create filter and every indexed primitive; nested-parent handling; all primitive attributes and child selection | Structural/filter fields, not a visual node graph; browser rendering support varies |
| Reuse | Symbols, use, defs, markers, patterns, gradients; href editing and shared definitions retained | Dependency-safe cleanup and automatic reference reassignment are not complete |
| Styling | CSS/presentation storage, !important option, remove explicit values, computed/inherited/initial distinctions; style element and full source | General stylesheet cascade rewriting is source editing |
| Metadata/accessibility | title, desc, metadata, ARIA attributes, all-element inspection, custom attribute flags | Arbitrary metadata XML structure is edited in source |
| Links and foreign content | Element creation, href/attribute fields, full source preservation | Foreign HTML is isolated from preview; no embedded HTML WYSIWYG editor |
| Animation and scripts | Element/attribute creation and source preservation, explicit isolated status | No animation timeline or script execution in preview |
| Browser/DOM/rendering rules | Browser renderer, source preservation, support labels and W3C reference links | These are not all editor controls; no full SVG 2 implementation/conformance claim |

## Practical use

Open View → SVG elements, attributes & properties. Choose an element for a prefilled creation form; choose an attribute for an exact field; choose a property for its declaration editor and available default/inheritance information. Each item links to its W3C definition. Select a resource through Resources or the Inspect target selector to edit nested structures.

Existing custom fields remain visible even when they are absent from the catalogue. Absence from an index is not proof that a field is safe to remove. Browser-rendered values are shown separately from explicit source values. Animation/scripts remain in the canonical document but are isolated from preview; static export omits them unless full-source export is explicitly selected.

## Rebuild catalogue data

The authoring schema is in `src/catalogue.js`; the generator is `scripts/build-catalogue.cjs`. To refresh it, place downloaded W3C `eltindex.html`, `attindex.html` and `propidx.html` in a temporary directory and run:

```sh
node scripts/build-catalogue.cjs /absolute/path/to/downloaded-indexes
npm test
npm run build
```

No specification fetch occurs when end users run the editor offline.

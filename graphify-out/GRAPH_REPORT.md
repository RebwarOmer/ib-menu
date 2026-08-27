# Graph Report - .  (2026-08-27)

## Corpus Check
- Large corpus: 78 files · ~1,580,437 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder.

## Summary
- 125 nodes · 161 edges · 16 communities (15 shown, 1 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.5)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10
- Community 12

## God Nodes (most connected - your core abstractions)
1. `useMenuState()` - 5 edges
2. `MenuEditor()` - 5 edges
3. `scripts` - 4 edges
4. `useMenuExport()` - 4 edges
5. `jspdf` - 3 edges
6. `CanvasElement()` - 3 edges
7. `VECTOR_SYMBOLS` - 3 edges
8. `useCanvasInteractions()` - 3 edges
9. `useElementActions()` - 3 edges
10. `usePageHistory()` - 3 edges

## Surprising Connections (you probably didn't know these)
- `useMenuExport()` --references--> `jspdf`  [EXTRACTED]
  frontend/src/components/MenuEditor/hooks/useMenuExport.js → frontend/package.json
- `MenuEditor()` --calls--> `useMenuState()`  [EXTRACTED]
  frontend/src/components/MenuEditor/index.jsx → frontend/src/components/MenuEditor/hooks/useMenuState.js
- `CanvasElement()` --references--> `VECTOR_SYMBOLS`  [EXTRACTED]
  frontend/src/components/MenuEditor/CanvasElement.jsx → frontend/src/components/MenuEditor/SocialIcons.jsx
- `MenuEditor()` --calls--> `useCanvasInteractions()`  [EXTRACTED]
  frontend/src/components/MenuEditor/index.jsx → frontend/src/components/MenuEditor/hooks/useCanvasInteractions.js
- `useMenuState()` --calls--> `useElementActions()`  [EXTRACTED]
  frontend/src/components/MenuEditor/hooks/useMenuState.js → frontend/src/components/MenuEditor/hooks/useElementActions.js

## Import Cycles
- None detected.

## Communities (16 total, 1 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.13
Nodes (15): autoprefixer, devDependencies, autoprefixer, postcss, tailwindcss, @types/react, @types/react-dom, vite (+7 more)

### Community 1 - "Community 1"
Cohesion: 0.13
Nodes (15): dependencies, html2canvas, jspdf, lucide-react, modern-screenshot, qrcode.react, react, react-dom (+7 more)

### Community 2 - "Community 2"
Cohesion: 0.21
Nodes (9): BottomSubToolSheet(), CanvasSheet(), EditTextSheet(), LayersSheet(), PagesSheet(), ColorSheet(), FontSheet(), OpacitySheet() (+1 more)

### Community 3 - "Community 3"
Cohesion: 0.24
Nodes (6): TemplatesSheet(), PREBUILT_TEMPLATES, TEMPLATE_1, TEMPLATE_2, TEMPLATE_3, TEMPLATE_4

### Community 4 - "Community 4"
Cohesion: 0.24
Nodes (3): CanvasElement(), CanvasStage(), VECTOR_SYMBOLS

### Community 5 - "Community 5"
Cohesion: 0.29
Nodes (6): DEFAULT_PAGES, SHAPES_LIST, useElementActions(), useMenuState(), usePageHistory(), AddSheet()

### Community 6 - "Community 6"
Cohesion: 0.33
Nodes (5): BottomDockNav(), EditorHeader(), useCanvasInteractions(), useMenuExport(), MenuEditor()

### Community 7 - "Community 7"
Cohesion: 0.22
Nodes (8): name, private, scripts, build, dev, preview, type, version

### Community 8 - "Community 8"
Cohesion: 0.36
Nodes (3): App(), FieldCanvas(), HeroGridCanvas()

### Community 9 - "Community 9"
Cohesion: 0.36
Nodes (4): FloatingToolbar(), LayerMenuPopover(), LineAttributesPopover(), TextFormattingPopover()

### Community 10 - "Community 10"
Cohesion: 0.50
Nodes (3): buildCommand, outputDirectory, rewrites

## Knowledge Gaps
- **25 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+20 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `Community 1` to `Community 7`?**
  _High betweenness centrality (0.409) - this node is a cross-community bridge._
- **Why does `useMenuExport()` connect `Community 6` to `Community 1`?**
  _High betweenness centrality (0.379) - this node is a cross-community bridge._
- **Why does `jspdf` connect `Community 1` to `Community 6`?**
  _High betweenness centrality (0.379) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _25 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
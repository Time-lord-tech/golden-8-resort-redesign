# Graph Report - golden-8-resort  (2026-12-04)

## Corpus Check
- 34 files · ~633,111 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 184 nodes · 202 edges · 16 communities (15 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `11ee518a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 16|Community 16]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 20 edges
2. `compilerOptions` - 18 edges
3. `supabase` - 9 edges
4. `scripts` - 5 edges
5. `CircularGallery` - 3 edges
6. `galleryItems` - 3 edges
7. `Local Lead Generation and Data Enrichment` - 3 edges
8. `Local Lead Generation and Data Enrichment` - 3 edges
9. `Local Lead Generation and Data Enrichment` - 3 edges
10. `GalleryItem` - 2 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Communities (16 total, 1 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection, moduleResolution (+13 more)

### Community 1 - "Community 1"
Cohesion: 0.06
Nodes (7): amenities, galleryItems, reviews, rooms, CircularGallery, CircularGalleryProps, GalleryItem

### Community 2 - "Community 2"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, moduleResolution, noEmit (+11 more)

### Community 3 - "Community 3"
Cohesion: 0.15
Nodes (13): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, @types/node, @types/react (+5 more)

### Community 4 - "Community 4"
Cohesion: 0.11
Nodes (7): OrdersTableProps, BookingSection(), Room, RoomSelection, Room, WalkInBookingModalProps, supabase

### Community 5 - "Community 5"
Cohesion: 0.17
Nodes (12): dependencies, framer-motion, gsap, @gsap/react, lenis, lucide-react, react, react-dom (+4 more)

### Community 6 - "Community 6"
Cohesion: 0.15
Nodes (8): amenities, Amenity, GalleryItem, galleryItems, Review, reviews, Room, rooms

### Community 7 - "Community 7"
Cohesion: 0.33
Nodes (5): buildCommand, framework, headers, outputDirectory, rewrites

### Community 8 - "Community 8"
Cohesion: 0.50
Nodes (3): Local Lead Generation and Data Enrichment, Required Setup, Workflow Steps

### Community 9 - "Community 9"
Cohesion: 0.50
Nodes (3): Local Lead Generation and Data Enrichment, Required Setup, Workflow Steps

### Community 10 - "Community 10"
Cohesion: 0.50
Nodes (3): Local Lead Generation and Data Enrichment, Required Setup, Workflow Steps

### Community 16 - "Community 16"
Cohesion: 0.20
Nodes (9): name, private, scripts, build, dev, lint, preview, type (+1 more)

## Knowledge Gaps
- **95 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+90 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `Community 3` to `Community 16`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Why does `dependencies` connect `Community 5` to `Community 16`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _95 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.05832147937411095 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `Community 4` be split into smaller, more focused modules?**
  _Cohesion score 0.10846560846560846 - nodes in this community are weakly interconnected._
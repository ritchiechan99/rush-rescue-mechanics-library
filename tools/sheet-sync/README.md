# Sheet sync helpers

Snapshot of the "Rush Rescue Mission Content" sheet as read on 10 Dec 2026, and the renderer used to build the level pages from it.

- `camp.py`: Campaign Missions tab, columns M0 to M2 (confirmed missions).
- `traps.py`: Mission Specific Traps tab, Missions 0 to 2.
- `assets.py`: Assets Catalogue, Characters Catalogue, trap types and NPC types from Info Catalogues.
- `render.py`: turns those into the library's table markup (`sheet_html(i)`, `traps_html(m)`). Run from the repo root.

The original build scripts (build3.py, mission.py) were not carried over, so index.html is now patched directly.

# Rush Rescue Mechanics Library

Lo-fi, rules and level design catalog for Rush Rescue, with live Figma embeds.

- `index.html` is the whole site. `map.jpg` is the campaign map used by the lo-fi.
- Served with GitHub Pages from the `main` branch.
- The Figma boards only load for people signed in to Figma with access to the file.
- `tools/sheet-sync/` holds the latest snapshot of the Mission Content sheet and the renderer for the level pages. A daily scheduled task compares the sheet with it and pushes an update to `main` when the sheet changes.
- `tutorial.html` is the playable lo-fi of the tutorial mission (M0), shown in the Play tab of the Tutorial level page and playable full screen on a phone.
- `m1.html` is the playable lo-fi of Level 1 (M1, Diagnostic Scan), shown in the Play tab of the Level 1 page. `ld-m1-map.jpg` is its board from Figma.
- `m2.html` is the playable lo-fi of Level 2 (M2, Reroute Path), shown in the Play tab of the Level 2 page. `ld-m2-map.jpg` is its board from Figma.
- `tools/mapviewer/` builds the clickable level boards on each level page's Map tab: `gen.py` plus one config per level (`m1.py`, `m2.py`). Outlines are placed by eye on the board image.

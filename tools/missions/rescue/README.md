# Rush Rescue mission prototypes

Copy the contents of the ZIP into the Mechanics Library root, preserving paths. It contains the four JPGs referenced by the Map tabs and four standalone Play pages. It leaves index.html untouched.

| Level panel | Map asset | Play iframe and full-screen link |
|---|---|---|
| m1f | ld-m1f-map.jpg | m1f.html |
| m4 | ld-m4a-map.jpg | m4a.html |
| m4b | ld-m4b-map.jpg | m4b.html |
| m5 | ld-m5-map.jpg | m5.html |

For each panel use the existing Tutorial iframe layout and point both the iframe and its full-screen link at the matching Play page. Note that M4A uses the panel key m4. On panel changes an optional parent message with the object {rrTab: "play"} resumes an iframe and {rrTab: "map"} or {rrTab: "sheet"} pauses it.

## Rebuild and test

From the library root run `python tools/missions/rescue/build.py` to build all four games. Each mission also has an individual build.py in its own source folder. These scripts read tutorial.html, the droid renderer in tools/missions/m2-src/droid.js and head portraits from the library. The resulting game pages embed their assets. The optional last argument is the path to a read-only library checkout.

Run `node tools/missions/rescue/test.cjs` from the root for the simulated playthroughs. The harness reads the compiled games and instruments them only in memory. It supplies a minimal document, canvas and input environment. Set CANVAS_MODULE to the location of @napi-rs/canvas to exercise real 2D drawing. This test does not cover browser CSS, touch ergonomics or GitHub Pages deployment.

## Scope

Positions follow the four concept boards. Travel speeds, hazard damage, timing, traits and specific survivor conditions are prototype choices. M1 uses a placeholder burn-care interaction. M4B includes three provisional victims because the sheet records zero. Its light malfunction starts at 180 seconds of a 240-second prototype round. The timer pauses for menus and treatment. The games use the Tutorial's rhythm CPR. They are game design sketches, not first-aid instructions.

> **Superseded.** DAULAT.md is the authoritative design. Modern city stages, factories and metropolitan goals below no longer apply. Kept as technical history.

# Prosperia

Claude, use this as the implementation brief for azlanyusuff3/DesaKu. Pull latest main and inspect the working tree first. Implement the game, test it and commit in small playable steps. Use Prosperia everywhere players see a game name. Teluk Bayu is the starting settlement. Makmur was a working title in four concept images. Use natural Malaysian Malay for UI and RM for money.

## Product decision

Replace DesaKu as the primary game at the existing site URL. Build a relaxed, endless, mobile-first isometric production and trading game. The reward is watching a fishing village become a modern port city on the same land. Let players keep historic streets beside towers. Avoid politics, elections, upkeep chores while away, energy gates and real-time waiting. Peaceful is the default. Design original rules, UI and artwork.

## Start with the repository

- The current index.html redirects to kebun/. The archived city builder in bina.html, game.js and style.css is the closest foundation. Run both before deciding what to port. Inspect B, freshState, nearRoad, happyAt, simulate, growth, toGrid, sprite, render, stepAnim, canBuild, place, clampCam, saveSoon and visibility handling. Retain useful touch controls, projection, placement feedback, housing, sound, draw-on-change and low-power code. The 12×12 grid and 64×32 world tiles are starting assumptions. Keep 2:1 projection, parameterise map size and support multi-tile footprints, occlusion and picking.
- Inspect sprites/list.json, sprites/PROMPTS.md and actual WebPs. Try tanah, air, jalan_x/y/simpang, pokok, rumah_0/1/2, sawah, pasar, warung, kedai, klinik, sekolah, kilang, flat and taman first. Existing builder art expects a bottom diamond 512×256 on a 512 px wide image. Verify actual dimensions and baked ground before mixing assets.
- Inspect kebun/data.js, lukis.js, ikon.js, kebun.js, art/ and art-asal/. Reuse compatible crops, fish, recipes, walkers, animals and trade icons. Inspect the real cutting tools and runtime manifests. Convert suitable farming actions into automatic jobs. Keep one simulation clock and one camera.
- If accessible, inspect azlanyusuff3/TerokaKu Gempur rendering, atlas tools and camera math, plus gempur-upgrade seni/sheets/pekan.png and rimba.png. Match its crisp painted detail and warm tropical palette. Test alignment before importing. Keep the game self-contained in DesaKu. Do not edit TerokaKu or depend on private remote images.
- Work in prosperia/ until the first playable slice passes. Then switch root to launch Prosperia, update titles, icon/manifest, start URL, scope, README and sw.js. Keep old source and direct legacy paths recoverable, off the main menu. Preserve desaku_v1 and desaku_kebun_v1 untouched. Use versioned prosperia_v1, validate loads, back up before migrations. Confirm that an existing installed PWA upgrades without returning to Kebun. Scope cache cleanup to this app.

## First playable release

1. Start immediately on a seeded coastal map with a small trading vessel, four wooden homes, market, starter pier and 20 residents. Start with RM10,000, 50 wood, 30 stone and 20 food. Keep enough free buildable land and reachable inputs to avoid a deadlock. Sea lower left, tiny rocky islet with two palms, winding river from upper centre to sea, wooden bridge and a fertile right bank. Keep these landmarks and player layout through every upgrade.
2. Teach through three short objectives. Place a paddy field across the river, connect a rice mill to the market, then sell surplus rice at the pier. Show a placement ghost, total cost, footprint and specific failure reason. Allow continuous road dragging, cancel, inspect, move and confirmed demolition. Show grid only when needed. Reserve waterfront for valid docks. Roads and bridges must connect to the actual network.
3. Implement fish → market, paddy → rice mill → rice, logging → sawmill → planks and stone quarry → stone. Give each building finite buffers, workers, cycle time, input/output quantities and a clear status. Use data tables. Route goods over connected roads with automatic carriers and storage reservations. Never duplicate cargo or count stock in transit twice. A severed route must visibly stop delivery and recover when repaired. Distinguish cosmetic traffic from real cargo. Show sacks, carts, boats and workers doing useful work.
4. Feed households through markets. Population and income rise with jobs, supply and services. Tapping an unmet need shows the actual bottleneck and a shortcut to fix it. Offer one-tap upgrades when requirements are sustained. Never silently bulldoze heritage homes. Provide a safe recovery order for essential supplies.
5. Implement one AI trading partner, an incoming ship, buy/sell orders, minimum reserve and repeat route. Show stock, unit price, next shipment and realised profit. First route should work without micromanagement. Deliver a working first sale and visible housing change before scaling up.
6. Compact charcoal and warm gold HUD. Upper left Prosperia and Teluk Bayu. Upper right RM, population, wood, rice and speed. Bottom illustrated commands Bina, Hasil, Dagang, Kapal, Peta. Context panels slide away. Tapping a building shows workers, stock, progress, road status and actions. Avoid permanent dashboards. Support pause, 1×, 2× and 5×, autosave, explicit new game confirmation and low-power mode. Freeze while hidden or closed.
7. Target iPhone Safari landscape first, support portrait and desktop. Respect safe areas, 44 px touch targets, one-finger pan, two-finger pinch about the midpoint, tap to select. Cancel placement after drag or pinch. No browser zoom, camera jumps or blocked controls. Cull offscreen sprites, cache terrain, cap pixel ratio and render ambient motion at a lower rate. Separate fixed simulation updates from painting.

## Growth after the first slice

Use the four concept views as art direction. Never paste a screenshot under controls. Each building, road, boat and tree must be independently placeable or rendered. Population figures illustrate scale, not hard thresholds. Aggregate households and cap visible agents.

| Stage | Visible changes | Unlocks |
| --- | --- | --- |
| Fishing village, 20 | Sampans, timber homes, dirt tracks, sawah, jetty | Fish, rice, wood and public market |
| Market town, 480 | Tile roofs, pastel shophouses, silos, stone bridge, trucks | Clothing, clinic, electricity, automated exports |
| Industrial port, 12,600 | Warehouses, container cranes, factories, flats, paved roads | Steel, rubber, electronics, vehicles, regional shipping |
| Modern metropolis, 245,800 | Glass towers, MRT, waterfront parks, marina, malls | Tourism, advanced research, clean energy, major projects |

Progress through villagers, workers, professionals, wealthy households and metropolitan residents. Unlock needs gradually. Add food processing, cotton → cloth → clothes, oil → fuel and steel + tyres + electronics → cars. Make each chain visible in town. Add specialist settlements, biome-specific resources, AI towns with distinct demand, fluctuating prices, contracts, automatic trade routes by land and sea, later air and rail. Add creative mode and optional challenges later. Keep piracy and military conflict opt-in and separate from the peaceful economy. No forced ending.

## Artwork approval before generation

Azlan assigns implementation, technical art approval, cutting, packing, integration and in-game QA to Claude. ChatGPT draws only what Claude approves. No new image has been authorised by this brief. Old DesaKu prompts and concept mockups do not count as approval.

1. Claude, first inventory reusable artwork, run a projection test with existing sprites and identify the smallest missing piece. Continue coding with existing assets while waiting. If no new art is needed, say so.
2. Create prosperia/art/REQUESTS.md and matching empty guides in prosperia/art/guides/. For each request specify status, ID, source path, exact PNG size, rows/columns and order, crop bounds, padding, ground anchor in pixels, world footprint, scale relative to a home, directions, frames, lighting, transparency or key colour, shadow and terrain rules, and runtime sprite ID. Include a reference screenshot at game zoom and how to test the asset. Check the guide against the actual renderer and packer.
3. Only Claude may mark a request APPROVED_FOR_CHATGPT after technical verification. Commit the guide and approval, then send Azlan the branch, commit, exact file and a ready-to-copy ChatGPT prompt. Start with ONE pilot asset. Do not approve a bulk batch before the pilot works in-game. A fishing pier is a candidate only if missing.
4. ChatGPT must pull the latest approved request and inspect the actual guide and references before drawing. If absent, ambiguous or changed, stop and ask Claude for clarification through Azlan. Commit only the approved source artwork. Claude imports it, verifies keying, seams, pivot, depth, zoom and mobile performance, and records INTEGRATED or REVISION_NEEDED before authorising more. Never overwrite existing approved originals.

## Release checks and handoff

Test a fresh start, rejected placement with no charge, road disconnection/recovery, food delivery, one profitable shipment, first upgrade, pause/speed parity, save/reload during delivery, background/resume, old saves, offline reload and touch gestures. Check for missing assets, visual overlap, console errors and duplicate transactions. Report actual devices tested and any limitations. Verify the existing deployment path before giving a live link.

In your first handoff report what was reused, what works, what remains, the commit and the pilot approval or reason it is pending. Do not wait for new artwork to start coding.

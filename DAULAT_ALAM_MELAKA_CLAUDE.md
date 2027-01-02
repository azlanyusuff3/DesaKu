# DAULAT — Alam Melaka | Claude Code implementation brief

Azlan has approved this direction. Work on azlanyusuff3/DesaKu, branch main. Pull safely, inspect the current build and preserve unrelated work. Start implementing the first playable pass now. Do not restart the campaign project. This brief supersedes earlier instructions to keep the separate playable Prosperia/Warisan mode. Preserve DAULAT's own Warisan Melaka systems.

Read DAULAT.md, DAULAT_KEHIDUPAN_CLAUDE.md, PENDING.md, prosperia/README.md, prosperia/art/DAULAT.md, WATAK.md and the current REQUESTS.md under prosperia/art. At the 2.7.0 baseline D14 and D15 are integrated and D16 (DLT-067 through DLT-073) is approved. Check live status first. Keep completed work. Do not replace approved guides or renumber requests.

## Scope and ownership

The player likes the existing history and gameplay. Change how Melaka looks, sounds and communicates. Freeze the simulation rules, economy, road connectivity, building costs, footprints, collision, progression, missions, combat, diplomacy, chronology, starting resources, victory conditions and player choices. No new gates, penalties, mandatory tutorials or currency. Preserve saves, import/export, PWA updates and offline play. Keep the existing isometric camera and painted art direction. No procedural characters or vector substitutes for game art.

Claude owns implementation, guides, QA, packing, cache versions and integration. ChatGPT paints approved source sheets separately. Make the first build work with integrated assets and styled HTML/CSS even while new art is pending. Never put a modern or grey placeholder on screen.

## First playable pass — ship these changes together

### 1. Make DAULAT the only game

- Trace the root redirect, manifest, service worker, prosperia/index.html, utama.js, sim.js, data.js and data_daulat.js. Identify shared dependencies before removing anything. The directory named prosperia currently hosts DAULAT. Keep working URLs, imports and install identity intact.
- Remove the legacy Prosperia launch, mode switch, old campaign menus and automatic legacy fallback. Retire obsolete exclusive runtime branches and assets only after proving they are unreferenced by DAULAT, its tools and the offline build. Retain useful art, simulation helpers and shared infrastructure. No mass directory deletion or blind text replacement.
- Distinguish SLOT.warisan, daulat_warisan_v1 and the old prosperia_v1 keys from DAULAT's Warisan Melaka, historic buildings, inheritance and campaign endings. Keep the latter. Leave all existing player storage and backups intact. If daulat_aktif points to the retired mode, load the valid DAULAT slot or its normal recovery flow. If only a legacy save exists, offer a safe DAULAT start without overwriting it. No silent reset of corrupt saves. Test stale service workers and old home-screen links.

### 2. Make the opening feel like a settlement at the river mouth circa 1400

Acceptance shot: hide the HUD. From the starting camera the player should recognise a small inhabited Malay trading settlement. Show the river or shoreline, a modest landing, timber homes raised on posts, uneven clearings and a winding worn route connecting them. Keep buildable space and the first task obvious. A prosperous international port should feel earned later.

- Inspect baruDaulat(), rekaDaulat, reka(), susun(), buatTompok(), road rendering in lukis.js, alat/jalan.py, peta.js and kehidupan.js. Keep the logical starting settlement, population, stocks, road graph and seed. Change the initial framing, painted offsets, vegetation, frontage and visible path treatment. Do not move existing saves or introduce an unconnected starting door.
- Break the ruler-straight subdivision look. Within safe margins vary facade setbacks, stair landings, post heights, roof ridges, thatch age and yard wear. Prefer integrated dr_0 to dr_5 and compatible modest homes early. Use deterministic visual variation stable across reloads. Preserve explicit player design choices and stable variant IDs. Never randomly mirror entrances away from their road or alter tap targets.
- Cluster household detail according to nearby work. Net racks, traps and drying fish by fishing homes. Mortars, baskets, split wood and hens near farming families. Laundry, jars, herbs, woven mats and a shaded bench in shared yards. Leave some yards open. Use D14 activities, existing weather/time rules and safe spots. Keep doors, construction previews, carts and children clear. No identical decorative kit beside every house.
- Audit all character selection paths including ordinary walkers, interaction portraits, recolours, rain and fallback roles. Use D14/D15 painted identities first. Check the old abu, aina, lelaki, perempuan, senah, petani and datuk variants individually. Retire modern T-shirt, work boot, modern uniform and schoolbag silhouettes from DAULAT. Do not undo the 2.7.0 walker changes. Keep role and identity stable. Use plausible wrapped headcloths, hair buns, loose short jackets, woven cloth, sarongs, simple footwear and occupational differences. Maintain modest coverage, dignity, varied faces and builds. Avoid making every woman or man wear the same modern formal outfit.
- Check early homes for modern-looking sheet roofs, bright imported decorative stairs, repetitive ornamental masonry or later heritage-house styling. Reserve appropriate richer materials for later wealthy areas. Timber, bamboo, nipah and rumbia should dominate the first view.

### 3. Replace the modern road appearance

Keep the invisible grid and all pathfinding, costs, connectivity masks, bridges and movement speeds. Replace the blanket paving rule around markets and jetties with a visual hierarchy. The existing radius of ten tiles can turn an entire neighbourhood into uniform block paving.

- Rural paths are narrow, broken at the edges and grass-flecked. Busy paths are broader compact earth. Suggest paired cart ruts, grain, scattered leaves, occasional small stones and damp patches after rain. Use timber walkways in wet places and restrained stone or boards at selected important thresholds. No asphalt, concrete kerbs, modern brick grids or universal paving.
- Use shared edge samples for adjacent tiles and stable seeded bends. Keep joins seamless through all 16 masks, corners, slopes, crossings, bridge ends and demolitions. Keep feet and wheels visibly on the route. Cache static variation. Preserve a clean readable grid when building and remove it in ordinary play.
- Allow tighter rows of stalls, sheds and warehouses along a commercial street or bridge approach. Residential lanes and riverside villages should feel less regular. Do not scatter everything equally.

### 4. Replace the WhatsApp-like group with Warkah Melaka

Choose a single communication system that grows with the town. Start with spoken news and a simple record kept by a village scribe. Later use formal letters, harbour accounts and royal dispatches as those institutions become available. Retain access to every existing message and action from day one.

| Context | Presentation | Example of in-game Malay |
| --- | --- | --- |
| Neighbourhood | Khabar Kampung, one brief line near the relevant resident or house, fades quietly | “Ikan sudah sampai di pangkalan.” |
| Requests | Aduan Rakyat, folded petitions grouped by actual cause | “Bekalan beras di hujung kampung makin susut.” |
| Trade | Catatan Syahbandar, concise entries tied to real ships and cargo | “Sebuah jong menunggu giliran memunggah barang.” |
| Court and diplomacy | Warkah Istana, individual letters with sender, place and existing decision controls | “Utusan menanti di balai.” |
| Danger | Utusan Segera, compact high-contrast alert with immediate location/action | “Api merebak dekat pasar!” |
| History | Catatan Negeri, chronological ledger grouped by game date, topic and place | “Pasar Muara dibuka.” |

Examples describe tone only. Display an event only when supported by actual game state. Use clear Malay, light period vocabulary and appropriate forms of address. No invented royal proclamations or constant archaic flourishes.

- Audit bSembang, gelem, arkib, sembang.js, sembang_daulat.js, utama.js, gaya.css and settings. Replace the conversation screen and its navigation completely. Remove group header, stacked avatars, online status, messenger bubbles, red app badges, typing indicators, emoji reactions, chat timestamps and notification pings wherever present.
- A single folded-letter or tied-record button opens Warkah Melaka as a bottom sheet. Show urgent unresolved items first, then a short digest. Use an unobtrusive wax tab or ink mark for unread letters. Tapping an entry opens its detail, takes the player to the location or invokes the same existing decision. Keep mood causes, notices, frequency/mute controls, deduplication and archive history. Convert legacy messages at display time. Do not purge data.
- Allow only one ambient line at once, with a cooldown and no input capture. Keep it clear of the selected tile and build tools. Route overflow to the ledger. Critical alerts remain visible and actionable even with ambient chatter muted. Preserve accessibility announcements. No recurring modal for routine news.

### 5. Redesign the whole UI as a Melaka interface

Make the HUD, menus and world feel painted by the same hand. Remove generic phone-app styling without sacrificing speed or clarity. Keep functional controls where players expect them.

- Opening screen: quiet river dawn, timber jetty and village. Keep Continue, New Game, Settings, version and update access. Avoid a late imperial palace dominating a new settlement.
- Top: a slim dark timber strip, warm ivory figures, simple painted resource icons, small brass edges. Show current campaign stage and existing date/time information. Keep essentials visible, with secondary figures available by tap.
- Bottom: compact carved timber tool rail with painted icons and short Malay labels. Preserve build, inspect, trade, map, time and menu actions. Avoid permanent large panels over the settlement.
- Building sheets: ledgers with ink headings, restrained woven dividers and clearly visible requirements, costs, status and actions. Trade uses a merchant account book. Diplomacy uses folded letters. Sea navigation uses existing painted charts. Court decisions use a restrained royal seal treatment. Apply the same language to onboarding, save transfer, handbook, history, settings, alerts and endings.
- Early materials are plain wood, fibre ties, woven bamboo and ink. Add restrained carved details, brass and deep red as Melaka prospers. Reserve royal gold for royal contexts. No fantasy parchment scroll overload, European heraldry, modern gradients, excessive gold or tiny ornamental type. Keep text live and readable in Rumi. No fake Jawi. Do not bake UI text into images.
- Support iPhone safe areas, portrait and landscape, small screens and larger text. Prefer 44 CSS px touch targets. Keep sufficient contrast and text alternatives. No accidental browser zoom, horizontal clipping, blocked map gestures or buttons hidden under the home indicator. Retain clear focus and pressed states. Keep mute and Battery Saver.

## Continuing roadmap

Advance the first visible improvements from D20–D22 immediately alongside D16 using current assets. These labels organise future painting work. They do not block coding or force renumbering of approved requests.

| Phase | Deliverable |
| --- | --- |
| D16 | Keep current jetty brief. Link loading, clerk, stacks, boats and painted ox carts to real movements. Show actual tin, pepper and cloth instead of stone, rice and planks. |
| D17 | Craft, farming, weaving, fishing, shipbuilding and work routines at operating buildings. |
| D18 | Animals, birds, spontaneous meetings and small local events. |
| D19 | Day, weather, prosperity, scarcity and emergency responses, including shelter and lamps. |
| D20 | Finish replacement of residual modern walkers, portraits and inappropriate clothing. Continue the 80+ unique identity plan. |
| D21 | Painted irregular paths, seamless road transitions, timber walks and bridges. |
| D22 | Varied homes, underfloor storage, cooking shelters, work yards and period frontage. |
| D23 | Coconut palms of varied age and lean, areca, nipah, mangroves, bamboo, bananas, pandan, ferns, stumps, fallen leaves and wet margins. |
| D24 | Riverside homes, small landings, tied sampans, washing platforms, ferries and river traffic. |
| D25 | Upeh-inspired trading street, shaded roadside stalls, a market bridge appearance on suitable existing crossings, compact merchant quarters. Keep the channel usable. |
| D26 | Era-aware visual progression across the existing story, with regional and trade variation. |

Create a separate UI art queue using the next free IDs after checking current requests. Prioritise a small coordinated kit of resizable timber rails and corners, woven trim, ledger surfaces, folded letters, seals and action icons with safe text insets, pressed states and 9-slice guides. Reuse approved icons where possible. Keep art modular. No screenshot-sized painted UI replacing working controls.

## Historical guardrails

Use the historical record as a visual reference. Distinguish attested details from artistic interpretation. Do not present a reconstruction of one street as a measured map of 1400.

- [Ma Huan, Melaka, early fifteenth century, Mills translation](https://civilizationsincontact.org/1_cities/melaka/mahuanmelaka2.html) describes wrapped headcloths, hair arrangements, clothing and raised dwellings. Use variety appropriate to role and origin.
- [Study of historical Melaka, UKM](https://www.ukm.my/jkukm/wp-content/uploads/2023/si6-1/41.pdf) discusses trading streets, the bridge and the connection between the river, hill and commercial centre.
- [Historical urban study of Malacca](https://www.icm.gov.mo/rc/viewer/20013/946) distinguishes timber housing among plots, merchant districts and fishing settlements. Much evidence is from around 1500 or later. Do not backdate all details to the first settlement.
- [PROSEA, Capsicum](https://prosea.prota4u.org/view.aspx?id=2157) places its arrival in Asia in the sixteenth century. Replace the early D15 chilli bowl visually with period-appropriate pepper, ginger, turmeric or cloves. Keep modern crop imagery out of early markets. No inventory or price change.

Opening around 1400: small riverside community. Growing town: a busier crossing and regional traders. Mature sultanate: crowded quay, wealthy households and diverse merchant quarters. Later centuries: reveal appropriate outside influences only through the player's actual progress and existing history. Never impose conquest, rewrite 1405/1456/1511/1641, skip existing content or change an alternate outcome for the sake of a visual.

## Verification and handoff

1. Capture before/after views from matching cameras for a new game, developed port and existing save. Include a HUD-hidden view, Warkah Melaka, build panel and a critical alert. Check morning, rain and night. Confirm that players can reach every prior action without a messenger interface.
2. Run existing relevant tests from prosperia/README.md. Adapt tests for intentional legacy-mode retirement while retaining shared engine and save coverage. Compare seeded DAULAT outcomes with and without new visuals. Check old slots, broken saves, backup recovery, offline reload, update from 2.7.0, menu links and export/import. Verify no legacy entry point remains and no player data is deleted.
3. Test narrow iPhone layouts, landscape rotation, zoom, tap/drag, long Malay strings and a dense port. Profile frame times and memory. Label emulation accurately. Leave real Safari sign-off pending unless tested on a physical iPhone.
4. Commit and push small tested changes to main. Report hashes, visible changes, preserved gameplay, remaining limitations, screenshots where supported and the next art handoff. Update the project tracker honestly. Do not mark future batches complete.
5. Return a ready-to-paste English prompt for ChatGPT. If D16 remains outstanding, return its approved prompt first. Then prepare the UI art requests with PNG and JSON guides, exact cell and inset specifications, references, file names, alpha/key rules, QA and APPROVED_FOR_CHATGPT status. ChatGPT will paint only when Azlan sends the approved prompt. Claude handles subsequent integration.

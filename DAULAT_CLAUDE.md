# Claude Code | DAULAT - Empayar Melaka

Work in azlanyusuff3/DesaKu on main. Pull latest safely, inspect git status and preserve unrelated changes. Read DAULAT.md, prosperia/README.md, prosperia/art/DAULAT.md and prosperia/art/REQUESTS.md. Use PROSPERIA.md for legacy mechanics only. Implement and test Phase 1 now in small playable commits. Push to main. Keep later phases in the roadmap.

## 1. Protect the playable game

- Run baseline tests. Inspect the root entry, manifest, service worker, current save/import logic, peta.js, data.js, sim.js, sembang.js, lukis.js, utama.js, gaya.css, index.html and alat/ before editing.
- Evolve prosperia/ in place. Keep the public route and installed app identity. Preserve kebun/, bina.html and their saves. New games use daulat_v1 with a separate backup and schema version. Never overwrite prosperia_v1, prosperia_v1_sandaran or prosperia_tetapan. Provide an explicit legacy continuation or validated copy import. Validate terrain, inventories, buildings, routes and households before writing. If incompatible, retain accessible legacy play and offer a separate fresh start. Test reload and corrupt-save recovery.
- Update player-facing titles, menu, manifest labels, onboarding, version and cache refresh. Keep version/update controls. Link DAULAT.md from the README and mark conflicting legacy instructions superseded.

## 2. Build one complete first session

- Start a new settlement around 1400. Preserve the existing river, fertile-bank and bridge mechanics where suitable. Keep a clear shipping channel, two usable banks, hill district, coconut groves, road access and room for expansion. Rebuild terrain via alat/tanah.py when map data changes. Verify pathfinding, placement and depth order on both banks.
- Guide the player through fishing, housing, a connected market, field, rice processing, bridge traffic and their first profitable ship visit. Give enough initial resources to avoid a construction deadlock. Reuse existing production and cargo rules. Show why a building stalls and let a tap locate the missing link.
- Implement Perkampungan → Pekan with visible, tunable conditions tied to occupied homes, food security and successful trade. At Pekan let the player reserve the royal hill and build an early timber audience hall to receive the first envoy. Offer a small rice sale or retain reserves. Display immediate effects in inventory, treasury and a recorded Warkah. Persist the choice once. Leave full court politics for Phase 4.
- Keep smooth carts, residents, varied roofs, local speech and existing archive behaviour. Rename the archive Warkah Rakyat. Trigger one actionable food alert and one ship arrival from live state. Deduplicate repeated notices. Prevent industrial and metropolitan progression in new campaigns.
- Compact Malay UI. Top strip shows treasury, residents, food, stability and year with details on tap. Bottom navigation Bina, Dagang, Istana, Tentera, Dunia. Show meaningful current information or an explicit future milestone for unavailable functions. Use bottom sheets, safe-area insets and comfortable touch targets. Avoid overlays blocking pinch, drag or the update button.

## 3. Coordinate with ChatGPT

Reuse integrated village art while building. Inspect alat/pek.py and actual footprints. Prepare DLT-001 to DLT-004 as described in prosperia/art/DAULAT.md. Generate blank PNG guides under prosperia/art/guides/ with exact cell bounds, footprints, anchor coordinates, entrances and shoreline orientation. Resolve any mismatch in the request before painting. Append detailed DLT rows in REQUESTS.md and mark ready sheets APPROVED_FOR_CHATGPT. Preserve PRS history. Commit guides and requests. Use existing art as fallbacks so absent DLT sources never break startup. Do not draw final sprites. When sources arrive, check alignment, keying and seams before packing via alat/pek.py and marking integrated. Avoid hand editing generated atlases.

## 4. Verify and hand off

Run from repo root:

    node prosperia/uji/sim.test.js
    node prosperia/uji/sembang.test.js
    python3 prosperia/uji/main.py /tmp/daulat

Add regression coverage for new and legacy saves, bridge delivery, first trade, era eligibility, single envoy payout and notification deduplication. Smoke test portrait 375×667 and 390×844, landscape and desktop. Check refresh, offline reopen, cache update, no missing art, scroll, safe areas, smooth cart motion and camera gestures. Distinguish browser emulation from physical iPhone tests. Follow current README version instructions. Report commits, playable URL, actual test results, screenshot locations, any remaining gaps and a ready-to-paste ChatGPT prompt listing approved art IDs. Update milestone status with each delivery. Keep Phase 1 playable without waiting for the artist.

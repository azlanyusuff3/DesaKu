# DAULAT | Kehidupan Melaka — Claude Code brief

Work in azlanyusuff3/DesaKu on main. Pull safely and preserve unrelated changes. Read DAULAT.md, PENDING.md, prosperia/README.md, prosperia/art/DAULAT.md and the latest prosperia/art/REQUESTS.md. This is the next visual gameplay assignment after 2.4.0. Do not restart the original campaign build from DAULAT_CLAUDE.md.

## What Azlan wants to see

Leave the camera on a Melaka neighbourhood for five minutes without tapping. A child runs back for a lost top. A neighbour pauses on the steps to talk. A porter leaves the jetty carrying goods and returns empty. A vendor serves a customer, straightens a basket, then serves someone else. The player can tell where people live, what they do and when a ship has arrived just by watching. Deliver this inside DAULAT with its existing camera, roads, economy and painted buildings. Keep Bahasa Melayu in game.

**Keep the original painted DAULAT look.** Azlan rejected the procedural character prototype. Do not import its people, animals, cart, scenery or UI. Use hand-painted sprite frames for bodies, faces, clothing, animals, birds, carts, loads and action poses. Code controls timing, movement, facing, interactions, layering and subtle effects such as smoke, glints and ripples. No geometric stand-ins, stick figures, rubber limb deformation or tinted clones as the final cast. Reuse approved sprites while art is pending. Never display a missing asset or substitute an unrelated action.

## First playable pass — implement now

1. Inspect prosperia/lukis.js (hiasan, pilihOrang, kerjaOrang, hidup, orangHidup, orangN, dynamic sorting), sim.js (baruDaulat, population, cargo, doors and paths), hidup.js, pelabuhan.js, rakyat.js, data_daulat.js, utama.js, gambar/daulat.js and the packer. Trace actual identifiers and events before coding. On the 2.4.0 start, three houses hold 15 people. The ordinary walker budget starts around three. Children's play is conditional on a house hash, spare space and weather, then follows a small circle. Porters can be randomly assigned to ordinary routes. Keep useful existing behaviour and fix these gaps.
2. Build a small DAULAT-only activity scheduler. Deliver visible improvements at **homes, Pasar Muara and the working jetty in the same first pass**, using integrated D09/D10 and compatible existing art. Do not wait for D14 to make the first build playable. Do not add a free market to the starting save. Activate market life as soon as the player builds a connected working market. Show a useful jetty routine before the first ship.
3. Prepare the first focused art batch after checking actual gaps. Start with D14 / DLT-056 if still available. Return the paste-ready ChatGPT art prompt described below. Finish the first pass and its tests before handing back. Leave later art batches planned so they can adapt to feedback.

## A large, extensible cast

Aim for **at least 80 distinct painted identities across the rollout**, with room to grow. These are initial design targets, never runtime ceilings. Inventory suitable existing art first. Track identity, occupation, age group, silhouette, clothing, props, available actions and locations. Count one person once across all directions, frames, carried loads, palettes and activities. Make different people recognisable at phone scale through stature, build, hair, headcloth, sleeves, sarong, posture, tools and gait. Include women, men, children, elders, different livelihoods and visiting communities with dignity. Avoid caricatures and modern clothing.

| Group | Initial identities | Examples |
| --- | ---: | --- |
| Children | 12 | Different ages, boys and girls, shy observer, runners, siblings, child with a top or woven ball |
| Households and elders | 16 | Parents, grandparents, neighbours, weaver, wood splitter, water carrier, cook, mender |
| Market | 14 | Fish seller, spice trader, fruit seller, cloth seller, rice merchant, hawker, cook, buyers with baskets, regular customers |
| Harbour and river | 14 | Porters of different builds, deckhands, rope handler, tally clerk, customs officer, boatman, fishermen, net mender |
| Crafts and fields | 12 | Farmers, smith, sawyers, carpenter, shipwright, potter, gardener, cart driver, elephant handler |
| Visitors and public life | 12+ | Javanese, Gujarati, Chinese and other visiting merchants, apprentices, students, teacher, healer, guards, court attendants, musicians |

Give common roles several different silhouettes early. Separate the size of the roster from the visible crowd budget. Avoid identical neighbours, synchronised footsteps, identical stall groups and repeating the same family at every door. Use stable household/worker casting with weighted rotation for visitors. Keep the same face and clothes when picking up goods, changing direction or arriving home. Vary companions, arrival times, idle lengths and routes. Reuse an identity across distant areas only when it will not be visible twice.

## Scenes and art roadmap

Batch names are planning groups. Split sheets and sub-batches as needed. Never squeeze dozens of poses into one unreadable sheet.

### D14 — halaman rumah

- In fair daylight on the fresh starting map, show at least one safe play group near an occupied home within 15 seconds. Choose a visible front/side yard, reserve walkable points, try another house or smaller pair if cramped. Keep the road, stairs, walls, water and cart route clear. Stop at dusk, rain, flood or nearby danger. Children run for shelter when safe.
- Alternate chase with role reversal, short sprints, pauses, watching and rejoining. Add gasing, sepak raga, batu seremban and skipping rope as matching poses become available. Coordinate eye lines, kick and ball contact, rope cycle, spin, retrieval and turns. No endless orbit.
- Rotate sweeping, hanging and collecting laundry, carrying water, preparing food, splitting wood, repairing steps, elders sitting on verandas and neighbours visiting with baskets. Different houses do different things. Tie smoke to cooking. Add chickens pecking, chicks following and cats resting as art arrives.

### D15 — pasar dan warung

- Use stall-edge slots facing the appropriate counter, small queues, browsers and through traffic. A seller arranges fish, weighs spices or unfolds cloth. A buyer approaches, waits, bargains, receives a parcel and leaves. Keep hands, goods and counter aligned. Vendors work between customers.
- Morning rush, midday meals at the warung, afternoon packing, a few lamps and late stalls at night. Include a cook fanning coals, foreign cloth buyers and a cart unloading. Vary displayed supply with actual stocks. No stock should mean quieter stalls.

### D16 — pengkalan dagang

- Idle jetty has rope coiling, net repair, inventory checks and river traffic. Arrival increases activity around a real berth. Use actual ship phases for approach, furling where supported, mooring, unloading, inspection, staging, transfer and departure. Never add a fictitious vessel to the economy.
- Porters wait empty, bend, lift a sack/crate/bale, carry it to a valid landing or connected store/market, put it down and return empty. Show bounded changing stacks, different loads, merchants heading to lodging and a clerk checking goods. Match imports and exports to direction. Avoid duplicate visuals for existing cargo deliveries.
- Use painted oxen, cart and driver with synchronised hoof/wheel phases, turning frames and loaded/empty states. Interpolate road corners smoothly with fixed ground contact. No jumping, sliding sideways or reversing in place. Workers queue off the gangway. A busy port should look busier than an empty one.

### D17 — work around town

Farmers plant and harvest, smith strikes hot iron, two sawyers share a stroke, fishermen cast and draw nets, villagers draw water, warehouse hands stack goods, shipwrights hammer, pupils study, guards change shifts, silat students practise, gardeners water plants, diners sit and eat. Tie activity to staffing, daylight, production and closures. Start with jobs the player sees early.

### D18 — animals and spontaneous encounters

Paint gliding/flapping/perching birds, scratching hens, chicks, resting cats, butterflies, working buffalo and timber elephants. Stage occasional brief scenes such as a stray buffalo being led back, a child following a chicken, wedding guests, a lost merchant seeking directions, a silat audience, neighbours repairing a house, an elephant attracting onlookers or people making way for a royal procession. Reuse existing festival systems. Rotate with cooldowns. No modal interruptions, repeated notifications or road deadlocks.

### D19 — time, weather and the state of Melaka

Dawn fishing and kitchen smoke, morning market and school, noon rest, afternoon play, evening lamps, quiet night patrols. Rain brings banana leaves, shelter and laundry collection. Flood moves goods up, fever brings healers, war brings patrols and supplies. Prosperity changes clothing, stall fullness and crowds. Scarcity quiets trade. Extend existing weather, disaster and event signals. Keep rare events rare. No blood or injured people.

## Engineering requirements

- Separate visual routines from simulation authority. Read existing state and events without consuming economy RNG, spawning actual inventory, changing money, labour, routes, prices, missions, combat or population. Preserve old saves, Warisan mode and offline behaviour. Derive transient activity on load. Keep pause, speed controls and background/resume correct.
- Use small data-driven routines such as approach → reserve → face partner → action → release → depart. Include timeout, cancellation and cleanup when a road is cut, a building is removed or a disaster starts. Check both endpoints and reachable paths. Reserve pairs, props and work positions. Draw prop handoffs exactly once. No teleporting in view.
- Define local anchors for door, veranda, stall, quay, load stack and worker feet from real footprints. Convert through the existing camera and elevation functions. Verify depth sorting in front of and behind roofs, trees, carts and counters. Respect tap targets. Do not add a permanent HUD, speech spam or a new management panel.
- Prefer stable local activity around visible occupied buildings over simply raising the random walker cap. Show a lively but plausible small settlement. For a mature busy district benchmark 40–60 visible actors where supported, with higher densities possible after profiling. This is a test range, not a fixed limit or a requirement to crowd a tiny village. Reserve coverage across visible locations. Reduce distant and decorative work first in Battery Saver.
- Reuse atlas frames, cull outside buffered camera bounds, stagger decisions, cache valid paths and rebuild on relevant changes. Avoid per-frame map scans and pathfinding per actor. Use about 4–8 painted poses per second where appropriate with smooth positional interpolation. Profile frame times, memory, atlas size, loading and sustained play. Keep critical actions visible at low settings. Report measurements honestly and label simulated devices.

## Art handoff — Claude prepares, ChatGPT paints

Claude owns implementation, guides, statuses, packing and integration. ChatGPT waits for a specific approved request before drawing. Inspect D09_orang, D10_orang, D06_pasukan, D09_haiwan and the packed atlas at actual game scale. Use the original warm upper-left light, true 2:1 isometric view and fixed feet. Prioritise varied children, household adults and elders with usable action frames in D14. Plan enough follow-up sheets for the full cast. Do not limit the project to six character designs.

For each ready sheet create a matching guide PNG and JSON in prosperia/art/guides/ and a precise entry in prosperia/art/REQUESTS.md. Update prosperia/art/DAULAT.md consistently. Use only APPROVED_FOR_CHATGPT for ready requests. Include ID, exact filename, grid, cell order, dimensions, local and sheet coordinates, anchors, facing, mirroring restrictions, pose timing, prop contacts, same-person continuity, light, palette and style references. Prefer 1536 × 1024 opaque PNG, hard #FF00FF background through gaps, no guide marks, baked ground shadow, text or modern props. Allow enough room for tools. Test guide geometry, especially foot drift and pickup/drop contact, before requesting art.

Return a self-contained English prompt Azlan can paste into ChatGPT with repo, branch, documents, ordered approved sheets, references, QA and separate source-only commits under prosperia/art/sumber/. ChatGPT must leave statuses, guides, atlas and code alone. After art arrives Claude checks, packs, integrates and tests before opening the next batch.

## Acceptance and report

- Test fresh DAULAT, a mature save, a cramped neighbourhood, working and disconnected markets, idle and arriving ships, demolition during activity, rain, night, flood, pause, fast-forward, save/reload, rotation and Battery Saver. Check the existing Warisan campaign for regressions.
- Run relevant tests from prosperia/README.md and add repeatable checks for activity selection, blocked routes, slot release, stable identities and unchanged simulation outcomes with visuals enabled/disabled. Inspect actual rendered sequences at phone scale. Compare before/after from the same camera. Watch for at least five minutes to catch repetition and leaks.
- Push small tested commits to main. Report commit links, exactly what is visible today, what still needs art, active/unique actor counts by scene, performance results, untested devices and the next art prompt. Keep the real iPhone/Safari test pending until actually performed. Do not mark the entire roadmap complete after the first pass.

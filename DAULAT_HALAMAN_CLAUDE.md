# DAULAT | Rumah dan halaman Melaka awal

Claude Code, pull latest main in azlanyusuff3/DesaKu and implement this visual pass now. Preserve campaign, economy, chronology, construction costs, road logic, player choices, saves and existing D14–D16 activity. Read DAULAT_ALAM_MELAKA_CLAUDE.md first. Compare the opening from the same seed and camera before and after. Prioritise the first playable view on a portrait phone.

## Evidence and interpretation

[Ma Huan's Melaka account, c.1433, Customs, Dwellings](https://civilizationsincontact.org/1_cities/melaka/mahuanmelaka2.html) describes a raised living level about four chi above ground, spaced split palm strips tied with rattan, domestic life including cooking upstairs. This is an early fifteenth-century observation, not a survey of every dwelling in 1400. It gives no standard lot dimensions or proof every house was isolated. Yard sizes below are art direction. Keep the riverfront working edge tighter than inland family clusters.

## First frame

Imagine looking from the water towards a short landing. Beyond the bank two modest stilt houses share a patch of swept earth shaded on one edge. One child waits as another runs over. An adult tends a basket near the steps. A third house sits further back, with a net rack towards the landing. A winding footpath leaves the yard. Let the player see open ground, stair feet, people and shadows under raised floors at once. Adapt to the existing start count, avoid spawning extra households. Keep this composition visible without tapping or advancing history.

## Implement in order

1. Inspect prosperia/lukis.js reka, asalZaman, rekaDaulat and actual atlas crops. Preserve D01 dr_0 through dr_5 as the foundation. Prefer their simplest raised, thatched silhouettes in the initial auto pool. Audit pondok_0 and kediaman_1/4/5 at phone scale. Exclude any visually modern or squat outliers from automatic early selection. No red tile estates, masonry stairs, ornamental mansions or repetitive verandas in the opening. Keep D13 wealth variants for appropriate later contexts. Preserve explicit reka indices and legacy save references. No reordering of player choices. Vary adjacent roof profiles deterministically. Never flip a doorway away from its path.

2. Trace new-game placement and reserve visual space BEFORE placing neighbouring starter homes. Compare several valid alternative positions within the same existing road service area. Prefer groups of two or three homes offset in depth by one tile where possible, around an irregular shared opening approximately 2 by 2 to 3 by 2 free cells. Aim for at least one such visible opening in the first camera. Score visibility from the actual isometric view, especially the lower sides of roofs. Avoid a ruler-straight housing estate and identical front setbacks. Retain dense frontage near commercial landings. Do not change access, production, unlocks, building count or resources. Fall back to valid original placement where necessary. Never move existing save buildings or block building on open land. For manual placement only suggest space through the preview, with no compulsory lot or extra cost.

3. Give the opening a readable surface. Inspect prosperia/lorong.js and its existing stair links, terrain cache and rain pass. Draw a softly irregular patch of locally coloured compacted earth under the activity area, fading to broken grass at the edges. Keep a broad open middle, lighter wear by steps, narrowing into the existing path to the lane. Blend overlapping yards once. No rectangular lawn, fence per lot, tiled pavement or hard circles. Clip to suitable land and respect wet banks, structures, farms, bridges, paths, and flood effects. Paint below feet and props. Cache with existing terrain invalidation, no per-frame map scans. Use existing textures first.

4. Share the selected free area across lukis.js perabot and tepi, kehidupan.js halaman(b), KERJA, child games and animal placement. The existing random single prop and occasional plant alone cannot define a yard. Keep the centre and route from the stairs clear. Place one small related group on an edge per occupied yard where space allows. Alternate fishing gear, a mortar with basket, a jar with split wood, laundry or hens, preferably existing painted sprites. Shade the outer margin with banana or coconut where it won't hide actors. Leave some yards nearly empty. Never duplicate a prop already used in a live action. No generic market furniture at every home.

5. Reuse actual available residents. In ordinary dry daylight favour a short existing household action and paired play in the visible opening when eligible, with pauses. Use existing time, weather, actor ownership and pathfinding. No actors materialising through walls, crossing crops, stopping on stairs or walking under a cart. Revalidate after construction or demolition. In dense saves use an existing nearby shared clearing, or just a worn doorstep if none. Do not invent another resident system.

## Art handoff

Do the working pass with existing art first. If silhouette tests show missing variation, prepare the next unused DLT IDs in prosperia/art/REQUESTS.md with PNG and JSON guides for ChatGPT. Prioritise modest raised houses with obvious open undercroft, split palm floor edge, restrained woven screens, irregular thatch and simple timber steps. Show the actual landing point and footprint. Request separate transparent-ready ground wear or side props only if existing terrain art proves inadequate. No yard, people, ground or trees baked into house sprites. Keep approved PNGs intact. Return a paste-ready art prompt with the actual IDs. Do not generate substitute geometric houses.

## Verify before commit

Test several new seeds plus a dense existing save, first frame and after a minute, dry and rain, build over the yard, remove the building, save and reload. Check stair path and roof occlusion at 390 x 844 and landscape. Compare starting counts, service and access with baseline. Check cache refresh, offline update and console. Commit scoped changes to main. Report hashes, before/after screenshots including one at normal phone zoom, limitations and art needs.

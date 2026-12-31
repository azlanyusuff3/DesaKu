# Prosperia artwork requests

Only Claude changes a status here. ChatGPT draws a request only when its status is exactly `APPROVED_FOR_CHATGPT`.
Statuses: `DRAFT`, `APPROVED_FOR_CHATGPT`, `RECEIVED`, `INTEGRATED`, `REVISION_NEEDED`.

| ID | Asset | Status |
| --- | --- | --- |
| PRS-001 | `pondok_0`, nipah hut (starter home) | **APPROVED_FOR_CHATGPT** (pilot, the only one) |

Nothing else is approved. Do not draw piers, mills, boats, carts, bridges, trees or later city buildings yet.

---

## PRS-001: nipah hut

**Why this one.** It is the first thing the player sees (four at the start) and it stands beside the painted `rumah` and `pasar`. The current hut is a temporary model rendered from code and its roof looks flat next to them. It is a plain 2 x 2 building with one direction and no shoreline, so it tests the whole pipeline safely.

| Item | Requirement |
| --- | --- |
| Save to | `prosperia/art/sumber/pondok_0.png` (new file, commit only this file) |
| Image | PNG, exactly **1024 x 1024**, one building, 1 row x 1 column, one frame, one direction |
| Paint over | `prosperia/art/guides/pondok_0_guide.png` |
| Style reference | `prosperia/art/sumber/pekan.png`, top row, cell 1 (timber house) and cell 4 (market) |
| In-game reference | `prosperia/art/guides/pondok_0_in_game.png` (the four huts beside the market) |
| Projection | True 2:1 isometric. Ground edges run at 26.565 degrees. No perspective, no vanishing point |
| World footprint | 2 x 2 tiles = 128 x 64 world units. 6.5 image pixels = 1 world unit |
| Footprint diamond | Left (96, 720), back (512, 512), right (928, 720), front (512, 928) |
| Ground anchor | Centre of the diamond, **(512, 720)**, the blue cross in the guide |
| Building bounds | x 195 to 830, y 272 to 863 in the guide. Stay within 20 px of these |
| Padding | At least 24 px of clean background on every side |
| Relative scale | About 0.83 of the width of the `rumah` house (98 against 118 world units) and clearly lower. Door about 130 px high |
| Light | From the upper left. Front-left wall and front roof slope bright, right wall darker |
| Background | One flat solid **#FF00FF**, edge to edge, including the diamond and the gaps under the floor and between posts |
| Shadow | None on the ground. The packer adds it. Soft shading on the building itself is wanted |
| Terrain | No grass, soil, base plate or tile. The grey diamond, black lines and blue cross are guide marks and must not remain |
| Runtime sprite | `pondok_0`, packed at 2.5 px per world unit, about 245 px wide on the sheet and 41 to 235 CSS px on screen between the closest and farthest zoom |

**Subject.** A humble Malay fishing family's hut. Timber floor raised on short stilts, weathered vertical plank walls, thick layered nipah palm thatch with a slightly ragged lower edge and a tied ridge, a small covered veranda with a low rail on the front-left side, wooden steps at the left, one open shuttered window on the right wall, a water barrel, a crate, and a small fishing net or basket hung under the veranda. Lived-in and cared for, not ruined.

**Must stay as in the guide.** Position, size, ridge direction, stilts, steps on the left, window on the right wall.

**Avoid.** People, animals, text, flags, magenta, pink or purple in the object, glow or haze over the background, cartoon outlines, pixel art, extra buildings.

### How Claude tests it

1. `python3 prosperia/alat/panduan.py pondok_0 --semak` checks size, padding, centring, front corner and spill below the footprint.
2. `python3 prosperia/alat/pek.py` keys the magenta, places it by the anchor and replaces the temporary model.
3. In the game at zoom 0.42, 1 and 2.4: clean edges, no magenta fringe, stilts on the ground patch, correct overlap with roads, carts and neighbouring homes, and unchanged drawing time.
4. Result recorded here as `INTEGRATED` or `REVISION_NEEDED` before another request is approved.

**Verified on 2026-12-31.** The temporary model was exported through this exact specification and packed again. The ridge landed on the same world height (-69.2 units) as the live sprite, so the guide, the anchor and the packer agree.

---

## Artwork used now

| Source | Used for |
| --- | --- |
| `pekan.png` (from Gempur, branch `gempur-upgrade`) | `rumah`, `rukedai`, `gudang`, `pasar`, `menara`, `nelayan` |
| `rimba.png` (from Gempur, branch `gempur-upgrade`) | Rain tree, bamboo, banana, mangrove, oil palm, torch ginger, reeds |
| `kebun/art/` (DesaKu) | `surau`, `warung`, `sekolah`, coconut palm, five villagers |
| `alat/model.js` (code) | Temporary: huts, pier, rice mill, sawmill, logging camp, quarry, paddy, bridge, carts, sampans, trading ship, rocks, goods and command icons |
| `alat/tanah.js`, `alat/jalan.py` (code) | Terrain and roads |

The builder sprites in `sprites/` were tested and not used, because each one has its own grass tile baked in and shows a hard diamond edge on the painted terrain.

# DesaKu: art prompts for the outdoor map

Read this whole file before drawing. Make one image per item. Do not combine items in one image.

## Output rules (every image)
- PNG, 1024 x 1024 px, saved to `kebun/art-asal/<file name>.png` on branch `main`.
- Do not edit any other file. Do not touch `kebun/art/` or any code.
- Background: one flat solid magenta, exactly #FF00FF, edge to edge. No gradient, no shadow on the background, no transparency, no checkerboard.
- Do not use magenta or hot pink anywhere in the object itself.
- **No ground tile.** No grass diamond, no platform, no base plate. Only the object, plus small plants or props that touch its walls.
- The whole object is visible with at least 40 px of magenta on every side, and is centred horizontally.
- No text, letters, numbers, logos, people or animals. Signboards stay blank.

## Camera (must be identical in every image)
- 2:1 isometric view from above, like Pocket City. Ground edges run at about 26.5 degrees.
- Two walls are visible. The FRONT wall, with the door, faces the BOTTOM-LEFT. The side wall faces the BOTTOM-RIGHT.
- Light comes from the top-left: the front wall is brighter, the side wall is a little darker.
- No perspective distortion. Parallel lines stay parallel.

## Style (must match the existing game)
Use `sprites/warung.webp`, `sprites/rumah_0.webp` and `sprites/surau.webp` in this repo as the style reference.

> Cozy hand-painted storybook game asset, Malaysian kampung, soft warm pastel colours, rounded chunky shapes, gentle cel shading with a light watercolour texture, thin dark-brown outline (#5a3a24) of even thickness, clean and readable when small. Not pixel art, not 3D render, not photorealistic.

## Batch 1: style test (stop after these 3 and wait for approval)
| File | Object |
|---|---|
| `warung` | Mak Cik Senah's roadside food stall. Small wooden stall, grey zinc roof, red-and-cream striped awning, glass food cabinet, wok and rice pot on the counter. In front: ONE uneven hand-painted GREEN wooden table with a small bunch of flowers, three plastic stools. A hanging lamp. Warm and well loved |
| `sekolah` | Small village primary school, much wider than a house. Long two-storey building, cream and light-blue walls, blue-grey roof, open corridor with railing on the upper floor, small entrance porch, potted plants, a bare flagpole with no flag |
| `kelapa` | One tall coconut palm with a gently curved trunk, green coconuts, small grass tufts at the foot of the trunk only |

## Batch 2: homes
| File | Object |
|---|---|
| `rumah_0` | The player's first home. Small, slightly worn traditional Malay wooden house on short stilts, brown planks, patched zinc roof, small front stairs, one window with a plain curtain, a rake leaning on the wall |
| `rumah_1` | The same home after its first upgrade. Tidy single-storey brick and wood house, cream walls, terracotta tiled roof, porch with potted plants, new wooden door |
| `rumah_2` | The same home fully upgraded. Pretty two-storey kampung bungalow, white walls, carved wooden details, blue tiled roof, balcony, hibiscus bushes by the stairs |
| `rumah_abu` | Pak Abu's home, an old farmer who lives alone. Old dark-timber Malay house on stilts with a steep roof, dried corn cobs hanging under the eaves, hoe and watering can by the stairs, a wooden bench on the porch |
| `rumah_senah` | Mak Cik Senah's home. Cheerful small house, pale yellow walls, many green-painted doors, shutters and railings, terracotta roof, chilli plants in tins beside the steps, a kitchen chimney pipe |
| `rumah_aina` | Cikgu Aina's home, a young teacher. Neat small teacher's quarters, mint and white walls, blue-grey roof, a bicycle against the side wall, a stack of books on a porch chair, flower pots |

## Batch 3: public places
| File | Object |
|---|---|
| `kedai` | Village sundry shop. Wooden shop with green zinc roof, blank red signboard, open front showing jars and packets on shelves, crates of watermelon and bananas, two rice sacks |
| `pasar` | Night market cluster. Three wooden stalls with coloured canopies (coral, yellow, mint) set close together, vegetables, fruit and kuih on display, a string of warm light bulbs linking the canopies |
| `surau` | Small village surau. White walls, green tiled roof, one green dome with a gold finial, one short minaret, arched windows, clean front steps, a water jar beside the steps |

## Batch 4: trees and bushes
Trees stand straight, no ground, only a few grass tufts touching the trunk.
| File | Object |
|---|---|
| `rimbun` | One round leafy shade tree with a thick brown trunk |
| `pisang` | A clump of three banana plants, one with a hanging bunch of bananas |
| `durian` | One tall durian tree with several green spiky fruits |
| `buluh` | A dense clump of green bamboo |
| `semak` | A low wide flowering hibiscus bush, about half the height of a person |

## Check before saving each image
1. Is the background one flat #FF00FF with nothing else on it?
2. Is there no grass tile under the object?
3. Does the front with the door face the bottom-left?
4. Does it look like it was painted by the same artist as `sprites/warung.webp`?

If any answer is no, redo that image.

---

# Part 2: character portraits for conversations

These portraits appear large beside the chat bubbles, so the face matters most. The rules in this part replace the output, camera and ground rules above. The painting style stays the same.

## Output rules (every portrait sheet)
- One PNG per character, 1536 x 1024 px, saved to `kebun/art-asal/<file name>.png` on branch `main`. Do not edit any other file.
- The sheet has exactly THREE portraits of the SAME person in one row. Each one sits in its own 512 px wide column: left, middle, right.
- Left = `biasa` (calm, friendly, mouth closed, small smile). Middle = `gembira` (happy, open smile, raised cheeks). Right = `risau` (worried, eyebrows up in the middle, small frown, looking slightly down).
- Same head size, same position, same clothes and same lighting in all three. ONLY the face changes, plus a very small head tilt.
- Bust portrait: from the top of the head down to mid-chest, facing the viewer, turned very slightly to the right. The bottom edge of the bust is cut in a soft rounded curve.
- Leave at least 30 px of background around each portrait. Portraits must not touch or cross into another column.
- Background: one flat solid magenta, exactly #FF00FF. No panels, borders, dividing lines, circles, shadows or props behind the person.
- Do not use magenta or hot pink on the person. Coral, rose and peach are fine.
- No text, labels, letters or numbers.

## Style
Use `kebun/art-asal/warung.png` and `kebun/art-asal/rumah_senah.png` as the style reference: same warm palette, gentle cel shading, light watercolour texture, thin even dark-brown outline (#5a3a24).

> Cozy hand-painted storybook character portrait, Malaysian kampung, friendly rounded features, slightly large head, simple expressive dark-brown eyes with a small highlight, soft blush on the cheeks. Adults must look like adults of their stated age, not children. Not pixel art, not anime, not 3D render, not photorealistic.

## Batch 5: style test (stop after this one and wait for approval)
| File | Character |
|---|---|
| `muka_senah` | Mak Cik Senah, Malay woman about 58, runs the village food stall, a widow, motherly and talkative. Round face, plump cheeks, light smile lines, warm tan skin. Mustard-yellow tudung covering all hair and neck, coral-rose baju kurung with tiny flowers, cream apron with one small green paint stain |

## Batch 6
| File | Character |
|---|---|
| `muka_abu` | Pak Abu, Malay man about 68, retired farmer who lives alone, quiet, gentle, a little shy. Thin sun-browned face, soft wrinkles beside the eyes, neat grey moustache, short grey hair at the sides, dark indigo songkok, cream collarless baju Melayu top, a small green checked cloth over one shoulder |
| `muka_aina` | Cikgu Aina, Malay woman about 26, village primary school teacher, kind and a little tired but cheerful. Soft oval face, light tan skin, off-white tudung with a pale peach tint covering all hair and neck, mint-green baju kurung, a pen clipped to the collar |

## Check before saving each sheet
1. Are there exactly three portraits, and are they clearly the same person?
2. Do the three expressions read clearly even when the image is shrunk to 100 px?
3. Is the background one flat #FF00FF with nothing else on it?
4. Does it look like it was painted by the same artist as `kebun/art-asal/warung.png`?

If any answer is no, redo the sheet.

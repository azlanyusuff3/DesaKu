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

---

# Part 3: walking characters for the map

These are small full-body characters, shown about 60 px tall on a phone. Clear shapes matter more than detail. The rules in this part replace the output, camera and ground rules above. The painting style stays the same.

## Output rules (every walking sheet)
- One PNG per character, 1536 x 1024 px, saved to `kebun/art-asal/<file name>.png` on branch `main`. Do not edit any other file.
- A grid of 4 columns x 2 rows. Each cell is exactly 384 x 512 px. One full-body pose per cell, 8 poses in total.
- In every cell the character is the same size, about 420 px from the top of the head to the soles, centred in the cell, with the feet on the same line 40 px above the bottom of the cell.
- Background: one flat solid magenta, exactly #FF00FF. No grid lines, borders, ground, shadows, dust, text or numbers.
- Nothing crosses into another cell. Do not use magenta or hot pink on the character.
- Hands are empty. No tools, bags or props.

## Direction
- Row 1 (FRONT): three-quarter front view, walking toward the BOTTOM-RIGHT. The face is visible.
- Row 2 (BACK): three-quarter back view, walking toward the TOP-RIGHT. The back of the head is visible and no face.
- Seen slightly from above, matching the buildings. Never draw a pure side view. Do not draw left-facing versions.

## The 4 walking steps (same order in both rows)
"Near" is the side closer to the viewer. "Far" is the other side.
1. Column 1, STEP A: NEAR leg reaches forward with the heel down, FAR leg stretches back on its toes. Far arm swings forward, near arm swings back.
2. Column 2, PASS A: standing on the NEAR leg, which is straight. FAR knee is bent and passes beside it, foot lifted. Arms hang close to the body.
3. Column 3, STEP B: the opposite of column 1. FAR leg reaches forward, NEAR leg stretches back. Near arm swings forward, far arm swings back.
4. Column 4, PASS B: the opposite of column 2. Standing on the FAR leg, NEAR knee bent and foot lifted.

Columns 1 and 3 must have clearly different legs in front. A calm, natural walk, not running and not marching.

## Style
Use `kebun/art-asal/muka_senah.png` and `kebun/art-asal/warung.png` as the style reference: same warm palette, gentle cel shading, thin even dark-brown outline (#5a3a24).

> Cozy hand-painted storybook game character, about 4 heads tall, adult body with longer legs and visible shoulders, slightly large head, simple small dark-brown eyes, light blush. Ordinary village people in practical everyday clothes. Not pixel art, not anime, not 3D render, not photorealistic, not a fashion illustration.

Everyone is an adult and must read as an adult even when tiny: longer legs, a defined jaw or neck, no toddler proportions, no big round baby cheeks. The people should look ordinary and approachable. No celebrity or idol look, no make-up look, no glossy styling, no jewellery, no heroic poses, and no resemblance to any real person.

## Batch 7: walking test (stop after this one and wait for approval)
| File | Character |
|---|---|
| `jalan_lelaki` | The male player, about 25, an ordinary young man who has just moved from the city to the village. Pleasant plain East Asian looking face, light tan skin, short natural black hair with a soft fringe over the forehead, slightly messy. Plain faded sky-blue cotton T-shirt, slightly loose, brown work trousers rolled once at the ankle, simple yellow-brown rubber boots with a little mud. No hat |

## Batch 8
| File | Character |
|---|---|
| `jalan_perempuan` | The female player, about 25, an ordinary young woman who has just moved from the city to the village. Pleasant plain East Asian looking face, light tan skin, dark-brown shoulder-length hair in a simple low ponytail with a few loose strands, no headscarf. Loose cream T-shirt with elbow-length sleeves, dark-blue full-length work trousers, the same yellow-brown rubber boots. Modest and practical farm clothes |

## Batch 9: villagers
Each one must match their portrait: same face, colours and clothes.
| File | Character |
|---|---|
| `jalan_senah` | Mak Cik Senah, see `muka_senah.png`. Short and plump. Coral floral baju kurung top, matching long skirt to the ankles, cream apron, simple brown sandals. Small gentle steps |
| `jalan_abu` | Pak Abu, see `muka_abu.png`. Thin, slightly stooped. Cream baju Melayu top, green checked kain pelikat worn to the ankles, dark songkok, simple sandals. Slow short steps |
| `jalan_aina` | Cikgu Aina, see `muka_aina.png`. Average build. Mint-green baju kurung with a matching long skirt to the ankles, pale peach tudung, simple flat brown shoes |

For long skirts and the kain pelikat, show the step through the feet and the way the cloth swings.

## Check before saving each sheet
1. Exactly 8 poses in a 4 x 2 grid, all the same size, with feet on the same line?
2. In columns 1 and 3, is a DIFFERENT leg in front?
3. Is the top row facing the bottom-right and the bottom row showing the back?
4. Do the clothes, hair and colours stay identical in all 8 poses?
5. Is the background one flat #FF00FF?

If any answer is no, redo the sheet.

---

# Part 4: crops, fish, forest finds, tools and food

Small objects shown between 40 and 110 px on a phone. Simple bold shapes matter more than detail. The rules in this part replace the output, camera and ground rules above. The painting style stays the same.

## Output rules (every sheet)
- One PNG per sheet, saved to `kebun/art-asal/<file name>.png` on branch `main`. Do not edit any other file.
- Use the exact image size and grid given for each sheet. All cells are equal in size. One object per cell, in the exact order listed, left to right and then top to bottom.
- Each object is centred in its cell, fills about 75% of it, and never touches or crosses into another cell.
- Background: one flat solid magenta, exactly #FF00FF. No grid lines, borders, ground, soil, shadows, steam, sparkles, hands, people, text or numbers.
- Do not use magenta or hot pink on any object.

## Style
Use `kebun/art-asal/warung.png`, `kebun/art-asal/kedai.png` and `kebun/art-asal/semak.png` as the style reference: same warm palette, gentle cel shading, light watercolour texture, thin even dark-brown outline (#5a3a24).

> Cozy hand-painted storybook game item, Malaysian kampung, rounded chunky shape, clean and instantly readable when very small. Not pixel art, not 3D render, not photorealistic.

All objects are seen from the front and slightly above, with light from the top-left.

## Batch 10: crops (stop after this one and wait for approval)
File `tanaman`, 1024 x 1536 px portrait, 4 columns x 5 rows. Each ROW is one crop. The columns are its life stages:
1. Column 1, sprout: tiny young plant with 2 to 4 leaves, about one third of the cell height.
2. Column 2, growing: a half-grown leafy plant with no fruit yet, about two thirds of the cell height.
3. Column 3, ready to harvest: the full plant with clearly visible ripe produce, filling the cell.
4. Column 4, harvested: only the picked produce, with no plant and no roots.

In columns 1 to 3 the stem comes out of the bottom centre of the plant, with no soil and no pot. Within one row, the plant must look like the same plant getting older.

| Row | Crop | Ripe plant (column 3) | Harvested (column 4) |
|---|---|---|---|
| 1 | Bayam (green spinach) | dense bunch of broad green leaves on pale stems | a tied bunch of spinach |
| 2 | Cili (red chilli) | small bush covered with hanging red chillies | five glossy red chillies in a small pile |
| 3 | Jagung (sweetcorn) | tall stalk, arching leaves, two yellow cobs in husks, tassel on top | two corn cobs with the husk half open |
| 4 | Tembikai (watermelon) | low spreading vine with ONE big striped watermelon | one whole watermelon with a cut red wedge in front |
| 5 | Nanas (pineapple) | rosette of long pointed leaves with ONE golden pineapple in the middle | one whole pineapple with its crown |

## Batch 11
**File `ikan`**, 1536 x 1024 px, 4 columns x 2 rows. Fish are shown from the side, facing RIGHT, whole and calm.
1. Puyu (climbing perch): small, deep oval body, olive-green, faint dark bars
2. Keli (walking catfish): long dark-grey body, flat head, long whiskers
3. Haruan (snakehead): long cylindrical body, brown-olive with dark blotches, pale belly
4. Patin (silver catfish): sleek silver-blue body, white belly, short whiskers
5. Udang galah (giant river prawn): blue-grey prawn with two very long blue claws
6. Kelah (mahseer): strong golden fish with big scales and reddish fins
7. One old blue-and-white rubber flip-flop slipper, a single left one
8. A simple bamboo fishing rod with a line and a small red-and-white float

**File `hutan_alat`**, 1536 x 1024 px, 4 columns x 2 rows.
1. Pucuk paku: a small clump of young fern shoots with curled tips
2. Cendawan: three brown forest mushrooms of different sizes
3. Rebung: two pointed bamboo shoots with layered husks
4. Durian: one whole green-yellow spiky durian with a short stem
5. Cangkul: a farm hoe with a wooden handle and a wide grey blade, standing diagonally with the blade at the top right
6. Tin siram: an old light-blue metal watering can with the spout pointing RIGHT
7. Beg: a woven rattan basket with one handle, empty
8. A small folded brown-paper seed packet tied with string, with a green leaf drawing and no text

**File `masakan`**, 1536 x 1024 px, 3 columns x 3 rows. Each dish is in a simple kampung bowl or plate. Give each one a different colour so they are easy to tell apart.
1. Bayam masak air: clear spinach soup in a light-blue enamel bowl
2. Kerabu paku: fern-shoot salad with red chilli and grated coconut on a banana leaf on a white plate
3. Sup cendawan: creamy mushroom soup with a few spinach leaves in an orange clay bowl
4. Jagung bakar: two charcoal-grilled corn cobs with brown grill marks on a wooden board
5. Rojak buah: pineapple and watermelon cubes in dark sauce with crushed peanuts on a green plate
6. Keli berlada: a whole fried catfish covered in red chilli sambal on a white oval plate
7. Rebung masak lemak: bamboo shoot slices in yellow coconut gravy in a green bowl
8. Udang masak lemak: big orange prawns in rich yellow gravy with chillies in a red bowl
9. Serawa durian: durian pieces and sweetcorn in creamy white coconut milk in a purple bowl

## Check before saving each sheet
1. Is the number of cells right, with the objects in the listed order?
2. Can every object be recognised when the sheet is shrunk to one quarter?
3. Is nothing touching a neighbouring cell?
4. Is the background one flat #FF00FF, with no steam and no shadows?
5. Does it look like it was painted by the same artist as `kebun/art-asal/kedai.png`?

If any answer is no, redo the sheet.

---

# Part 5: chickens

Follow the background and style rules of Part 4 (flat #FF00FF, no shadows, no text, thin dark-brown outline #5a3a24, same artist as `kebun/art-asal/kedai.png`), plus the rules below. Do not edit any other file.

## Batch 12
**File `ayam`**, 1536 x 1024 px, 6 columns x 4 rows, every cell 256 x 256 px. Kampung hens, shown about 40 px tall.
- Every hen faces RIGHT, seen from the side and slightly above.
- All 24 hens are the same size. In columns 1 to 4 the feet stand on the same line, 24 px above the bottom of the cell.
- Each ROW is one hen in one colour. Shape and markings stay identical along the row.
  - Row 1: cream-white hen
  - Row 2: warm brown hen with a dark-brown tail
  - Row 3: charcoal-grey hen with small white speckles
  - Row 4: golden-yellow hen with an orange-brown tail
- Each COLUMN is one pose:
  1. Standing calmly, head up
  2. Walking, LEFT leg forward, right leg back
  3. Walking, RIGHT leg forward, left leg back
  4. Pecking, head down with the beak touching the ground line
  5. Sitting with legs tucked under, eyes open, content
  6. Sitting asleep, eyes closed, head pulled in
- Plump round body, small red comb and wattle, orange beak and legs, friendly dark eye. No roosters and no chicks.

**File `reban`**, 1024 x 1024 px, one single object. Follow all output, camera and style rules of Part 1 at the top of this file: front with the door facing BOTTOM-LEFT, no ground tile.
- A small village chicken coop on short wooden stilts, much smaller than a house. Light wooden planks, faded green zinc roof, an arched doorway with straw showing inside, a little ramp with cross-bars from the door down to the bottom-left, a wire-mesh window on the right side, a small feeding bowl beside the ramp. No chickens.

**File `ternak`**, 1536 x 1024 px, 3 columns x 2 rows, one object per cell in this order:
1. Three brown kampung eggs, close together
2. An open jute sack of chicken feed with grains showing at the top
3. A small wooden signpost with a simple painted picture of a hen, no text
4. Telur dadar: a golden folded omelette with bits of spinach and red chilli on a white plate
5. Kuih bahulu: a pile of five small golden sponge cakes with a flower shape on a light-blue enamel plate
6. A round straw nest, empty

## Check before saving each sheet
1. `ayam`: exactly 24 hens, all facing right and all the same size, with a different leg forward in columns 2 and 3?
2. `reban`: the ramp and door face the bottom-left, with no grass under it?
3. `ternak`: 6 objects in the listed order?
4. Is the background one flat #FF00FF everywhere?

If any answer is no, redo the sheet.

# Prosperia artwork requests

Only Claude changes a status here. ChatGPT draws a request only when its status is exactly `APPROVED_FOR_CHATGPT`.
Statuses: `DRAFT`, `APPROVED_FOR_CHATGPT`, `RECEIVED`, `INTEGRATED`, `REVISION_NEEDED`.

## DAULAT - Empayar Melaka, batch D01 (approved 2027-01-01)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-001 | `D01_rumah.png` | `guides/D01_rumah_guide.png` | INTEGRATED (2027-01-01, version 1.1.0) |
| DLT-002 | `D01_muara.png` | `guides/D01_muara_guide.png` | INTEGRATED (2027-01-01, version 1.1.0) |
| DLT-003 | `D01_istana.png` | `guides/D01_istana_guide.png` | INTEGRATED (2027-01-01, version 1.1.0) |
| DLT-004 | `D01_kota.png` | `guides/D01_kota_guide.png` | INTEGRATED (2027-01-01, version 1.1.0) |

DLT-001 to DLT-004 passed every check and are in the game. No revision needed.
H4, H5 and H6 stay archived and are never used in DAULAT.

## DAULAT batch D18: animals and chance meetings (approved 2027-01-03)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-083 | `D18_orang_a.png` | `guides/D18_orang_a_guide.png` | APPROVED_FOR_CHATGPT |
| DLT-084 | `D18_orang_b.png` | `guides/D18_orang_b_guide.png` | APPROVED_FOR_CHATGPT |
| DLT-085 | `D18_burung.png` | `guides/D18_burung_guide.png` | APPROVED_FOR_CHATGPT |
| DLT-086 | `D18_ternak.png` | `guides/D18_ternak_guide.png` | APPROVED_FOR_CHATGPT |
| DLT-087 | `D18_prop.png` | `guides/D18_prop_guide.png` | APPROVED_FOR_CHATGPT |

All general rules, the row and column table and the mirroring rule of batch D14 apply. D17 was the best batch so far: keep that skin, outline and finish. Lessons from D17:

1. **Cells 7 and 8 always face the same way as cell 1** (to the right). Tijah turned to the left in cell 8, so only one of her two weaving poses can be used.
2. **Objects in one growing or changing set keep the same scale.** The hot anvil was smaller than the cold one because its sparks were counted in the box. Sparks, steam and flames may leave the grey box, but the object itself never shrinks.

### DLT-083: `D18_orang_a.png`

1. `lajis`, buffalo boy about 12, sunburnt, messy hair, small palm-leaf hat hanging on his back, torn mud-coloured shirt, short checked sarong. 7: tugging a short lead rope. 8: waving.
2. `pawang`, elephant handler about 50, calm, silver earring, dark green headcloth, sleeveless brown vest, blue-grey waist cloth, short wooden guide stick in the sash (no sharp hook). 7: pointing the way. 8: stroking his chin.
3. `seri`, bride about 22, gold-yellow songket blouse and sarong, flower headpiece, thin gold-coloured necklace, modest and serene. 7: sitting on her heels, hands in her lap. 8: standing, hands folded.
4. `hashim`, groom about 24, folded yellow headcloth, deep red tunic, songket waist cloth, sheathed kris. 7: sitting cross-legged. 8: standing, arms folded politely low.

### DLT-084: `D18_orang_b.png`

1. `munah`, wedding guest about 42, cheerful, full figure, plum blouse, green flowered sarong, shawl over one shoulder. 7: offering a small covered tray. 8: laughing.
2. `jusoh`, wedding guest about 57, round belly, white cap of folded cloth, mustard tunic, striped sarong. 7: sitting cross-legged and talking. 8: laughing.
3. `buyung`, musician about 34, dreamy, moustache, dark blue headcloth, cream tunic. 7 and 8: sitting with an upright three-string rebab, bow to the right, then to the left. The fiddle stays in the same place.
4. `nadir`, lost merchant from Persia about 45, tall, neat brown beard, tall wrapped turban, travel-worn rose-brown coat, shoulder bag. 7: pointing with a puzzled look. 8: both hands open, asking.

### DLT-085: `D18_burung.png` (8 x 4, cells 192 x 256)

Rows: 1 `bangau` white egret. 2 `merpati` grey-green pigeon. 3 `pipit` small brown sparrow. 4 `rama` one yellow and black butterfly. All face right.
Cells of rows 1 to 3: 1 standing, 2 pecking, 3 perching with feathers settled, 4 flying with wings up, 5 flying with wings level, 6 flying with wings down, 7 gliding, 8 landing with legs forward and wings spread. Body size stays the same in all cells. In the flying cells the lowest point of the bird still rests on the blue cross line, as in the guide. The game lifts it into the air.
Cells of row 4: 1 resting, wings closed. 2 resting, wings open. 3 to 5 flying seen from the front left: wings up, level, down. 6 to 8 flying seen from the side: up, level, down.

### DLT-086: `D18_ternak.png` (4 x 4, cells 384 x 256)

Same 2:1 isometric view and the same walk phases as `D16_pedati.png`. Row 1 dark grey water buffalo walking to the lower right. Row 2 the same buffalo to the upper right, seen from behind. Row 3 working elephant with a plain cloth and rope harness, no rider, lower right. Row 4 the same elephant, upper right. Columns: near front leg forward, legs passing, far front leg forward, legs passing. Body, head and harness stay within 2 px. Only legs, tail and ear tips move. The buffalo has no plough and no yoke. The elephant is calm, with short natural tusks.

### DLT-087: `D18_prop.png` (6 x 4, cells 256 x 256)

Rules of DLT-061. Order, left to right, top to bottom: 1 `pr_pelamin` small wooden wedding seat for two with yellow cloth. 2 `pr_bungamanggar` pole with coconut-palm streamers. 3 `pr_nasikunyit` tiered yellow rice on a stand. 4 `pr_dulanghantaran` gift trays. 5 `pr_hidangan` row of food on banana leaves. 6 `pr_tikarkenduri` long woven mat in 2:1 isometric view. 7 `pr_periukbesar_0` large cooking pot on stones, no fire. 8 `pr_periukbesar_1` same pot with fire and steam. 9 `pr_kompang` two hand drums. 10 `pr_gong` bronze gong on a carved frame. 11 `pr_rebab` rebab leaning on its stand. 12 `pr_payungiring` open yellow ceremonial umbrella on a pole. 13 `pr_tanduk` fallen coconut frond. 14 `pr_palung` wooden water trough. 15 `pr_rumputikat` bundle of cut grass. 16 `pr_sarangburung` nest with three eggs. 17 `pr_pacak` tethering post with a rope loop. 18 `pr_tali` loose rope on the ground. 19 `pr_bekalan` merchant's travel bundle. 20 `pr_petalipat` folded cloth map, no readable marks. 21 `pr_tangga2` leaning bamboo ladder. 22 `pr_atapikat` tied roof thatch. 23 `pr_kayubaiki` repair poles and a mallet. 24 `pr_bungatabur` scattered flower petals.

## DAULAT batch D17: work around town (approved 2027-01-03)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-078 | `D17_kerja_a.png` | `guides/D17_kerja_a_guide.png` | INTEGRATED (2027-01-03, version 3.3.0) |
| DLT-079 | `D17_kerja_b.png` | `guides/D17_kerja_b_guide.png` | INTEGRATED (2027-01-03, version 3.3.0) |
| DLT-080 | `D17_kerja_c.png` | `guides/D17_kerja_c_guide.png` | INTEGRATED (2027-01-03, version 3.3.0) |
| DLT-081 | `D17_kerja_d.png` | `guides/D17_kerja_d_guide.png` | INTEGRATED (2027-01-03, version 3.3.0) |
| DLT-082 | `D17_prop.png` | `guides/D17_prop_guide.png` | INTEGRATED (2027-01-03, version 3.3.0) |

All general rules, the row and column table and the mirroring rule of batch D14 apply. Lessons from D16:

1. **Skin and cloth came out redder than D14 and D15.** Claude corrected it in the packer. Match the warm olive-brown skin of `D15_jual_a.png` and keep rust and brown cloth less red.
2. **No double objects.** Ujang still had a bundle on his back while setting another down. A tool or load appears once in each cell.
3. **Nets, racks and gaps between tool and body must show pure #FF00FF**, not a pink blend.
4. Cells 7 and 8 are two ends of the same movement. Feet or seat stay in exactly the same place, and only the torso, arms and tool move.

### DLT-078: `D17_kerja_a.png`, field and forge

1. `jamilah`, rice planter about 32, sturdy, woven cone hat over a faded blue headcloth, long-sleeved ochre blouse, dark sarong tucked to the knee, bare muddy feet. 7: bent at the waist, pushing a green seedling down, a small bunch in the far hand. 8: lower, the seedling touching the ground.
2. `hamid`, reaper about 48, lean, grey stubble, checked headcloth, sleeveless brown-grey shirt, rolled trousers. 7: reaching forward with a small sickle. 8: pulling the sickle toward him, cut stalks in the far hand.
3. `tukdin`, smith about 55, very broad forearms, bald with a short white beard, long leather apron over bare chest, dark trousers. 7: hammer raised above his head, tongs in the far hand. 8: hammer down at anvil height, tongs in the same place. No anvil in the cell.
4. `ali`, smith's apprentice about 15, thin, soot on his cheek, tied-up hair, oversized dark tunic, rope belt. 7 and 8: working a vertical bamboo piston bellows, handle high, then low. Paint only the handle rod, not the bellows.

### DLT-079: `D17_kerja_b.png`, timber

1. `musa`, sawyer about 40, heavy shoulders, thick black moustache, plain white headcloth, bare chest, short brown sarong. 7: arms forward, pushing a long saw handle. 8: leaning back, pulling it.
2. `ismail`, sawyer about 26, slim, long hair tied back, mustard sleeveless shirt, grey trousers. Same two ends of the stroke. In the game he faces Musa, mirrored, so their handles must be at the same height: 0.54 of Musa's height above the ground.
3. `tahir`, carpenter about 50, a little stooped, chisel behind his ear, faded green shirt, dark apron. 7 and 8: pushing a small wooden plane, near, then far.
4. `wahab`, shipwright about 36, tall, strong neck, red-brown headband, open tan vest, tar-stained trousers. 7 and 8: kneeling on one knee, mallet up, then down on a caulking chisel.

Saw: paint only the handle and a hand's width of blade, ending at the edge of the red line. The game draws the log and the long blade.

### DLT-080: `D17_kerja_c.png`, craft, garden and teaching

1. `yam`, potter about 45, round arms, grey streak in her bun, clay-stained terracotta blouse, dark sarong. 7 and 8: sitting, both hands shaping a small wet pot in front of her, pot low and wide, then a little taller.
2. `tijah`, weaver about 24, graceful, jasmine in her hair, deep indigo blouse, patterned maroon sarong. 7 and 8: sitting, passing a shuttle to the right, then to the left. No loom in the cell.
3. `uda`, gardener about 58, bow-legged, big palm-leaf sun hat, patched cream shirt, short checked sarong. 7 and 8: pouring from a coconut-shell dipper, upright, then tipped. Water is two or three short strokes.
4. `lebai`, teacher about 60, kind face, neat grey beard, white folded headcloth, long pale grey tunic, dark checked sarong. 7: standing, explaining with one raised hand, palm-leaf book in the other. 8: sitting cross-legged, reading the book.

### DLT-081: `D17_kerja_d.png`, pupils and silat

1. `aman`, boy pupil about 10, neat hair, pale blue shirt, brown short sarong. 7: sitting, reading from a small wooden writing board. 8: sitting, writing on it with a reed pen.
2. `hawa`, girl pupil about 9, long plait, apricot blouse, olive sarong. Same two actions, slightly different tilt of the head.
3. `ranggi`, silat student about 20, tall and light, dark headcloth, black tunic tied with a red sash, loose trousers. 7: low stance, near arm forward and open, far arm back. 8: risen guard, near hand raised, far hand at the chest.
4. `sabri`, silat student about 23, stocky, shaved head, undyed cream tunic with a green sash. Same two stances.

No weapons, belts with ranks or modern uniforms. Writing is never readable.

### DLT-082: `D17_prop.png` (6 x 4, cells 256 x 256)

Rules of DLT-061. Order, left to right, top to bottom: 1 `pr_semaian` tray of green rice seedlings. 2 `pr_ikatpadi` one tied sheaf of ripe rice. 3 `pr_landasan_0` small iron anvil on a stump, cold. 4 `pr_landasan_1` same anvil with a glowing blade and four short sparks. 5 to 7 `pr_relau_0..2` low clay forge: dark, glowing, glowing brighter (same outline, only the fire changes). 8 `pr_embusan` pair of upright bamboo bellows without the handle rods. 9 `pr_kuda_balak` log on two trestles with a long saw lying through the cut, **no people**. 10 `pr_kuda_ketam` carpenter's bench with one plank. 11 `pr_tatal` heap of wood shavings. 12 `pr_rangka` short section of a wooden hull with five ribs on blocks. 13 `pr_roda_tanah` low turntable with a lump of clay. 14 `pr_periukjemur` row of four unfired pots drying. 15 `pr_tenun` low floor loom with half-woven cloth. 16 `pr_kainjadi` stack of finished folded cloth. 17 `pr_tempayan` glazed water jar with a dipper. 18 `pr_pasu` young plant in an earthen pot. 19 `pr_rehal` folding wooden book stand with a closed palm-leaf book. 20 `pr_tikarbelajar` woven mat seen in 2:1 isometric view. 21 `pr_papantulis` two small writing boards leaning together. 22 `pr_gendangsilat` pair of small barrel drums. 23 `pr_obor` standing bamboo torch, **unlit**. 24 `pr_bakulalat` basket of hand tools.

## DAULAT batch U01: interface kit "Alam Melaka" (approved 2027-01-02)

Received and in the game. `lontar` is kept as a source only: its stripes are too strong behind small text, so the quieter generated palm-leaf paper stays. `bingkai`, the four strips and `meterai_tembaga` are packed when a screen needs them.

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-074 | `U01_kayu.png` | `guides/U01_kayu_guide.png` | INTEGRATED (2027-01-03, version 3.2.0) |
| DLT-075 | `U01_lejar.png` | `guides/U01_lejar_guide.png` | INTEGRATED (2027-01-03, version 3.2.0) |
| DLT-076 | `U01_ikon.png` | `guides/U01_ikon_guide.png` | INTEGRATED (2027-01-03, version 3.2.0) |
| DLT-077 | `U01_subuh.png` | `guides/U01_subuh_guide.png` | INTEGRATED (2027-01-03, version 3.2.0) |

### Rules for the whole kit

- Canvas 1536 x 1024. Flat #FF00FF outside every part, except the full-bleed cells named below. No shadow on the magenta.
- Same hand, outline weight and light (upper left) as the painted buildings and icons. Materials: dark chengal timber, rattan ties, split-bamboo weaving, palm-leaf paper, brown-black ink, madder red, a little aged brass.
- **No text, letters, numbers, Jawi or fake writing anywhere.** The game prints its own live text. Ink marks on a ledger are ruled lines only.
- No European heraldry, scroll ends with tassels, glossy gradients, gems or heavy gold. Brass is thin and worn. Royal red and brass appear only in parts named `diraja` or `tembaga`.
- **9-slice parts.** The grey box is the exact outer size (7% tolerance). Blue lines are the inset in the JSON (`inset`: left, top, right, bottom). Ornament stays inside the four corners. Between the corners the edges are even so they can stretch. The centre (`teks` in the JSON) is quiet, low contrast, with no knots, stains or marks.
- **Repeating strips** fill the cell from edge to edge. The left and right edge (green) join without a seam.
- Pressed states keep the same outline, 2 to 3 px lower surface, darker, with the top highlight removed.

### DLT-074: `U01_kayu.png` (4 x 4, cells 384 x 256)

1 `rel_biasa` plain timber rail with rattan ties at both ends. 2 `rel_ukir` same rail, shallow carved leaf at the corners. 3 `rel_diraja` carved rail, thin brass edge, dark red ground. 4 `kotak_kayu` square timber plaque. 5 `kepala_biasa` panel header board, woven band along the lower edge. 6 `kepala_ukir` same, carved. 7 `kepala_diraja` same, dark red and brass. 8 `bingkai` empty timber frame, the centre is magenta. 9 `btn_kayu` timber button. 10 `btn_kayu_tekan` pressed. 11 `btn_saga` madder red main button with a thin brass line. 12 `btn_saga_tekan` pressed. 13 `jalur_anyam` woven bamboo strip. 14 `jalur_rotan` twisted rattan strip. 15 `jalur_rebung` carved bamboo-shoot triangles. 16 `jalur_awan` carved trailing leaf.

### DLT-075: `U01_lejar.png` (3 x 2, cells 512 x 512)

1 `lontar` full cell, no magenta: plain palm-leaf paper that tiles in both directions. 2 `lejar` account-book page, sewn binding on the left, two faint red margin lines inside the left inset. 3 `warkah_lipat` letter that was folded in three, soft creases only. 4 `petisyen` rougher village petition, a thread hole at the top. 5 `warkah_diraja` court letter, narrow painted floral border in red and brown. 6 `khabar` small torn slip of paper.

### DLT-076: `U01_ikon.png` (6 x 4, cells 256 x 256)

Each icon fills its circle to about 196 px and must read at 24 px: one clear object, strong silhouette, few small details. 1 `ui_warkah` tied letter. 2 `ui_warkah_baru` same letter with a fresh red wax seal. 3 `ui_bina` adze and chisel over a beam. 4 `ui_dagang` hand scale. 5 `ui_istana` yellow royal umbrella. 6 `ui_tentera` sheathed kris crossed with a spear head. 7 `ui_dunia` sea chart with a small sail. 8 `ui_khazanah` tin coins. 9 `ui_rakyat` timber house on posts with a jar. 10 `ui_makanan` rice basket. 11 `ui_stabil` kettledrum. 12 `ui_masa` water clock: a coconut bowl floating in a jar. 13 `ui_tetapan` small box of carving tools. 14 `ui_pergi` footprints on a path. 15 `ui_segera` beacon fire. 16 `ui_aduan` folded petition held by a hand. 17 `ui_catatan` palm-leaf book and stylus. 18 `ui_cuaca` rain cloud over a palm. 19 `ui_jalan` earth path between grass. 20 `ui_roboh` mallet and broken post. 21 `meterai_lilin` red wax seal with a simple flower. 22 `meterai_tembaga` brass seal, same flower. 23 `dakwat` ink blot. 24 `ikatan` rattan knot.

### DLT-077: `U01_subuh.png` (one full-bleed painting, no magenta)

Opening screen: the mouth of the Melaka River around 1400 just before sunrise. A modest timber landing, three thatched houses on posts, tied sampans, mist over the water, coconut and nipah palms, a thin line of cooking smoke, two or three tiny people. Warm peach sky low on the left, cool blue water below. Isometric hints are not needed, this is a landscape view from the river. No palace, fort, mosque, large ship, flags or crowds.
Blue rectangle: what a portrait phone shows, so landing and houses sit inside it, between y 380 and 680. Red rectangle: calm sky for the title. Green rectangle: calm, darker water behind the menu board.

## DAULAT batch D16: jetty, river and road (approved 2027-01-02)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-067 | `D16_pikul_a.png` | `guides/D16_pikul_a_guide.png` | INTEGRATED (2027-01-03, version 3.2.0) |
| DLT-068 | `D16_pikul_b.png` | `guides/D16_pikul_b_guide.png` | INTEGRATED (2027-01-03, version 3.2.0) |
| DLT-069 | `D16_dek_a.png` | `guides/D16_dek_a_guide.png` | INTEGRATED (2027-01-03, version 3.2.0) |
| DLT-070 | `D16_dek_b.png` | `guides/D16_dek_b_guide.png` | INTEGRATED (2027-01-03, version 3.2.0) |
| DLT-071 | `D16_dek_c.png` | `guides/D16_dek_c_guide.png` | INTEGRATED (2027-01-03, version 3.2.0) |
| DLT-072 | `D16_pedati.png` | `guides/D16_pedati_guide.png` | INTEGRATED (2027-01-03, version 3.2.0) |
| DLT-073 | `D16_prop.png` | `guides/D16_prop_guide.png` | INTEGRATED (2027-01-03, version 3.2.0) |

All general rules, the row and column table and the mirroring rule of batch D14 apply. Lessons from D15:

1. **No holes in blue, violet or dark cloth.** In D15 the background removal ate parts of blue robes. Paint the magenta background separately or remove it only from outside the silhouette, then check blue clothes at 400%.
2. Cell 3 keeps the same width, angle and clothing as cells 1 and 2. D15 did this well.
3. Arms of cells 2 and 3 swing naturally at hip height. Avoid a fist held straight forward at chest height.

### Loaded rows (DLT-067 and DLT-068, rows 2 and 4)

Rows 2 and 4 are **the same person as the row above, now carrying**. Same face, clothes, size and colours. Cells 1 to 6 follow the same step table, and the load (red box) keeps exactly the same size, angle and place on the body in all six. Cell 7: knees bent, setting the load on the ground in front, both hands on it. Cell 8: half risen, lifting it, both hands on it. The load is painted as part of the person. Load boxes are position guides: a load on the shoulder lies behind the head, and the face stays visible.

### DLT-067: `D16_pikul_a.png`

1. `mamat`, broad porter about 35, thick neck and arms, short beard, folded grey cloth on one shoulder, bare chest with an open brown vest, dark red short sarong over knee-length trousers. 7: wiping his forehead with the near hand. 8: both hands held out, ready to take a load.
2. `mamatm`, Mamat with a full rice sack across his shoulder.
3. `salim`, lean porter about 28, tall, curly hair, faded green headband, sleeveless cream shirt, brown trousers rolled up. 7: wiping his forehead. 8: hands out.
4. `salimm`, Salim with a wooden crate held against his front at waist height. From behind, the crate shows only at the edge.

### DLT-068: `D16_pikul_b.png`

1. `kalsom`, woman porter about 38, strong shoulders, mustard headscarf tied at the back, dark brown blouse with sleeves rolled, plain grey-green sarong tucked up. 7: wiping her forehead. 8: laughing.
2. `kalsomm`, Kalsom with a round cloth bale on her head, one hand steadying it.
3. `ujang`, young porter about 17, skinny, big ears, loose tan shirt, short dark trousers, red neck cloth. 7: wiping his forehead. 8: waving.
4. `ujangm`, Ujang with a small bundle of cloth and rope on his shoulder.

### DLT-069: `D16_dek_a.png`, ship and customs

1. `leman`, deckhand about 25, sun-browned, dark headcloth, striped sleeveless shirt, short trousers, bare feet. 7 and 8: coiling a rope loop, near hand low, then high.
2. `sudin`, rope handler about 45, heavy, grey moustache, leather wrist bands, rust tunic. 7: reaching forward to grip a rope. 8: pulling it to his waist, leaning back a little. Paint only a short rope, ending at the edge of the red line.
3. `rahim`, tally clerk about 40, narrow face, neat black cap, clean long cream tunic, brown sash, small pouch. 7: writing in an open palm-leaf ledger. 8: pointing at goods, ledger under the far arm. No readable writing.
4. `biajid`, customs officer about 52, dignified, full figure, dark maroon jacket with a thin gold edge, folded headcloth, short kris in the sash (sheathed). 7: inspecting, hands forward. 8: raising the near palm to approve.

### DLT-070: `D16_dek_b.png`, river people

1. `paklong`, boatman about 60, wiry, white stubble, wide palm hat, washed-out ochre shirt. 7 and 8: pushing a long bamboo pole, high grip, then low grip.
2. `seman`, fisherman about 36, broad back, tan headcloth, bare chest, dark checked short sarong. 7: about to cast a gathered throw net. 8: drawing the net line in.
3. `yunus`, fisherman about 22, slim, short hair, patched sleeveless olive shirt, trousers rolled above the knee. 7: proudly holding up one fish. 8: lifting a small crate of fish.
4. `makngah`, net mender about 56, grey hair in a bun, dark purple-brown blouse, faded floral sarong. 7 and 8: sitting on the ground, mending a net over her lap, needle hand left, then right.

### DLT-071: `D16_dek_c.png`, road and quay

1. `dolah`, cart driver about 44, straw cone hat, long thin moustache, light brown jacket, short whip tucked in the sash. 7: pointing down the road. 8: stroking his moustache.
2. `yusof`, foreign ship captain from the Arabian coast about 50, trimmed black beard, white turban, long deep green coat over a cream robe, curved sheathed dagger. 7: giving directions. 8: arms crossed, watching.
3. `som`, fish sorter about 33, round face, white headscarf, dark apron, teal blouse, short sarong. 7: laying one fish down. 8: laughing.
4. `jali`, ship's boy about 13, freckled and quick, oversized cream shirt, rope belt, red headband. 7: tugging a short rope. 8: waving.

Foreign captains are respected guests: natural features, no exaggeration.

### DLT-072: `D16_pedati.png`, ox cart (4 x 4, cells 384 x 256)

One cart with one brown humped ox, seen in the same isometric view as the buildings. Anchor: the blue cross is the ground point midway between the ox's feet and the wheel. Scale 6.4 px per unit: the shoulder of the ox is about as high as a man's chest.

| Row | Cart | Direction |
| ---: | --- | --- |
| 1 | empty, low rail sides, two large wooden wheels | going to the lower right, front and near side seen |
| 2 | loaded: two sacks, one crate, one bale, tied with rope | lower right |
| 3 | empty | going to the upper right, back and near side seen |
| 4 | loaded, same load | upper right |

Columns are four walk phases of the same cart: near front leg forward, legs passing, far front leg forward, legs passing. The wheel turns an equal part each time so that column 4 leads back to column 1: turn the spokes 1/4 of the gap between two spokes per column. Body, cart, load and yoke stay at the same place within 2 px. No driver: Dolah walks beside it. The body of ox and cart follows the 2:1 isometric diagonal inside the grey box; the box only limits the size.

### DLT-073: `D16_prop.png`, cargo and quay objects (6 x 4, cells 256 x 256)

Rules of DLT-061. Order, left to right, top to bottom: 1 `pr_peti` one wooden crate. 2 to 4 `pr_timpeti_1..3` crate stack, growing: two, four, seven crates. 5 to 7 `pr_timguni_1..3` sack stack, growing: two, five, nine sacks. 8 `pr_bal` one cloth bale with rope. 9, 10 `pr_timbal_1..2` bale stack: two, five bales. 11 `pr_tong` one wooden barrel. 12 `pr_timtong` three barrels. 13 `pr_tembikar` straw-packed jars. 14 `pr_gulungtali` coiled rope. 15 `pr_sauh` small iron anchor. 16 `pr_jala` folded net. 17 `pr_jalagantung` net hanging on a bamboo rack. 18 `pr_ikanlaut` wide basket of sea fish. 19 `pr_ikanjemur` low rack of drying fish. 20 `pr_mejakerani` low writing desk with ledger and ink. 21 `pr_buku` closed palm-leaf ledger. 22 `pr_petiduit` small iron-bound chest. 23 `pr_layargulung` rolled sail. 24 `pr_papan` pile of sawn planks.

Growing stacks keep the same base position and the same crates, sacks or bales in place, so that adding one looks natural.

## DAULAT batch D15: market and food stall (approved 2027-01-02)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-058 | `D14_isi_a.png` (revision) | `guides/D14_isi_a_guide.png` | INTEGRATED (2027-01-02, version 2.7.0) |
| DLT-062 | `D15_jual_a.png` | `guides/D15_jual_a_guide.png` | INTEGRATED (2027-01-02, version 2.7.0) |
| DLT-063 | `D15_jual_b.png` | `guides/D15_jual_b_guide.png` | INTEGRATED (2027-01-02, version 2.7.0) |
| DLT-064 | `D15_beli_a.png` | `guides/D15_beli_a_guide.png` | INTEGRATED (2027-01-02, version 2.7.0) |
| DLT-065 | `D15_beli_b.png` | `guides/D15_beli_b_guide.png` | INTEGRATED (2027-01-02, version 2.7.0) |
| DLT-066 | `D15_prop.png` | `guides/D15_prop_guide.png` | INTEGRATED (2027-01-02, version 2.7.0) |

All general rules, the row and column table and the mirroring rule of batch D14 apply unchanged. Two points from the D14 review matter most:

1. **Cell 3 must be the same body as cells 1 and 2.** Same width, same three-quarter angle toward the lower right, same scale. Only the legs and arms swap. Do not turn the person toward the viewer and do not slim them.
2. **Cells 7 and 8 keep the size of the standing figure.** The head is exactly as large as in cell 1, also when bending or kneeling.

### DLT-058 revision: `D14_isi_a.png`, cell 3 of all four rows

Repaint only the third cell of each row (x 384 to 576). In the current file Mak Su, Kak Mas, Pak Ngah and Mak Teh become thinner and turn to face the viewer there, and the basket of Mak Teh jumps to her other hip. Match cell 2 in width, angle and clothing, with the near leg forward and the arms swapped. The basket stays on the same hip as in cells 1 and 2. Leave the other 28 cells pixel for pixel as they are.

### DLT-062: `D15_jual_a.png`, four market sellers

1. `daud`, fish seller about 40, stocky, short curly hair, yellow-brown headcloth, bare forearms, wet dark apron over a checked sarong. 7: holding up one fish by the tail. 8: laying the fish down flat, both hands low.
2. `halimah`, spice trader about 50, rust-orange headscarf, long dark green blouse, several plain bangles. 7: holding a small brass hand scale at arm's length, two pans level. 8: scooping with a coconut-shell spoon.
3. `saad`, fruit seller about 25, very slim and tall, wide flat straw hat, light shirt with rolled sleeves, short brown trousers. 7: offering one mango on the open near hand. 8: both hands low, arranging fruit (fruit not painted).
4. `zainab`, cloth seller about 35, teal headscarf with a gold edge, fitted ochre blouse, dark patterned sarong. 7: arms wide, showing one rectangle of blue and cream batik filling the red rectangle. 8: folding the same cloth against the waist.

### DLT-063: `D15_jual_b.png`, rice, sweets and the food stall

1. `osman`, rice merchant about 55, large belly, trimmed grey beard, white headcloth, long cream shirt, maroon sash. 7: pouring rice from a wooden measure, a short stream of grain. 8: both hands low, levelling a sack (sack not painted).
2. `minah`, sweets hawker about 30, **a round woven tray of wrapped leaf parcels balanced on her head in cells 1 to 6**, rolled cloth ring under it, bright leaf-green blouse, short brown sarong. 7: taking the tray down with both hands beside the head. 8: holding the same tray forward at waist height.
3. `kassim`, stall cook about 42, heavy arms, shaved head with a folded cloth band, sleeveless tunic, long dark apron. 7: stirring with a long ladle. 8: pouring from the raised ladle.
4. `lela`, server about 20, light build, long black braid over one shoulder, simple red-brown blouse, ochre sarong tucked high. 7: serving from a small tray with two bowls. 8: bending a little, wiping with a cloth.

### DLT-064: `D15_beli_a.png`, regular buyers

1. `rokiah`, young mother about 27, light blue headscarf, a sleeping baby in a brown cloth sling on her front **in all eight cells**, plain tunic. 7: patting the baby, looking down. 8: pointing at goods with the near hand.
2. `timah`, woman about 60, small and straight, **an empty round basket on her head in all eight cells**, dark headscarf under it, faded red blouse. 7: bargaining, near palm out. 8: leaning to examine goods, both hands forward and low.
3. `deris`, regular about 48, the tallest man in the village, very thin, long neck, dark green headcloth, long grey tunic. 7: bargaining. 8: arms crossed, unconvinced.
4. `bakar`, regular about 38, wide and short, round face, moustache, tight mustard shirt, blue checked sarong, a small cloth purse at the belt. 7: counting coins in the palm. 8: laughing, one hand near the mouth.

### DLT-065: `D15_beli_b.png`, more buyers and visitors

1. `tokki`, man about 70, bow-legged, long white moustache, faded red headcloth, patched brown jacket. 7: bargaining with one finger up. 8: stroking the moustache, thinking.
2. `amat`, helper boy about 14, big grin, ragged short hair, sleeveless grey shirt, rolled trousers. 7: lifting one small wooden crate. 8: waving high.
3. `karim`, cloth buyer from Gujarat about 45, full dark beard, large cream turban, long white robe, brown waistcoat, red sash. 7: feeling cloth between both hands (cloth not painted). 8: counting coins.
4. `ahsin`, merchant from Guangzhou about 50, thin beard, black cloth cap, long dark blue robe with a wide tan belt, straw shoes. 7: examining goods, hands forward. 8: bargaining politely, near palm up.

Foreign merchants are respected guests: natural features, no exaggeration, no costume jokes.

### DLT-066: `D15_prop.png`, market objects (6 x 4, cells 256 x 256)

Rules of DLT-061. Order, left to right, top to bottom: 1 `pr_ikan_penuh` shallow basket full of fish. 2 `pr_ikan_sikit` same basket, three fish left. 3 `pr_rempah` row of four clay bowls with turmeric, chilli, pepper, cloves. 4 `pr_dacing` standing wooden balance scale with brass pans. 5 `pr_buah` basket of mangoes and limes. 6 `pr_pisang` banana bunch leaning on a stand. 7 `pr_sayur` basket of leafy greens and gourds. 8 `pr_kaingulung` stack of five rolled cloths. 9 `pr_guni` closed rice sack. 10 `pr_guni_buka` open sack showing white rice. 11 `pr_bakulkosong` empty basket. 12 `pr_bungkus` small parcel wrapped in a leaf, tied with string. 13 `pr_dulang` small wooden tray with two bowls. 14 to 16 `pr_kuali_0..2` iron wok on a clay stove: cold, then two flame shapes. 17 `pr_meja` low stall table with a jug and bowls. 18 `pr_pangkin` bamboo platform for sitting. 19, 20 `pr_pelitagerai_0..1` standing oil lamp: unlit, lit. 21 `pr_bakulikan` tall fish trap basket. 22 `pr_telur` tray of eggs. 23 `pr_kelapa` heap of green and brown coconuts. 24 `pr_tikarjual` mat on the ground with small pots for sale.

Pairs 1 and 2, 14 to 16, 19 and 20 keep the same outline box and base position.

Review: all sheets passed. The blue cloth of Ah Sin (all cells), Bakar (sarong) and Mak Su (cell 3) had small magenta holes where the background removal ate the paint. The packer now fills them with the neighbouring cloth colour, so no repaint is needed.

## DAULAT batch D14: life around the home (approved 2027-01-02)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-056 | `D14_anak_a.png` | `guides/D14_anak_a_guide.png` | INTEGRATED (2027-01-02, version 2.6.0) |
| DLT-057 | `D14_anak_b.png` | `guides/D14_anak_b_guide.png` | INTEGRATED (2027-01-02, version 2.6.0) |
| DLT-058 | `D14_isi_a.png` | `guides/D14_isi_a_guide.png` | INTEGRATED (2027-01-02, revised, version 2.7.0) |
| DLT-059 | `D14_isi_b.png` | `guides/D14_isi_b_guide.png` | INTEGRATED (2027-01-02, version 2.6.0) |
| DLT-060 | `D14_haiwan.png` | `guides/D14_haiwan_guide.png` | INTEGRATED (2027-01-02, version 2.6.0) |
| DLT-061 | `D14_prop.png` | `guides/D14_prop_guide.png` | INTEGRATED (2027-01-02, version 2.6.0) |

Sixteen new people, four kinds of animal and the objects they use. The wider cast is planned in `WATAK.md`. Exact cell rectangles, anchors and object boxes are in the matching JSON.

### Rules for every D14 sheet

- Exactly 1536 x 1024, opaque PNG, flat hard #FF00FF background, including every gap between arm and body, rope loops, basket handles and cart spokes. No magenta, pink or purple on any subject. No cast shadow, ground, text, border or guide mark.
- Painter, palette, outline, warm upper-left light and proportions exactly as `D09_orang.png` and `D10_orang.png`. Figures are seen from the same raised 2:1 isometric camera. Clothing plausible for Melaka in the 1400s: cotton, batik, woven cloth, headcloths, sarongs, bare feet or plain sandals. No modern item.
- Everyone is fictional, dignified and modestly covered, and healthy. Children are playful, never comic stereotypes.
- People must be told apart at about 20 px tall. Exaggerate **silhouette** differences (height, build, hair, headwear, sleeves, hem, posture) before small pattern.

### Rows and columns, DLT-056 to DLT-059 (8 columns x 4 rows, cells 192 x 256)

**One row is one person.** The same face, hair, clothes, body size and colours in all eight cells. Cell for column c and row r (from 0): x = 192c to 192c + 192, y = 256r to 256r + 256. The feet anchor is the blue cross at local (96, 222). In cells 1 to 6 the lowest foot touches y 222 (up to 6 px either way) and the head stays over the same x. Height within 8% of the mannequin. At least 6 px clear inside each cell.

| Cell | Pose | Facing |
| ---: | --- | --- |
| 1 | standing, feet together, arms relaxed | lower right, front seen |
| 2 | step A, the far leg forward (children: running) | lower right |
| 3 | step B, the near leg forward, arms swapped | lower right |
| 4 | standing | upper right, back seen |
| 5 | step A | upper right, back seen |
| 6 | step B | upper right, back seen |
| 7, 8 | the two key poses of that person's own activity, listed below | lower right |

The game plays 1, 2, 1, 3 at 5 to 7 poses a second and mirrors cells for the two left-hand directions, so nothing may depend on left or right (no writing, no emblem on one side). Cells 7 and 8 alternate at 1 to 4 poses a second, so the body and feet must not jump between them. Mannequin colours: light grey is the far limb, mid grey the near leg, dark grey the near arm, green dots are hands, red lines are the tool, a red ring is the exact contact point of a separate object from DLT-061. **Do not paint the object inside a red ring.** Do paint tools drawn as red lines.

### DLT-056: `D14_anak_a.png`, four children

1. `awang`, boy about 9, wiry, shaved sides with a topknot, bare chest under an open brown vest, short dark green trousers. 7: arm thrown back high, whipping the cord of a spinning top, cord only. 8: crouched on one knee, hands on thigh and knee, watching the top at the red ring, top not painted.
2. `melur`, girl about 7, round face, two short braids, yellow blouse, short brown patterned sarong. 7: sitting cross-legged, near hand up after tossing one pebble, palm open. 8: same seat, near hand low and closed after the catch. Pebbles not painted.
3. `budin`, sturdy boy about 11, messy thick hair, cream sleeveless shirt, blue checked sarong tucked up to the knee. 7: on one leg, inner side of the raised foot at the red ring, arms out for balance. 8: both feet down, knees soft, arms wide, looking up.
4. `kiah`, girl about 8, one long ponytail, red-brown blouse, dark trousers under a short skirt. 7: skipping rope high overhead, feet on the ground. 8: small hop, both feet 5 px above the anchor line, rope passing just under them. Paint the rope in both cells, thin and light brown.

### DLT-057: `D14_anak_b.png`, four more children

1. `jebat`, tall lean boy about 12, blue headband, grey short-sleeved shirt, brown trousers to mid-calf. 7: knee raised, red ring above the knee, arms out. 8: waiting, knees soft, looking up.
2. `intan`, girl about 8, loose cream headscarf, moss green tunic, ochre sarong. 7 and 8: pebble game as `melur`, but leaning forward over the other knee.
3. `umbut`, small boy about 5, round belly, big ears, short fringe, only a knee-length checked sarong and a cord necklace. 7: shy, hands joined at the front, chin down. 8: laughing with one hand near the mouth.
4. `cempaka`, girl about 11, long hair in a low bun with a small white flower, teal blouse, rust sarong. 7 and 8: skipping rope as `kiah`, calmer, straighter back.

### DLT-058: `D14_isi_a.png`, four adults at work

1. `maksu`, woman about 35, slim, brown headscarf tied back, sleeves rolled, faded blue blouse, dark sarong. 7 and 8: sweeping with a coconut-rib broom, head of the broom far left, then far right. Both hands on the handle.
2. `kakmas`, woman about 28, tall, cream headscarf, mustard long blouse, maroon patterned sarong. 7: both arms up, pegging one plain cream cloth at the red rectangle. 8: one knee down, both hands reaching into a low basket at the red line, basket not painted.
3. `pakngah`, man about 45, very broad, bald with a short beard, bare arms, dark vest, sarong over trousers. 7: axe raised behind the head. 8: axe head down at the red line after the blow, back bent. Log not painted.
4. `makteh`, woman about 50, short and round, green headscarf, loose floral brown blouse, carries a round woven basket of vegetables on the hip **in cells 1 to 6**. 7: offering the basket forward in both hands. 8: laughing, one hand near the mouth, basket back on the hip.

### DLT-059: `D14_isi_b.png`, elders and crafts

1. `tokwan`, man about 75, thin and bent, white beard, white skullcap, pale tunic, checked sarong, walking stick **in cells 1 to 6**. 7: seated at stair height (the seat is not painted), hands on the stick between the knees. 8: same seat, one hand raised while telling a story.
2. `nenek`, woman about 70, small and stooped, white hair under a grey headscarf, dark brown tunic, lighter brown sarong. 7 and 8: seated on the ground weaving, a strip of pandan mat at the red line, hands left then right.
3. `pakda`, man about 40, medium build, moustache, dark blue headcloth, rolled grey sleeves, tool belt of cloth, brown trousers. 7: on one knee, mallet raised. 8: same knee, mallet down at the red line. Plank not painted.
4. `makyah`, woman about 55, heavy, red-brown headscarf, sleeves above the elbow, sooty apron cloth. 7 and 8: squatting, woven palm fan swung left, then right. Hearth not painted.

### DLT-060: `D14_haiwan.png`, yard animals (8 x 4, cells 192 x 256)

One row, one animal, same animal in all eight cells. Anchor at local (96, 222). The ellipse is the body box, the small circle the head, the red tick the beak or nose. Keep size within 12%.

Row 1 `ayam`, speckled brown hen. Row 2 `jago`, rooster with dark green tail and red comb. Row 3 `anakayam`, one yellow-brown chick, drawn large only for detail. Cells for rows 1 to 3: 1 stand, 2 step, 3 head lowered, 4 beak on the ground, 5 from behind facing the upper right, 6 same mid-step, 7 wings open flapping, 8 sitting.

Row 4 `kucing`, lean orange village cat with a kinked tail. 1 stand, 2 step, 3 from behind, 4 same mid-step, 5 sitting upright, 6 sitting and licking a paw, 7 curled asleep, 8 same, chest slightly fuller.

### DLT-061: `D14_prop.png`, objects (6 x 4, cells 256 x 256)

Each object fills its grey box (within 12%), resting on the anchor at local (128, 222). Same view, light and materials as the buildings in `D13_bandar.png`. Order, left to right, top to bottom:

1 to 3 `pr_gasing_0..2`: one fat dark-wood top with a metal tip, upright, three turns of the same spin. 4 to 6 `pr_raga_0..2`: one woven rattan ball, three rotations. 7 `pr_batu`: five small pale pebbles. 8 `pr_penyapu`: coconut-rib broom leaning. 9 `pr_kayu`: neat stack of firewood. 10 `pr_tunggul`: chopping stump. 11 `pr_belah`: freshly split pieces. 12 `pr_bakulkain`: basket of wet cloth. 13 `pr_dapur_0`: clay hearth with a pot, cold. 14, 15 `pr_dapur_1`, `pr_dapur_2`: same hearth, two small flame shapes, no smoke. 16 `pr_tempayan`: large glazed water jar with a coconut ladle. 17 `pr_tikar`: half-woven pandan mat on the ground. 18 `pr_nyiru`: round winnowing tray with rice. 19 `pr_bangku`: low bamboo bench. 20 `pr_reban`: small bamboo chicken coop on short legs. 21 `pr_lesung`: wooden mortar with a leaning pestle. 22 `pr_pasu`: clay pot of herbs. 23 `pr_tangga`: short new timber steps under repair. 24 `pr_bekas`: small covered food basket.

Cells 1 to 3, 4 to 6 and 13 to 15 must keep the same outline box and base position. Only the turn or the flame changes.

## DAULAT batch D13: finer homes, new workplaces and four turning points (approved 2027-01-02)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-051 | `D13_rumah.png` | `guides/D13_rumah_guide.png` | INTEGRATED (2027-01-02, version 2.3.0) |
| DLT-052 | `D13_bandar.png` | `guides/D13_bandar_guide.png` | INTEGRATED (2027-01-02, version 2.3.0) |
| DLT-053 | `D13_tokoh.png` | `guides/D13_tokoh_guide.png` | INTEGRATED (2027-01-02, version 2.3.0) |
| DLT-054 | `D13_ikon.png` | `guides/D13_ikon_guide.png` | INTEGRATED (2027-01-02, version 2.3.0) |
| DLT-055 | `D13_adegan.png` | `guides/D13_adegan_guide.png` | INTEGRATED (2027-01-02, version 2.3.0) |

DLT-046 to DLT-050 passed every check (the galley with 0 px of deviation in all six cells) and are in the game. No revision needed.

Draw in this order. All sheets: exactly 1536 x 1024, opaque, no readable text, no flags, no crosses, crescents, coats of arms or other religious or national symbols. All people are fictional, dignified, covered and modest, never caricature. DLT-051 to DLT-054 use a flat #FF00FF background with clean edges and no magenta, pink or purple on any object.

All five D13 sheets passed every check and are in the game. No revision needed. The next art batch is D14.

### DLT-051: `D13_rumah.png`, six finer homes (3 x 2, cells 512 x 512)

Same painter, light and materials as `D01_rumah.png` and `D10_bandar.png`. Footprint corners and object bounds within 4 px of the guide. No people, loose scenery or ground outside the footprint, no shadow on magenta. The ladder keeps its place.

Top row, homes of comfortable families: good mid-brown timber, neat thick nipah thatch, carved shutters, clean verandah. 1. `dr_6`: low hipped roof, small potted plants on the verandah. 2. `dr_7`: front gable and lower side wing, pale woven-bamboo front wall. 3. `dr_8`: long ridge with a lower front roof over a full verandah. Bottom row, homes of nobles and great merchants: darker polished timber, fine dark red-brown shingles, green painted shutters, carved gable edges with restrained gilt. 4. `dr_9`: two-tier hipped roof. 5. `dr_10`: L-shaped house with an open corner verandah. 6. `dr_11`: wide cream-walled house with a small raised gable over the door. Rows must read as two clearly different ranks at small size.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Footprint | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `dr_6` | 0, 0, 512, 512 | 2 x 2 | 3.2 | (256, 365) | (51, 365), (256, 263), (461, 365), (256, 467) | 77, 128, 445, 436 | entrance (154, 416) |
| 2 | `dr_7` | 512, 0, 1024, 512 | 2 x 2 | 3.2 | (768, 365) | (563, 365), (768, 263), (973, 365), (768, 467) | 584, 82, 948, 435 | entrance (666, 416) |
| 3 | `dr_8` | 1024, 0, 1536, 512 | 2 x 2 | 3.2 | (1280, 365) | (1075, 365), (1280, 263), (1485, 365), (1280, 467) | 1109, 85, 1475, 436 | entrance (1178, 416) |
| 4 | `dr_9` | 0, 512, 512, 1024 | 2 x 2 | 3.2 | (256, 877) | (51, 877), (256, 775), (461, 877), (256, 979) | 65, 612, 457, 958 | entrance (154, 928) |
| 5 | `dr_10` | 512, 512, 1024, 1024 | 2 x 2 | 3.2 | (768, 877) | (563, 877), (768, 775), (973, 877), (768, 979) | 591, 574, 974, 956 | entrance (666, 928) |
| 6 | `dr_11` | 1024, 512, 1536, 1024 | 2 x 2 | 3.2 | (1280, 877) | (1075, 877), (1280, 775), (1485, 877), (1280, 979) | 1104, 577, 1494, 958 | entrance (1178, 928) |

### DLT-052: `D13_bandar.png`, workplaces, garden and foreign trading house (3 x 2, cells 512 x 512)

Same rules as DLT-051. 1. `d_besi`: blacksmith, packed earth, open shed, stone forge with a small orange glow, anvil on a stump, water tub, iron bars on a rack. 2. `d_pustaka`: library on a low stone base, two-tier dark shingle roof, green shutters, writing desk with rolled paper in front. 3. `d_penjara`: plain low stone lock-up, thatched roof, heavy door, two small barred windows, short stake fence; sober, nobody inside. 4. `d_pintuair`: timber sluice gate between two stone banks, a little blue-green water at its foot. 5. `d_taman`: royal garden, square stone pool with a small open pavilion in the middle, paved cross paths, four flower beds of yellow, white and red. Keep the beds neat and low, inside the footprint; the spiky grey shapes in the guide are only bushes. 6. `d_loji`: foreign merchants' trading house, lime-washed wall, clay-tile roof, small open weighing shelter, bales, chests and barrels in the yard.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Footprint | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `d_besi` | 0, 0, 512, 512 | 2 x 2 | 3.2 | (256, 355) | (51, 355), (256, 253), (461, 355), (256, 457) | 66, 99, 458, 450 | none |
| 2 | `d_pustaka` | 512, 0, 1024, 512 | 2 x 2 | 3.2 | (768, 365) | (563, 365), (768, 263), (973, 365), (768, 467) | 579, 105, 963, 454 | entrance (666, 416) |
| 3 | `d_penjara` | 1024, 0, 1536, 512 | 2 x 2 | 3.2 | (1280, 355) | (1075, 355), (1280, 253), (1485, 355), (1280, 457) | 1090, 120, 1470, 450 | none |
| 4 | `d_pintuair` | 0, 512, 512, 1024 | 1 x 1 | 5 | (256, 872) | (96, 872), (256, 792), (416, 872), (256, 952) | 106, 629, 406, 943 | none |
| 5 | `d_taman` | 512, 512, 1024, 1024 | 3 x 3 | 2.3 | (768, 852) | (547, 852), (768, 742), (989, 852), (768, 962) | 558, 728, 978, 958 | none |
| 6 | `d_loji` | 1024, 512, 1536, 1024 | 3 x 3 | 2.3 | (1280, 862) | (1059, 862), (1280, 752), (1501, 862), (1280, 972) | 1070, 628, 1490, 968 | entrance (1133, 899) |

### DLT-053: `D13_tokoh.png`, eight portraits (4 x 2, cells 384 x 512)

Portrait rules, painter, light and framing exactly as DLT-012 and `D12_utusan.png`. At least 12 px of magenta above every headdress.

1. `utus_kelantan`: woman about 40, court envoy, hair covered by a deep blue silk scarf, silver and gold woven shoulder cloth. 2. `kp_besi`: blacksmith about 45, strong, plain brown headcloth, leather apron over a dark shirt, hammer on the shoulder. 3. `kp_pustaka`: librarian, woman about 50, cream headscarf, calm, holding a leather-bound book. 4. `kp_penjara`: prison warden about 48, black headcloth, dark green jacket, ring of iron keys, stern but fair. 5. `kp_taman`: gardener, man about 60, straw hat, light shirt, basket of white and yellow flowers. 6. `kp_saingan`: rival harbour master about 44, slim, clever smile, dark blue headcloth with gold thread, maroon jacket, holding a small brass weight. 7. `kp_nujum`: palace chronicler about 65, white beard, white headcloth, pale grey robe, rolled manuscript. 8. `kp_pandu`: harbour girl about 20, guide for new players, friendly, leaf-green headscarf, simple yellow blouse, open hand as if welcoming.

### DLT-054: `D13_ikon.png`, six icons (3 x 2, cells 512 x 512)

Exactly the style, outline and scale of `D12_ikon.png`. Readable at 38 px. 1. `ikon_zaman`: brass hourglass beside a rolled manuscript. 2. `ikon_saingan`: two small trading jetties facing each other with one bale between them. 3. `ikon_pandu`: lit bamboo torch over a small painted map. 4. `ikon_pindah`: carved wooden chest with a large brass key and a curved arrow made of rope. 5. `ikon_muzik`: round frame drum with a bamboo flute across it. 6. `ikon_terusan`: short stretch of blue-green canal between two stone banks with a tiny sampan.

### DLT-055: `D13_adegan.png`, four turning points (2 x 2, cells 768 x 512)

**Opaque full scenes, no magenta**, same hand as `D12_tamat.png`. Each cell is a complete picture, no border or gap line, important parts inside the blue frame. No blood, no bodies, no recognisable real person.

1. `adegan_z1405`: bright morning, a vast fleet of Chinese treasure ships with ribbed tan sails fills the strait; on the young wooden jetty Melaka officials receive a dignified envoy and chests of silk. 2. `adegan_z1456`: night on a riverbank, hundreds of small lamps tied to the trees make the defenders look like a huge army, Melaka war boats in front, distant enemy lamps turning away. 3. `adegan_z1511`: heavy dusk, a line of western galleons on the horizon, Melaka defenders with shields and bronze cannon ready on the town bridge, families led inland calmly. Tense, before any fighting. 4. `adegan_z1641`: grey dawn beside old weathered stone walls, a Melaka leader and western officers in plain dark coats talk over a map on a barrel, smoke-free, ships waiting offshore.

## DAULAT batch D12: legacy, war and new neighbours (approved 2027-01-02)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-046 | `D12_tamat.png` | `guides/D12_tamat_guide.png` | INTEGRATED (2027-01-02, version 2.2.0) |
| DLT-047 | `D12_peristiwa.png` | `guides/D12_peristiwa_guide.png` | INTEGRATED (2027-01-02, version 2.2.0) |
| DLT-048 | `D12_ikon.png` | `guides/D12_ikon_guide.png` | INTEGRATED (2027-01-02, version 2.2.0) |
| DLT-049 | `D12_utusan.png` | `guides/D12_utusan_guide.png` | INTEGRATED (2027-01-02, version 2.2.0) |
| DLT-050 | `D12_ghali.png` | `guides/D12_ghali_guide.png` | INTEGRATED (2027-01-02, version 2.2.0) |

DLT-041 to DLT-045 passed every check with 0 to 1 px of deviation and are in the game. No revision needed.

Draw in this order. All sheets: exactly 1536 x 1024, opaque, no readable text, no flags, no crosses, crescents, coats of arms or other religious or national symbols. All people are fictional, dignified, covered and modest, never caricature. DLT-048 to DLT-050 use a flat #FF00FF background with clean edges and no magenta, pink or purple on any object.

### DLT-046: `D12_tamat.png`, four ending scenes (2 x 2, cells 768 x 512)

**Opaque full scenes, no magenta**, same hand as `D11_adegan.png`, but grander and warmer: these close the campaign. Each cell is a complete picture, no border or gap line, important parts inside the blue frame.

1. `adegan_w_makmur`: golden morning over a crowded Melaka harbour, jong, lancang and foreign ships together, quay full of bales, jars and traders of many lands. 2. `adegan_w_rakyat`: a great communal feast under palms, three generations of one family in front, stilt houses full of life behind. 3. `adegan_w_ilmu`: courtyard between the three-tier timber mosque and the school, teachers and students of all ages with books, soft light. 4. `adegan_w_pengaruh`: open royal audience hall on the hill, envoys in many styles of dress seated in two rows before a calm ruler seen from a distance, sea beyond.

### DLT-047: `D12_peristiwa.png`, one ending and three event scenes (2 x 2, cells 768 x 512)

Same rules as DLT-046. 1. `adegan_w_daulat`: evening over the stone walls and the fort with bronze cannon, guards at ease, Melaka ships anchored in formation. 2. `adegan_konvoi`: at sea, a trading jong between two approaching raider perahu, a Melaka galley (DLT-050) rowing in to protect it. Tense, before any fighting. 3. `adegan_perang`: night council, the ruler, a naval commander and two officers around a painted sea chart by oil lamps. 4. `adegan_rusuh`: a foreign port town square, a worried crowd around a speaker on a cart, closed stalls. No fire, no violence.

### DLT-048: `D12_ikon.png`, six icons (3 x 2, cells 512 x 512)

Exactly the style, outline and scale of `D11_ikon.png`. Readable at 38 px. 1. `ikon_w_makmur`: merchant scales with gold coins and a small bale. 2. `ikon_w_rakyat`: three simple clay figures of different heights around a rice bowl. 3. `ikon_w_ilmu`: open book on a carved wooden stand with a lit oil lamp. 4. `ikon_w_pengaruh`: gold folded royal headcloth ornament on a small cushion beside a rolled letter. 5. `ikon_w_daulat`: round bronze-studded shield in front of a stone battlement. 6. `ikon_konvoi`: small jong with two smaller boats beside it.

### DLT-049: `D12_utusan.png`, eight new neighbours (4 x 2, cells 384 x 512)

Portrait rules, painter, light and framing exactly as DLT-012 and DLT-027. At least 12 px of magenta above every headdress. Plausible clothing of the 1400s and 1500s.

1. `utus_aceh`: man about 44, tall folded black and gold headcloth, black jacket with gold trim. 2. `utus_brunei`: man about 50, pale gold folded headcloth, ivory jacket, green shoulder cloth. 3. `utus_patani`: woman about 42, court lady of Patani, hair covered by a green silk scarf, gold earrings, green and gold cloth. 4. `utus_champa`: man about 38, wrapped white headcloth, rust-red robe with a patterned sash. 5. `utus_pegu`: man about 55, white cloth tied around a high hair knot, pale orange robe, large earrings. 6. `utus_demak`: man about 36, dark blue patterned headcloth, white shirt, brown checked shoulder cloth. 7. `utus_maluku`: man about 46, dark curly hair, red headcloth, necklace of shells, deep red jacket, a clove branch in hand. 8. `utus_jepun`: merchant about 48, hair tied in a topknot, plain dark grey kimono with a brown coat, calm.

### DLT-050: `D12_ghali.png`, Melaka's war galley (3 x 2, cells 512 x 512)

Same rules, cell order and mirroring as DLT-017 (`D05_penjajap.png`): 1 bow down-right, 2 toward the viewer, 3 right, 4 up-right, 5 away, 6 as cell 1 with both sails furled. Hull, masts, sails, oars and waterline within 4 px of the guide in every cell. No water, wake, splash, shadow or people.

The pride of the fleet: very long low mid-brown hull, **dark red strake** and ochre gunwale, nine slim oars a side held at the same angle, two tilted rectangular woven-mat sails in warm cream with a dark red edge band, thatched stern cabin, three bronze cannon side by side on a low bow platform. Magenta shows cleanly between the oars.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Footprint | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `d_ghali_0` | 0, 0, 512, 512 | 4 x 1 | 2.3 | (256, 380) | (72, 325), (146, 288), (440, 435), (366, 472) | 99, 187, 400, 451 | none |
| 2 | `d_ghali_1` | 512, 0, 1024, 512 | 4 x 1 | 2.3 | (768, 380) | (584, 325), (658, 288), (952, 435), (878, 472) | 691, 171, 845, 479 | none |
| 3 | `d_ghali_7` | 1024, 0, 1536, 512 | 4 x 1 | 2.3 | (1280, 380) | (1096, 325), (1170, 288), (1464, 435), (1390, 472) | 1080, 191, 1480, 417 | none |
| 4 | `d_ghali_6` | 0, 512, 512, 1024 | 4 x 1 | 2.3 | (256, 892) | (72, 837), (146, 800), (440, 947), (366, 984) | 98, 679, 400, 963 | none |
| 5 | `d_ghali_5` | 512, 512, 1024, 1024 | 4 x 1 | 2.3 | (768, 892) | (584, 837), (658, 800), (952, 947), (878, 984) | 691, 659, 845, 991 | none |
| 6 | `d_ghali_gulung` | 1024, 512, 1536, 1024 | 4 x 1 | 2.3 | (1280, 892) | (1096, 837), (1170, 800), (1464, 947), (1390, 984) | 1122, 717, 1424, 963 | none |

## DAULAT batch D11: stone walls, western ships and families (approved 2027-01-02)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-041 | `D11_tembok.png` | `guides/D11_tembok_guide.png` | INTEGRATED (2027-01-02, version 2.1.0) |
| DLT-042 | `D11_galeon.png` | `guides/D11_galeon_guide.png` | INTEGRATED (2027-01-02, version 2.1.0) |
| DLT-043 | `D11_tokoh.png` | `guides/D11_tokoh_guide.png` | INTEGRATED (2027-01-02, version 2.1.0) |
| DLT-044 | `D11_ikon.png` | `guides/D11_ikon_guide.png` | INTEGRATED (2027-01-02, version 2.1.0) |
| DLT-045 | `D11_adegan.png` | `guides/D11_adegan_guide.png` | INTEGRATED (2027-01-02, version 2.1.0) |

DLT-036 to DLT-040 passed every check and are in the game. No revision needed.

Draw in this order. All sheets: exactly 1536 x 1024, opaque, no readable text, no flags, no crosses, crescents, coats of arms or other religious or national symbols. All people are fictional, dignified, covered and modest, never caricature. Every sheet except DLT-045 uses a flat #FF00FF background with clean edges and no magenta, pink or purple on any object.

### DLT-041: `D11_tembok.png`, stone walls, gates and fort (3 x 2, cells 512 x 512)

**Precision sheet, same rules as DLT-004.** Wall ends must stay within 4 px of the red dots and of the object bounds in cells 1 to 5, because the game joins and splits these pieces tile by tile. Coursed warm-grey laterite and stone blocks, darker footing, pale coping, square battlements. The stone texture must run off both cut ends of the wall **without a dark outline or an end cap**, so neighbouring tiles join without a visible seam. No ground, grass, moss hanging outside the wall, or shadow.

1. `d_batu_x` and 2. `d_batu_y`: one straight wall segment in each direction. 3. `d_batub`: corner and end pillar, a little taller, four small corner blocks. 4. `d_pintub_x` and 5. `d_pintub_y`: gate with two thick stone posts, stone lintel and closed iron-strapped timber doors. The doors sit exactly between the posts, because the packer cuts them out for the open gate. 6. `d_kububatu`: square stone bastion, timber door and steps on the front-left, three bronze cannon on the roof pointing outward, a small red-tiled lookout roof at the back. Cell 6 may differ from the guide by up to 20 px.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Footprint | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `d_batu_x` | 0, 0, 512, 512 | 1 x 1 | 5 | (256, 330) | (96, 330), (256, 250), (416, 330), (256, 410) | 138, 67, 374, 389 | wall ends (176, 290) and (336, 370) |
| 2 | `d_batu_y` | 512, 0, 1024, 512 | 1 x 1 | 5 | (768, 330) | (608, 330), (768, 250), (928, 330), (768, 410) | 650, 67, 886, 389 | wall ends (848, 290) and (688, 370) |
| 3 | `d_batub` | 1024, 0, 1536, 512 | 1 x 1 | 5 | (1280, 330) | (1120, 330), (1280, 250), (1440, 330), (1280, 410) | 1183, 31, 1377, 372 | none |
| 4 | `d_pintub_x` | 0, 512, 512, 1024 | 3 x 1 | 3.2 | (256, 842) | (51, 791), (154, 740), (461, 893), (358, 944) | 78, 590, 434, 930 | wall ends (102, 765) and (410, 919) |
| 5 | `d_pintub_y` | 512, 512, 1024, 1024 | 1 x 3 | 3.2 | (768, 842) | (563, 893), (870, 740), (973, 791), (666, 944) | 590, 590, 946, 930 | wall ends (922, 765) and (614, 919) |
| 6 | `d_kububatu` | 1024, 512, 1536, 1024 | 3 x 3 | 2.3 | (1280, 862) | (1059, 862), (1280, 752), (1501, 862), (1280, 972) | 1084, 617, 1476, 960 | entrance (1133, 899) |

### DLT-042: `D11_galeon.png`, western armed merchant ship (3 x 2, cells 512 x 512)

Same rules, cell order and mirroring as DLT-026 (`D08_nau.png`): 1 bow down-right, 2 toward the viewer, 3 right, 4 up-right, 5 away, 6 as cell 1 with all sails furled. Hull, three masts, sails and waterline within 4 px of the guide in every cell. No water, wake, shadow or people.

It must read apart from the nau: longer and lower at the bow, warm mid-brown hull with a **pale yellow strake**, narrow stern with three small windows, five closed gun ports a side with small bronze muzzles, **three masts with two square cream sails each**, a bowsprit. Sails completely plain.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Footprint | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `d_galeon_0` | 0, 0, 512, 512 | 4 x 1 | 2.2 | (256, 385) | (80, 332), (150, 297), (432, 438), (362, 473) | 95, 169, 410, 451 | none |
| 2 | `d_galeon_1` | 512, 0, 1024, 512 | 4 x 1 | 2.2 | (768, 385) | (592, 332), (662, 297), (944, 438), (874, 473) | 704, 161, 832, 478 | none |
| 3 | `d_galeon_7` | 1024, 0, 1536, 512 | 4 x 1 | 2.2 | (1280, 385) | (1104, 332), (1174, 297), (1456, 438), (1386, 473) | 1092, 165, 1495, 402 | none |
| 4 | `d_galeon_6` | 0, 512, 512, 1024 | 4 x 1 | 2.2 | (256, 897) | (80, 844), (150, 809), (432, 950), (362, 985) | 95, 659, 410, 963 | none |
| 5 | `d_galeon_5` | 512, 512, 1024, 1024 | 4 x 1 | 2.2 | (768, 897) | (592, 844), (662, 809), (944, 950), (874, 985) | 704, 644, 832, 990 | none |
| 6 | `d_galeon_gulung` | 1024, 512, 1536, 1024 | 4 x 1 | 2.2 | (1280, 897) | (1104, 844), (1174, 809), (1456, 950), (1386, 985) | 1119, 681, 1434, 963 | none |

### DLT-043: `D11_tokoh.png`, eight portraits (4 x 2, cells 384 x 512)

Portrait rules, painter, light and framing exactly as DLT-012 and DLT-027. At least 12 px of magenta above every headdress. Period clothing, not caricature.

1. `utus_uthman`: Ottoman envoy about 50, large white turban over a small red cap, full grey-brown beard, deep green robe with a plain fur edge. 2. `utus_sepanyol`: Spanish captain about 42, short dark beard, black doublet, small white ruff, flat dark cap. 3. `utus_belanda`: Dutch company merchant about 45, sandy moustache and small beard, tall dark brimmed hat, black coat, flat white collar, closed ledger in hand. 4. `utus_inggeris`: English merchant about 38, clean-shaven, brown wavy hair, brown wool coat, plain linen collar, a folded sample of wool cloth in hand. 5. `pj_diraja`: royal guard about 30, black headcloth with a gold edge, dark green jacket, upright spear with the blade fully inside the cell. 6. `kp_perisik`: spy about 32, plain dark brown hooded shoulder cloth, calm watchful eyes, a small folded letter in hand. 7. `kp_ketuarumah`: head of a village family, about 45, simple checked headcloth, faded blue shirt, warm smile. 8. `kp_warisrumah`: his grown daughter who now leads the house, about 27, plain cream headscarf, rust-brown blouse, confident.

### DLT-044: `D11_ikon.png`, six icons (3 x 2, cells 512 x 512)

Exactly the style, outline and scale of `D10_ikon.png`. Readable at 40 px. 1. `ikon_perisik`: folded letter with a dark hooded cloth and a small lantern. 2. `ikon_keluarga`: small stilt house with two large and two small clay cups in front. 3. `ikon_mahir`: crossed adze and chisel over a wood shaving. 4. `ikon_besi`: iron hoe blade, axe head and two iron bars. 5. `ikon_perak`: pile of plain silver coins with a small open chest. 6. `ikon_kontrak`: rolled paper with a plain red wax seal and a small sack of peppercorns.

### DLT-045: `D11_adegan.png`, four scenes (2 x 2, cells 768 x 512)

**Opaque full scenes, no magenta**, same hand as `D10_adegan.png`. Each cell is a complete picture, no border or gap line, important parts inside the blue frame.

1. `adegan_uthman`: a long galley with plain sails at the Melaka quay, an envoy in a white turban presenting a gunsmith and an open crate of bronze tools. 2. `adegan_barat`: two galleons of the DLT-042 type anchored off the river mouth at dawn, seen from a timber quay with crates. 3. `adegan_perisik`: moonlit lane between stilt houses, a hooded figure passing a folded letter to a boatman. Tense but not violent. 4. `adegan_keluarga`: late afternoon on a stilt-house veranda, grandparents, parents and three children mending a net, sorting rice and laughing.

## DAULAT batch D10: people of the port (approved 2027-01-02)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-036 | `D10_bandar.png` | `guides/D10_bandar_guide.png` | INTEGRATED (2027-01-02, version 2.0.0) |
| DLT-037 | `D10_orang.png` | `guides/D10_orang_guide.png` | INTEGRATED (2027-01-02, version 2.0.0) |
| DLT-038 | `D10_tokoh.png` | `guides/D10_tokoh_guide.png` | INTEGRATED (2027-01-02, version 2.0.0) |
| DLT-039 | `D10_ikon.png` | `guides/D10_ikon_guide.png` | INTEGRATED (2027-01-02, version 2.0.0) |
| DLT-040 | `D10_adegan.png` | `guides/D10_adegan_guide.png` | INTEGRATED (2027-01-02, version 2.0.0) |

DLT-031 to DLT-035 passed every check and are in the game. No revision needed.

Draw in this order. All sheets: exactly 1536 x 1024, opaque, no readable text, no flags, no crosses, crescents, idols or other religious or national symbols. All people are fictional, dignified, covered and modest, never caricature. Every sheet except DLT-040 uses a flat #FF00FF background with clean edges and no magenta, pink or purple on any object.

### DLT-036: `D10_bandar.png`, mosque, school, hall of justice and three merchant quarters (3 x 2, cells 512 x 512)

"Rules for all DLT sheets" apply. Same painter as `D01_kerja.png` and `D02_pelabuhan.png`. Keep roof masses, width and ground contact within 20 px of the object bounds. No people, no water, no shadow, no grass.

1. `d_masjid`: large timber mosque of the 1400s, **three stacked square pyramid roofs** in red-brown shingles with clear gaps between tiers, a plain carved wooden finial, low stone base, carved shutters, a water jar. No dome, no minaret, no crescent. 2. `d_madrasah`: raised timber school, tall thatched main roof and lower front roof over an open veranda with low reading desks and plain books, central steps. 3. `d_pengadilan`: Balai Temenggung, raised dark-timber hall, broad thatched roof, open front gallery with rail, red shutters, a large bronze gong on a stand at the right front. No prison, no weapons. 4. `d_kgjawa`: Javanese merchant compound, house with a wide low roof rising to a steep centre in terracotta tiles, small thatched forge shed with an anvil, teak log and plank stack, short fence. 5. `d_kggujarat`: Gujarati merchant house, pale lime-plastered warehouse with arched openings, blue shutters, a small tiled upper room, a cream cloth awning over rolls of indigo, red and ochre cotton, two cloth bales. 6. `d_kgcina`: Chinese merchant house, grey-tiled gently curved roof ridge, cream walls, red pillars and doors, small side shelter, blue-and-white jars and one crate. Cells 4 to 6 keep a thin packed-earth yard inside the footprint.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Footprint | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `d_masjid` | 0, 0, 512, 512 | 3 x 3 | 2.3 | (256, 350) | (35, 350), (256, 240), (477, 350), (256, 460) | 57, 128, 458, 444 | entrance (146, 405) |
| 2 | `d_madrasah` | 512, 0, 1024, 512 | 2 x 2 | 3.2 | (768, 355) | (563, 355), (768, 253), (973, 355), (768, 457) | 579, 99, 960, 429 | entrance (666, 406) |
| 3 | `d_pengadilan` | 1024, 0, 1536, 512 | 2 x 2 | 3.2 | (1280, 355) | (1075, 355), (1280, 253), (1485, 355), (1280, 457) | 1097, 137, 1469, 437 | entrance (1178, 406) |
| 4 | `d_kgjawa` | 0, 512, 512, 1024 | 3 x 3 | 2.3 | (256, 862) | (35, 862), (256, 752), (477, 862), (256, 972) | 56, 691, 456, 963 | none |
| 5 | `d_kggujarat` | 512, 512, 1024, 1024 | 3 x 3 | 2.3 | (768, 862) | (547, 862), (768, 752), (989, 862), (768, 972) | 568, 631, 968, 963 | none |
| 6 | `d_kgcina` | 1024, 512, 1536, 1024 | 3 x 3 | 2.3 | (1280, 862) | (1059, 862), (1280, 752), (1501, 862), (1280, 972) | 1080, 658, 1480, 963 | none |

### DLT-037: `D10_orang.png`, procession and townspeople (6 columns x 4 rows, cells 256 x 256)

Same style, directions, frame logic and cell order as DLT-032 (`D09_orang.png`). Feet on the blue anchor, body height within 10% of the mannequin, at least 6 px inside the cell.

Columns: 1 `gendang` drummer, dark red headcloth, yellow-brown shirt, a long two-headed drum across the waist. 2 `bunga` woman in a green top and long ochre skirt, carrying a tall pole of paper flower sprays in yellow, red and white. The pole may rise up to 35 px above the mannequin. 3 `tari` dancer, woman in a deep red top and gold-brown long skirt, arms gracefully raised to shoulder height. 4 `pengawal` palace guard, black headcloth with a gold edge, dark green jacket, upright spear, calm. 5 `pelajar` student about 15, plain white headcloth, cream shirt, checked sarong, one book held at the chest. 6 `saudagar` foreign merchant, cream turban, long blue robe, a roll of cloth under one arm.

Rows: 1 toward the **lower right**, seen from the front, feet together. 2 same, mid-step. 3 toward the **upper right**, seen from behind, feet together. 4 same, mid-step. The two frames show the same person with only limbs moving.

### DLT-038: `D10_tokoh.png`, six portraits (4 x 2, cells 384 x 512, **cells 7 and 8 stay empty #FF00FF**)

Portrait rules, painter, light and framing exactly as DLT-012 and DLT-027. At least 12 px of magenta above every headdress.

1. `kp_kgjawa`: head of the Javanese quarter, man about 50, patterned brown headcloth, dark brown jacket, kind tired eyes. 2. `kp_kggujarat`: head of the Gujarati quarter, man about 46, neat black beard, white turban, ivory robe, small wooden abacus in hand. 3. `kp_kgcina`: head of the Chinese quarter, man about 52, thin grey beard, plain black cloth cap, dark blue robe, small porcelain cup in hand. 4. `kp_penjaga`: night watchman about 35, dark headcloth, brown jacket, holding a small oil lantern with a solid small flame, no glow. 5. `kp_guru`: teacher about 60, white beard, white headcloth, grey-green robe, closed book in hand. 6. `kp_ibupasar`: market woman about 48, brick-red headcloth, ochre top, wooden hand scales.

### DLT-039: `D10_ikon.png`, six icons (3 x 2, cells 512 x 512)

Exactly the style, outline and scale of `D09_ikon.png`. Readable at 40 px.

1. `ikon_kanun`: thick closed law book with a plain wooden cover, and a balance scale. 2. `ikon_ubat`: open book with a leaf drawing and a small medicine jar. 3. `ikon_layar`: brass star-navigation disc and a small sail. 4. `ikon_kira`: wooden abacus and three gold coins. 5. `ikon_hikayat`: rolled manuscript, reed pen and ink pot. Writing may appear only as soft unreadable strokes. 6. `ikon_ramai`: long drum with a spray of yellow and red paper flowers.

### DLT-040: `D10_adegan.png`, four scenes (2 x 2, cells 768 x 512)

**Opaque full scenes, no magenta**, same hand as `D09_adegan.png`. Each cell is a complete picture, no border or gap line, important parts inside the blue frame.

1. `adegan_kampung`: morning at the port, a merchant elder and a Melaka official measuring an empty plot with a rope, shop houses and a pale warehouse behind, ships far away. 2. `adegan_pengadilan`: open timber hall, a calm Temenggung in dark headcloth seated on a low platform, two people stating their cases on either side, a scribe. No punishment, no weapons drawn. 3. `adegan_madrasah`: shaded veranda, an older teacher and five students around low desks with books, garden light. 4. `adegan_ramai`: early evening procession through the thatched town, drums, tall flower poles, children watching, many small oil lamps.

## DAULAT batch D09: the living town (approved 2027-01-02)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-031 | `D09_hidup.png` | `guides/D09_hidup_guide.png` | INTEGRATED (2027-01-02, version 1.9.0) |
| DLT-032 | `D09_orang.png` | `guides/D09_orang_guide.png` | INTEGRATED (2027-01-02, version 1.9.0) |
| DLT-033 | `D09_haiwan.png` | `guides/D09_haiwan_guide.png` | INTEGRATED (2027-01-02, version 1.9.0) |
| DLT-034 | `D09_ikon.png` | `guides/D09_ikon_guide.png` | INTEGRATED (2027-01-02, version 1.9.0) |
| DLT-035 | `D09_adegan.png` | `guides/D09_adegan_guide.png` | INTEGRATED (2027-01-02, version 1.9.0) |

DLT-026 to DLT-030 passed every check and are in the game. No revision needed.

Draw in this order. All sheets: exactly 1536 x 1024, opaque, no text, no flags, no religious or national symbols. All people are fictional, covered and modest. Every sheet except DLT-035 uses a flat #FF00FF background with clean edges and no magenta, pink or purple on any object.

### DLT-031: `D09_hidup.png`, small village objects (3 x 2, cells 512 x 512)

"Rules for all DLT sheets" apply: same painter, thatch and timber as `D01_rumah.png` and `D01_kerja.png`, true 2:1 isometric, sun from the upper left, no ground, grass, water or shadow. Keep position, size and ground contact within 20 px of the object bounds. In the game they are only 30 to 60 px tall, so use strong shapes and few thin lines. Nothing thinner than 5 px.

1. `d_perigi`: round stone village well, two posts, small thatched roof, rope and bucket, one wooden pail in front. 2. `d_ampaian`: bamboo laundry line, four plain cloths in cream, brick red and ochre, one basket. 3. `d_jala`: fishing net hung to dry on a bamboo frame, two fish baskets. Magenta shows cleanly through the large mesh holes. 4. `d_wakaf`: small open rest shelter, low raised plank floor, one bench, thatched roof. 5. `d_pelita`: bamboo torch post, small clay oil bowl with a small orange flame, stone foot. No glow or light halo, the game adds the light. 6. `d_rosak`: low heap of fallen thatch, broken bamboo and two planks, drawn in front of a damaged building. No fire, no smoke.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Footprint | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `d_perigi` | 0, 0, 512, 512 | 1 x 1 | 5 | (256, 390) | (96, 390), (256, 310), (416, 390), (256, 470) | 124, 133, 388, 459 | none |
| 2 | `d_ampaian` | 512, 0, 1024, 512 | 1 x 1 | 5 | (768, 390) | (608, 390), (768, 310), (928, 390), (768, 470) | 677, 229, 850, 449 | none |
| 3 | `d_jala` | 1024, 0, 1536, 512 | 1 x 1 | 5 | (1280, 390) | (1120, 390), (1280, 310), (1440, 390), (1280, 470) | 1172, 206, 1359, 438 | none |
| 4 | `d_wakaf` | 0, 512, 512, 1024 | 1 x 1 | 5 | (256, 902) | (96, 902), (256, 822), (416, 902), (256, 982) | 101, 653, 411, 959 | none |
| 5 | `d_pelita` | 512, 512, 1024, 1024 | 1 x 1 | 5 | (768, 902) | (608, 902), (768, 822), (928, 902), (768, 982) | 739, 710, 799, 916 | none |
| 6 | `d_rosak` | 1024, 512, 1536, 1024 | 1 x 1 | 5 | (1280, 902) | (1120, 902), (1280, 822), (1440, 902), (1280, 982) | 1161, 825, 1361, 942 | none |

### DLT-032: `D09_orang.png`, townspeople (6 columns x 4 rows, cells 256 x 256)

Same style, directions, frame logic and cell order as DLT-021 (`D06_pasukan.png`). Feet on the blue anchor. Head and body height within 10% of the mannequin. Simple silhouettes that read at 30 px.

Columns: 1 `budak` boy about 8, short brown trousers, cream shirt, running happily. 2 `dara` girl about 8, hair tied in a bun, green shirt and long ochre skirt, running happily. Columns 1 and 2 are smaller, follow their smaller mannequin. 3 `kuli` porter, brown headcloth, a carrying pole over one shoulder with a basket at each end. 4 `payung` woman in a long indigo skirt and cream top, holding one large banana leaf over her head against rain. The leaf may rise up to 35 px above the mannequin. 5 `baldi` man in rolled-up brown trousers and grey shirt, carrying a wooden water bucket with both hands. 6 `tabib` healer, white headcloth, cream robe, small herb basket on one arm.

Rows: 1 toward the **lower right**, seen from the front, feet together. 2 same, mid-step. 3 toward the **upper right**, seen from behind, feet together. 4 same, mid-step. Rows 1 and 2 are the same person with only legs and arms moving, and so are rows 3 and 4. Everything stays at least 6 px inside its cell.

Cell for column c and row r (both from 0): x = 256c to 256c + 256, y = 256r to 256r + 256. Sprite order is in `guides/D09_orang.json`.

### DLT-033: `D09_haiwan.png`, working animals (4 x 2, cells 384 x 512)

Same directions and frame logic as DLT-022 (`D06_berat.png`): in each row, cells 1 and 2 face the lower right (still, then mid-step), cells 3 and 4 face the upper right from behind (still, then mid-step). Hooves and feet on the blue anchor.

Row 1, `kerbau`: dark grey-brown water buffalo with wide curved horns, a simple wooden yoke and a rope, calm, no cart, no rider. Row 2, `gajahkayu`: Asian elephant for timber work, short tusks, plain brown blanket, holding **one** log in the trunk, a handler in a cream shirt and brown headcloth sitting behind the head. It must look different from the red-cloth war elephant. Healthy animals, no wounds, no chains.

### DLT-034: `D09_ikon.png`, six weather icons (3 x 2, cells 512 x 512)

Exactly the style, outline and scale of `D02_ikon.png` and `D08_ikon.png`. Readable at 40 px. Solid painted shapes, no soft glow.

1. `ikon_hujan`: rain cloud with five large drops. 2. `ikon_ribut`: dark cloud, curled wind and one bent palm. 3. `ikon_banjir`: stilt house standing in brown water. 4. `ikon_kemarau`: hot sun above cracked earth with one dry rice stalk. 5. `ikon_api`: thatched roof with a strong orange flame. 6. `ikon_demam`: clay medicine bowl with steam, mortar and green herbs. No modern medical signs, crosses or crescents.

### DLT-035: `D09_adegan.png`, four event scenes (2 x 2, cells 768 x 512)

**Opaque full scenes, no magenta**, same hand as `D07_adegan.png` and `D08_adegan.png`. Each cell is a complete picture with its own edges, no border or gap line. Keep everything important inside the blue frame. The buildings match the thatched town in `D01_rumah.png`. Nobody is hurt or dead, no panic faces in close-up.

1. `adegan_banjir`: brown river water around stilt houses, heavy clouds, a family moving rice sacks on a bamboo raft. 2. `adegan_api`: dusk, one thatched roof burning, a line of townspeople passing wooden buckets from a stone well. 3. `adegan_kemarau`: cracked pale rice field under a hot hazy sky, farmers digging a narrow water channel, dry palms. 4. `adegan_demam`: shaded house veranda in soft morning light, a healer in a white headcloth preparing herbs beside two resting people under blankets, a relative bringing water.

## DAULAT batch D08: across the ocean (approved 2027-01-02)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-026 | `D08_nau.png` | `guides/D08_nau_guide.png` | INTEGRATED (2027-01-02, version 1.8.0) |
| DLT-027 | `D08_utusan.png` | `guides/D08_utusan_guide.png` | INTEGRATED (2027-01-02, version 1.8.0) |
| DLT-028 | `D08_bandar.png` | `guides/D08_bandar_guide.png` | INTEGRATED (2027-01-02, version 1.8.0) |
| DLT-029 | `D08_ikon.png` | `guides/D08_ikon_guide.png` | INTEGRATED (2027-01-02, version 1.8.0) |
| DLT-030 | `D08_adegan.png` | `guides/D08_adegan_guide.png` | INTEGRATED (2027-01-02, version 1.8.0) |

Draw in this order. All sheets: exactly 1536 x 1024, opaque, no text, no flags, no crosses, crescents, coats of arms or other religious or national symbols. All people are fictional. Every sheet except DLT-030 uses a flat #FF00FF background with clean edges and no pink or purple.

### DLT-026: `D08_nau.png`, the Feringgi ship (3 x 2)

Same rules, cell order and mirroring as DLT-013: 1 bow down-right, 2 toward the viewer, 3 right, 4 up-right, 5 away, 6 as cell 1 with all sails furled. Hull, castles, three masts and waterline within 4 px of the guide. No water, wake, shadow or people.

It must look foreign beside every Melaka ship: a tall, heavy, rounded dark-tarred hull, high stern castle with two levels, smaller bow castle, a bowsprit, two **square** plain cream sails on the fore and main masts and one triangular sail at the stern. Three closed gun ports a side with small bronze muzzles. Sails completely plain. No gold gunwale, no green or red strake, no woven-mat sails.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Length guide | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `d_nau_0` | 0, 0, 512, 512 | 4 x 1 | 2.3 | (256, 390) | (72, 335), (146, 298), (440, 445), (366, 482) | 89, 146, 411, 455 | none |
| 2 | `d_nau_1` | 512, 0, 1024, 512 | 4 x 1 | 2.3 | (768, 390) | (584, 335), (658, 298), (952, 445), (878, 482) | 695, 123, 841, 482 | none |
| 3 | `d_nau_7` | 1024, 0, 1536, 512 | 4 x 1 | 2.3 | (1280, 390) | (1096, 335), (1170, 298), (1464, 445), (1390, 482) | 1094, 158, 1497, 409 | none |
| 4 | `d_nau_6` | 0, 512, 512, 1024 | 4 x 1 | 2.3 | (256, 902) | (72, 847), (146, 810), (440, 957), (366, 994) | 89, 675, 411, 967 | none |
| 5 | `d_nau_5` | 512, 512, 1024, 1024 | 4 x 1 | 2.3 | (768, 902) | (584, 847), (658, 810), (952, 957), (878, 994) | 695, 660, 841, 994 | none |
| 6 | `d_nau_gulung` | 1024, 512, 1536, 1024 | 4 x 1 | 2.3 | (1280, 902) | (1096, 847), (1170, 810), (1464, 957), (1390, 994) | 1113, 671, 1435, 967 | none |

### DLT-027: `D08_utusan.png`, people from across the ocean (4 x 2, cells 384 x 512)

Portrait rules, painter, light and framing exactly as DLT-012 and DLT-014. Dignified, calm, covered and modest. At least 12 px of magenta above every headdress. Period clothing, not caricature, and no weapon in hand.

1. `kp_feringgi`: sea captain about 45, pale weathered face, short brown beard, dark wool doublet with a plain white collar, flat dark cap. 2. `kp_jurubahasa`: interpreter about 35, local man, grey headcloth, plain cream robe, writing board and reed pen held at the chest. 3. `kp_nakhoda`: Melaka jong master about 50, sun-dark, white moustache, deep blue headcloth, brown jacket, brass compass bowl in one hand. 4. `utus_makassar`: man about 40, tall folded dark red headcloth, checked red and black cloth over the shoulder. 5. `utus_benggala`: woman merchant about 38, fine white muslin veil over dark hair, green dress, silver necklace. 6. `utus_kalikut`: man about 48, trimmed black beard, cream turban, white cotton shawl with a narrow gold edge, pearl earring. 7. `utus_kambay`: Arab perfume merchant about 55, grey beard, white turban, sand-coloured robe, small glass vial in hand. 8. `utus_guangzhou`: port official about 42, thin moustache, black gauze cap, plain teal robe with a round collar.

### DLT-028: `D08_bandar.png`, far ports (3 x 2, cells 512 x 512)

Same model-town rules as DLT-024: compact isometric diorama on a clean-edged piece of ground, at least 20 px of magenta on every side, no people, recognisable at 90 px.

1. `kt_cina`: grey-tiled curved-roof customs hall, red pillars, stone quay, a small garden wall. 2. `kt_makassar`: tall stilt houses with steep crossed-end gables, spice sacks drying on mats, palm grove. 3. `kt_benggala`: brick hall with a gently curved roof, weaving sheds with long white cloth drying, river bank. 4. `kt_kalikut`: whitewashed warehouses with red-brown tiled roofs, pepper heaps, coconut palms, sandy beach. 5. `kt_kambay`: sandstone trading hall with carved balconies, rows of cloth bales, a stepped water tank. 6. `kt_feringgi`: a small square fort of rough stone with one low round corner tower, a timber gate, two bronze cannon and a plain warehouse, beside a palm.

### DLT-029: `D08_ikon.png`, six icons (3 x 2, cells 512 x 512)

Exactly the style, outline and scale of `D02_ikon.png` and `D07_ikon.png`, readable at 40 px.

1. `ikon_wangian`: two small glass perfume flasks with a dish of resin. 2. `ikon_permata`: open pouch of cut red, blue and green gems. 3. `ikon_muslin`: folded stack of very fine white cloth with a thin gold edge. 4. `ikon_meriam`: bronze cannon on a simple timber carriage with three iron balls. 5. `ikon_pangkalan`: small timber warehouse with a jetty and two bales. 6. `ikon_pengaruh`: brass compass bowl on a rolled sea chart with plain coastline lines and no writing.

### DLT-030: `D08_adegan.png`, four panel scenes (2 x 2, cells 768 x 512)

Same rules as DLT-023: **no magenta**, each cell a complete scene to every edge, no border, important things inside the blue frame, readable at 360 x 200 px, no people in close-up.

1. `adegan_ribut`: our three-masted jong with woven-mat sails leaning through steep dark green waves, heavy rain cloud on one side and a band of light on the horizon. Dramatic but not sinking. 2. `adegan_pelabuhan`: a busy foreign harbour at golden hour: warehouses and a stone quay on the left, our jong with sails furled moored on the right, bales and jars on the quay. 3. `adegan_feringgi`: the tall dark ship from DLT-026 with plain cream square sails anchored off Melaka beach, seen past a timber jetty with a chest, folded cloth and a small bronze cannon as gifts. Uneasy late light. 4. `adegan_gudang`: inside a timber warehouse: shelves and mats with silk rolls, blue and white porcelain, clove baskets and perfume jars, sun through slats, the middle of the floor clear.

## DAULAT batch D07: expeditions and provinces (approved 2027-01-02)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-023 | `D07_adegan.png` | `guides/D07_adegan_guide.png` | INTEGRATED (2027-01-02, version 1.7.0) |
| DLT-024 | `D07_bandar.png` | `guides/D07_bandar_guide.png` | INTEGRATED (2027-01-02, version 1.7.0) |
| DLT-025 | `D07_ikon.png` | `guides/D07_ikon_guide.png` | INTEGRATED (2027-01-02, version 1.7.0) |

Draw in this order. All sheets: exactly 1536 x 1024, opaque, no text, no flags or banners with symbols, no logos. Everything is a fictional game scenario set around 1400 to 1450. Buildings are timber, bamboo, thatch, packed earth and a little rough stone. No European castles, brick battlements, domes or modern objects.

### DLT-023: `D07_adegan.png`, four panel scenes (2 x 2, cells 768 x 512)

**This sheet has no magenta.** Each cell is a complete painted scene that fills its cell to all four edges, same hand-painted style, warm light and palette as the game buildings, seen from a raised viewpoint like an illustration. Scenes meet exactly at x = 768 and y = 512 with no border, gap or frame. The guide shows the horizon and where the main shapes go. Phones crop the top and bottom, so keep everything important inside the blue frame. Must read clearly at 360 x 200 px. No people in close-up. Tiny distant figures are fine, but no fighting, injuries, bodies or blood.

1. `adegan_kepung`, 0,0,768,512: a river-mouth town behind an intact palisade of sharpened logs with two timber watchtowers and a closed gate, thatched roofs and palms behind. In the near foreground, our camp on the river bank: two cloth shelters, shields, spear rack and a small bronze lela on a sledge. Early morning. 2. `adegan_pecah`, 768,0,1536,512: the same town, same viewpoint, with a wide gap broken in the middle of the palisade, splintered logs, drifting smoke, one small fire. Late afternoon. 3. `adegan_bantu`, 0,512,768,1024: a friendly port town on the left with its gate shut, the besiegers' tents and cooking smoke on the right, and our boats with red-brown sails arriving at the beach between them. Hopeful golden light. 4. `adegan_damai`, 768,512,1536,1024: an open timber audience hall with carved posts and a thatched roof, woven mats, a low brass tray set with betel and a folded letter in the middle, calm river behind. Nobody in the room. Soft noon light.

### DLT-024: `D07_bandar.png`, four neighbouring ports (2 x 2, cells 768 x 512)

Flat #FF00FF background. Each is a small isometric model town on an island-like piece of ground, same camera angle and light (upper left) as `D01_istana.png`. Fill 75 to 92% of the grey box, whole model inside it, at least 20 px of magenta on every side. No water or shadow spilling into the magenta: the ground ends in a clean edge. No people, animals or flags. Each must be recognisable at 90 px wide, so give each one strong shape and colour.

1. `kt_pasai`: port with a timber mosque with a two-tier square pyramid thatch roof (no dome, no crescent), pepper vines on poles, a short jetty. 2. `kt_kedah`: wide green and golden rice terraces, a raised hall, a low hill behind. 3. `kt_pahang`: deep forest on both sides of a small river village, stacked logs and rattan, a gold-panning trough. 4. `kt_palembang`: houses on floating rafts and tall stilts around a timber hall with a red-brown tiled roof. The water is a small fixed patch inside the model.

### DLT-025: `D07_ikon.png`, six icons (3 x 2, cells 512 x 512)

Flat #FF00FF background. Exactly the style, outline and scale of `D02_ikon.png`. One compact object group per cell, readable at 44 px, at least 30 px of magenta on every side.

1. `ikon_bekal`: rice sack, water jar and dried fish. 2. `ikon_semangat`: a round hide war drum with two sticks. 3. `ikon_ufti`: an open small chest of silver and tin ingots on a folded cloth. 4. `ikon_naung`: a court umbrella (plain yellow cloth, no symbols) over a small carved wooden seat. 5. `ikon_rampas`: a tied bundle of goods with a brass jar and a rolled cloth. 6. `ikon_ampun`: a sheathed keris laid across a folded white cloth with a jasmine garland.

## DAULAT batch D06: defending Melaka on land (approved 2027-01-02)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-018 | `D05_ketua.png`, **cell 3 only** | `guides/D05_ketua_guide.png` | INTEGRATED, cell 3 corrected (2027-01-02, version 1.6.0) |
| DLT-020 | `D06_kubu.png` | `guides/D06_kubu_guide.png` | INTEGRATED (2027-01-02, version 1.6.0) |
| DLT-021 | `D06_pasukan.png` | `guides/D06_pasukan_guide.png` | INTEGRATED (2027-01-02, version 1.6.0) |
| DLT-022 | `D06_berat.png` | `guides/D06_berat_guide.png` | INTEGRATED (2027-01-02, version 1.6.0) |

All sheets: exactly 1536 x 1024, opaque, flat #FF00FF background, no text, no flags, nothing crossing a cell edge, no flat single-colour patches, no pink or purple.

### DLT-018 revision: `D05_ketua.png`, cell 3 (`kp_teluk`), bounds 768, 0, 1152, 512

The front of the indigo jacket has a modern **metal zipper**, from about (1004, 300) at the collar down to (1022, 418) at the waist, with a pull tab near (1006, 318). Repaint that strip as a plain overlapping cloth front with a narrow woven edge, or two small cloth ties. No zip, teeth, pull tab or metal buttons. Keep her face, headcloth, earrings, pose, size and position, and leave the other seven cells pixel for pixel as they are.

### DLT-020: `D06_kubu.png`, land defence buildings (2 x 2)

Same painter, light, palette and thatch as `D01_kota.png` and `D01_istana.png`. Follow the guide shapes, white footprint and blue anchor. No soft ground shadow outside the footprint. No people or animals.

1. `d_berek`, warrior barracks: long raised timber hall, plank walls, row of small windows, thatched roof, open veranda, with a swept earth yard in front holding a rack of spears and two straw training dummies. 2. `d_gelanggang`, silat ground: packed earth court, low bamboo fence, open thatched pavilion at the back, two straw dummies, a small gong hung in the pavilion. Leave the middle of the court empty. 3. `d_kandang`, elephant stable: very sturdy round log posts, heavy log rails, high thatched roof over the back half, hay pile and a wooden water trough. No elephant. 4. `d_puing`, broken palisade on one tile: snapped and splintered sharpened logs, torn rope, scattered chips on trampled earth. Same log colour as `d_pagar_x` in D01_kota. No fire or smoke.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Footprint | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `d_berek` | 0, 0, 768, 512 | 3 x 3 | 2.9 | (384, 330) | (106, 330), (384, 191), (662, 330), (384, 469) | 123, 23, 661, 461 | entrance (245, 400) |
| 2 | `d_gelanggang` | 768, 0, 1536, 512 | 3 x 3 | 2.9 | (1152, 320) | (874, 320), (1152, 181), (1430, 320), (1152, 459) | 900, 57, 1416, 447 | none |
| 3 | `d_kandang` | 0, 512, 768, 1024 | 3 x 3 | 2.7 | (384, 862) | (125, 862), (384, 732), (643, 862), (384, 992) | 137, 552, 641, 985 | none |
| 4 | `d_puing` | 768, 512, 1536, 1024 | 1 x 1 | 5 | (1152, 842) | (992, 842), (1152, 762), (1312, 842), (1152, 922) | 1005, 713, 1300, 916 | none |

### DLT-021: `D06_pasukan.png`, walking warriors (6 columns x 4 rows, cells 256 x 256)

Tiny map figures, drawn in the game about 17 world units tall (40 to 60 px on a phone). **Strong simple silhouettes and clear colour blocks matter more than detail.** Same painted style as the buildings. Feet on the blue anchor, height within 10% of the guide mannequin. Weapons may reach past the mannequin but must stay at least 6 px inside the cell.

Columns: 1 `keris` hulubalang (dark red headcloth, quilted brown vest, keris in hand, small round shield). 2 `lembing` (brown headcloth, long spear, tall wooden shield). 3 `panah` (green headcloth and shirt, bow). 4 `perompak` raider (rust headcloth, bare forearms, dark vest, short broad blade). 5 `pemanah` raider archer (grey headcloth, dark clothes, bow). 6 `hulu` enemy kingdom warrior (indigo and white clothes, metal-studded round shield, spear).

Rows: 1 walking toward the **lower right**, seen from the front, feet together. 2 same direction, mid-step. 3 walking toward the **upper right**, seen from behind, feet together. 4 same direction, mid-step. The green line in each cell shows the direction. Rows 1 and 2 must be the same person with only legs and arms moving, and so must rows 3 and 4. The game mirrors these for the other two directions. Melaka's units (columns 1 to 3) use warm red, brown and green. Enemies (columns 4 to 6) use darker, colder tones, so the sides read apart at a glance. Nobody is hurt, no blood.

Cell for column c and row r (both from 0): x = 256c to 256c + 256, y = 256r to 256r + 256. Sprite order left to right, then top to bottom, as in `guides/D06_pasukan.json`.

### DLT-022: `D06_berat.png`, heavy units (4 x 2, cells 384 x 512)

Same style, directions and frame logic as DLT-021: in each row, cells 1 and 2 face the lower right (still, then mid-step), cells 3 and 4 face the upper right from behind (still, then mid-step). Feet or sledge base on the blue anchor.

Row 1, `lela`: small bronze swivel gun on a low wooden sledge, pulled by one gunner with a grey headcloth and leather apron. Cells 2 and 4 show him mid-step. No wheels and no smoke. Row 2, `gajah`: Asian war elephant with short tusks, a red and brown woven cloth on its back, and a handler with a cream headcloth sitting behind the head. Calm and healthy, no armour plates, no tower, no wounds. Cells 2 and 4 show the walking step.

## DAULAT batch D05: war at sea and the first warriors (approved 2027-01-02)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-017 | `D05_penjajap.png` | `guides/D05_penjajap_guide.png` | INTEGRATED (2027-01-02, version 1.5.0) |
| DLT-018 | `D05_ketua.png` | `guides/D05_ketua_guide.png` | INTEGRATED, cell 3 corrected (2027-01-02, version 1.6.0) |
| DLT-019 | `D05_kesan.png` | `guides/D05_kesan_guide.png` | INTEGRATED (2027-01-02, version 1.5.0) |

Draw in this order. All sheets: exactly 1536 x 1024, opaque, flat #FF00FF background, no text, no flags, nothing crossing a cell edge, no flat single-colour patches.

### DLT-017: `D05_penjajap.png`, Melaka's warship (3 x 2)

Same rules, cell order and mirroring as DLT-007, DLT-013 and DLT-016. Hull, both masts, both sails, stern cabin and waterline within 4 px of the guide in every cell. No water, wake, splash, shadow, people or oars.

It must read as the navy beside the lancang (red strake) and the raiders (dark hull, one sail): long clean mid-brown hull with a **dark green strake** and a thin brass-coloured gunwale, two tilted rectangular mat sails in pale cream with a dark green edge band, a low stern cabin with a plank roof, short upright timber shields along both sides, and two small bronze lela swivel guns at the bow. No gun ports, carriages, square European rigging or figurehead. Cell 6 has both sails furled.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Length guide | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `d_penjajap_0` | 0, 0, 512, 512 | 4 x 1 | 2.5 | (256, 395) | (56, 335), (136, 295), (456, 455), (376, 495) | 115, 193, 392, 462 | none |
| 2 | `d_penjajap_1` | 512, 0, 1024, 512 | 4 x 1 | 2.5 | (768, 395) | (568, 335), (648, 295), (968, 455), (888, 495) | 723, 176, 813, 489 | none |
| 3 | `d_penjajap_7` | 1024, 0, 1536, 512 | 4 x 1 | 2.5 | (1280, 395) | (1080, 335), (1160, 295), (1480, 455), (1400, 495) | 1090, 197, 1470, 407 | none |
| 4 | `d_penjajap_6` | 0, 512, 512, 1024 | 4 x 1 | 2.5 | (256, 907) | (56, 847), (136, 807), (456, 967), (376, 1007) | 115, 686, 392, 974 | none |
| 5 | `d_penjajap_5` | 512, 512, 1024, 1024 | 4 x 1 | 2.5 | (768, 907) | (568, 847), (648, 807), (968, 967), (888, 1007) | 723, 665, 813, 1001 | none |
| 6 | `d_penjajap_gulung` | 1024, 512, 1536, 1024 | 4 x 1 | 2.5 | (1280, 907) | (1080, 847), (1160, 807), (1480, 967), (1400, 1007) | 1139, 724, 1416, 974 | none |

### DLT-018: `D05_ketua.png`, three raider captains and five warriors (4 x 2, cells 384 x 512)

Portrait rules, painter, light and framing are exactly those of DLT-014. Fictional people only. At least 12 px of magenta above every headdress. Everyone covered and modest. No blood, wounds, skulls, eye patches, hooks or European pirate clichés. No royal yellow. Must read at 44 px wide.

1. `kp_karang`, Nakhoda Karang: man about 45, broad, heavy black beard, rust-red headcloth, sleeveless dark jacket over a grey shirt, confident. 2. `kp_bakau`, Awang Bakau: man about 35, lean, sly half smile, thin moustache, mud-green headcloth, brown shoulder cloth. 3. `kp_teluk`, Cik Dayang Teluk: woman about 40, calm sharp gaze, hair tied back under an indigo headcloth, dark indigo jacket, silver earrings. 4. `pj_keris`: hulubalang about 30, dark red headcloth, quilted brown vest, sheathed keris at the waist. 5. `pj_lembing`: spearman about 26, plain brown headcloth, upright spear beside the shoulder, blade fully inside the cell. 6. `pj_panah`: archer about 24, green headcloth, bow on the back, quiver. 7. `pj_lela`: gunner about 38, soot-marked face, grey headcloth, leather apron, small powder horn. 8. `pj_gajah`: elephant handler about 42, cream headcloth, ochre shirt, short wooden goad resting on the shoulder. People only, no animal.

### DLT-019: `D05_kesan.png`, battle effects (4 x 2, cells 384 x 512)

Small painted effects drawn over the map at 30 to 90 px wide. **Opaque painted shapes with crisp edges**, the same hand-painted style as the buildings. No soft transparency, glow or blur into the magenta, because semi-transparent pixels turn pink. No magenta, pink or purple tones. Centre each effect in the grey box, base at the lower edge, filling 60 to 90% of the box.

1. `ks_percik`: small water splash, white and turquoise droplets. 2. `ks_percik_besar`: tall splash from a cannon shot. 3. `ks_asap_kecil`: small rounded puff of warm grey smoke. 4. `ks_asap_besar`: larger billow, three or four lobes. 5. `ks_api_kecil`: small flame, orange and yellow. 6. `ks_api_besar`: wide fire for a burning roof or deck, a little dark smoke at the tips. 7. `ks_serpihan`: burst of broken timber splinters and planks. 8. `ks_panah`: three arrows flying together to the lower right, parallel, about 30 degrees below horizontal.

## DAULAT batch D04: palace and strait (approved 2027-01-01)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-014 | `D04_pembesar.png` | `guides/D04_pembesar_guide.png` | INTEGRATED (2027-01-02, version 1.4.0) |
| DLT-015 | `D04_keluarga.png` | `guides/D04_keluarga_guide.png` | INTEGRATED (2027-01-02, version 1.4.0) |
| DLT-016 | `D04_lanun.png` | `guides/D04_lanun_guide.png` | INTEGRATED (2027-01-02, version 1.4.0) |

DLT-014 to DLT-016 passed every check and are in the game. No revision needed. DLT-010 to DLT-013 need no repaint either. Three notes for next time:

- Charts: flat single-colour strips were left where the guide lanes crossed the coast (for example `D03_carta_selat.png` around (510-620, 262-352), (678-722, 347-395) and (743-795, 625-665); `D03_carta_lautan.png` around (878-893, 397-440) and (987-1012, 825-847)). The packer now repaints them as sea with an inked edge. Never leave flat fills over painted texture.
- `D03_utusan.png` cell 6: the top of the hat is cut flat. Keep every headdress complete, with at least 12 px of magenta above it.
- The jong matched its guide within 1 px in every cell. Keep that standard for DLT-016.

### Portrait rules for DLT-014 and DLT-015 (4 x 2, cells 384 x 512)

Exactly 1536 x 1024, opaque, flat #FF00FF background. Same painter, light (upper left), scale and framing as `D03_utusan.png`: half-length, facing slightly right, calm, clean cut at the waist. Each figure fills 80 to 95% of the grey box height and stays inside its cell. Faces must still read at 44 px wide, so keep headdress, hair and clothing shapes clearly different from one another. Everyone is **fictional**: do not copy a known portrait, actor or historical likeness. Clothing plausible for a Malay port court around 1400, covered and modest. No text, flags, modern badges, songkok, neckties, buttons in a western style, magenta, pink or purple cloth, and no weapon in hand. A plain sheathed keris at the waist is fine for adults in DLT-014.

### DLT-014: `D04_pembesar.png`, eight court officers

Any face may hold any office, so do not paint symbols of one particular post.

1. `pb_0`: about 50, grey moustache, deep red folded headcloth, black jacket with thin gold edge. 2. `pb_1`: about 35, strong jaw, clean-shaven, indigo headcloth, plain blue jacket. 3. `pb_2`: about 45, full short beard, white wrapped headcloth, cream robe. 4. `pb_3`: about 28, slim, dark green headcloth, green checked shoulder cloth. 5. `pb_4`: about 55, heavy build, brown headcloth, ochre jacket, gold ring. 6. `pb_5`: about 40, weathered sun-dark face, short headcloth in rust orange, sleeveless dark brown jacket over a cream shirt. 7. `pb_6`: about 32, narrow face, thin moustache, black headcloth with gold thread, teal jacket. 8. `pb_7`: about 60, white beard, pale grey headcloth, dark blue robe.

### DLT-015: `D04_keluarga.png`, the royal family

Royal yellow and gold appear only on this sheet, so the family is recognised at once.

1. `kl_raja`: ruler about 30, tall folded yellow headcloth with a small gold ornament, yellow and gold jacket. 2. `kl_raja_tua`: a ruler about 55, grey beard, same style of headcloth, deeper gold and dark red robe. 3. `kl_raja_puteri`: reigning queen about 32, hair up with a gold diadem, yellow and gold cloth over covered shoulders. 4. `kl_ratu`: royal consort about 28, hair in a bun with gold flowers, green and gold cloth, covered shoulders. 5. `kl_putera`: adult prince about 22, short yellow headcloth, dark blue jacket with gold edge. 6. `kl_puteri`: adult princess about 22, hair in a bun with one gold pin, cream and gold cloth, covered shoulders. 7. `kl_putera_kecil`: boy about 7, small yellow headcloth, simple fully covered cream shirt, friendly. 8. `kl_puteri_kecil`: girl about 7, hair tied in a small bun, simple fully covered green shirt, friendly.

### DLT-016: `D04_lanun.png`, fast raiding perahu (3 x 2)

Rules are the same as DLT-007 and DLT-013, including cell order: 1 bow down-right, 2 toward the viewer, 3 right, 4 up-right, 5 away, 6 as cell 1 with the sail furled. Cells 1, 3 and 4 are mirrored by the packer. No water, wake, splash, shadow, people, flags, skulls or text.

A low, slim, quick boat that must be told apart from the lancang at a glance: narrow dark weathered hull, high pointed bow and stern, **one mast** with one tilted rectangular woven-mat sail in faded red-brown, no cabin, a small raised stern deck, one plain crate, and **four oars on each side**. No red strake and no gold gunwale (those belong to the lancang). No guns, no European rigging. Oars, mast, hull length and waterline must match the guide within 4 px in every cell. Magenta must show cleanly between the oars.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Length guide | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `d_lanun_0` | 0, 0, 512, 512 | 3 x 1 | 2.8 | (256, 395) | (77, 350), (166, 305), (435, 440), (346, 485) | 116, 211, 372, 452 | none |
| 2 | `d_lanun_1` | 512, 0, 1024, 512 | 3 x 1 | 2.8 | (768, 395) | (589, 350), (678, 305), (947, 440), (858, 485) | 684, 201, 852, 475 | none |
| 3 | `d_lanun_7` | 1024, 0, 1536, 512 | 3 x 1 | 2.8 | (1280, 395) | (1101, 350), (1190, 305), (1459, 440), (1370, 485) | 1119, 190, 1441, 437 | none |
| 4 | `d_lanun_6` | 0, 512, 512, 1024 | 3 x 1 | 2.8 | (256, 907) | (77, 862), (166, 817), (435, 952), (346, 997) | 116, 666, 372, 977 | none |
| 5 | `d_lanun_5` | 512, 512, 1024, 1024 | 3 x 1 | 2.8 | (768, 907) | (589, 862), (678, 817), (947, 952), (858, 997) | 684, 649, 852, 987 | none |
| 6 | `d_lanun_gulung` | 1024, 512, 1536, 1024 | 3 x 1 | 2.8 | (1280, 907) | (1101, 862), (1190, 817), (1459, 952), (1370, 997) | 1140, 746, 1396, 964 | none |

## DAULAT batch D03: the wider world (approved 2027-01-01)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-010 | `D03_carta_selat.png` | `guides/D03_carta_selat_guide.png` | INTEGRATED (2027-01-01, version 1.3.0) |
| DLT-011 | `D03_carta_lautan.png` | `guides/D03_carta_lautan_guide.png` | INTEGRATED (2027-01-01, version 1.3.0) |
| DLT-012 | `D03_utusan.png` | `guides/D03_utusan_guide.png` | INTEGRATED (2027-01-01, version 1.3.0) |
| DLT-013 | `D03_jong.png` | `guides/D03_jong_guide.png` | INTEGRATED (2027-01-01, version 1.3.0) |

DLT-005 to DLT-009 passed with no revision. The lancang matched the guide within 1 px in every cell, please keep that standard for the jong.

### DLT-010 and DLT-011: painted sea charts

**Exception: opaque, full-bleed 1536 x 1024, no magenta.** One chart of the strait, one of the wider ocean, in the same hand. The game draws port dots, names, routes, ships and colours on top.

- Warm aged-parchment land with hand-inked coastlines, soft turquoise sea, small painted relief (hills, forest, rice terraces, river lines) and light wave marks. Calm and low contrast so labels stay readable on a phone 360 px wide.
- Grey areas are land, blue-grey is sea. Follow the black coastlines within **15 px**, but draw them naturally with bays and small islands instead of straight segments. Where land is missing in the guide, small islands may be added only away from the cyan lines.
- Keep the **green circles quiet**: no mountains, buildings or ornaments there. Red dots mark port positions: each must end up on a coast or river mouth, not in open sea.
- Keep the cyan shipping lanes in open water. Do not paint the lanes, dots or circles.
- No text, names, compass lettering, flags, borders, modern boundaries, people or real historical map copied. One small unlettered compass rose is welcome in an empty sea corner.

DLT-010, the strait:

| Port | Centre on sheet |
| --- | --- |
| Pasai | (269, 147) |
| Kedah | (467, 102) |
| Pahang | (666, 243) |
| Palembang | (749, 659) |
| Majapahit (Tuban coast) | (1216, 922) |
| Melaka | (592, 336) |

DLT-011, the ocean:

| Port | Centre on sheet |
| --- | --- |
| Pasai | (799, 637) |
| Kedah | (878, 620) |
| Pahang | (957, 676) |
| Palembang | (991, 842) |
| Majapahit (Tuban coast) | (1178, 947) |
| Ayutthaya | (883, 402) |
| Ming (southern coast) | (1213, 189) |
| Gujarat (Cambay) | (166, 218) |
| Melaka | (928, 713) |

### DLT-012: `D03_utusan.png`, eight envoys (4 x 2, cells 384 x 512)

Flat #FF00FF background. Half-length portraits, facing slightly right, calm and dignified, same painter as the building sheets but with soft facial detail. Each fills 80 to 95% of the grey box height and ends in a clean cut at the waist. Fictional envoys, not portraits of known people. Clothing should be plausible for around 1400 and not exaggerated. No weapons drawn, no flags, no text, no magenta, pink or purple cloth.

1. `utus_pasai` Pasai: older man, white folded headcloth, cream and green robe. 2. `utus_kedah` Kedah: middle-aged man, dark red folded headcloth, ochre jacket, checked cloth over the shoulder. 3. `utus_pahang` Pahang: younger man, indigo headcloth, brown jacket, simple gold armband. 4. `utus_palembang` Palembang: woman merchant-envoy, hair in a bun with a gold pin, gold and deep red cloth. 5. `utus_jawa` Majapahit: noble, hair tied up, patterned brown and indigo cloth, gold ear ornaments, modest covered chest. 6. `utus_siam` Ayutthaya: official, tall pale conical court hat, cream and gold jacket. 7. `utus_cina` Ming: official, black gauze hat with side wings, plain blue round-collar robe without a badge. 8. `utus_gujarat` Gujarat: merchant, white turban, trimmed beard, ivory robe with a saffron sash.

### DLT-013: `D03_jong.png`, large trading jong (3 x 2)

Rules are the same as DLT-007, including cell order: 1 bow down-right, 2 toward the viewer, 3 right, 4 up-right, 5 away, 6 as cell 1 with sails furled. Cells 1, 3 and 4 are mirrored by the packer. No water, wake, people or flags.

A much bigger ship than the lancang: tall broad hull of thick dark planks with visible plank seams, no red strake, ochre gunwale, **three masts** with tilted rectangular woven-mat sails, large thatched cabin at the stern, crates and sacks. No Chinese battened sails, no European rigging, no gun ports. Hull length, mast positions, colours and waterline must match between cells within 4 px of the guide.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Length guide | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `d_jong_0` | 0, 0, 512, 512 | 4 x 1 | 2.3 | (256, 390) | (72, 335), (146, 298), (440, 445), (366, 482) | 90, 156, 399, 459 | none |
| 2 | `d_jong_1` | 512, 0, 1024, 512 | 4 x 1 | 2.3 | (768, 390) | (584, 335), (658, 298), (952, 445), (878, 482) | 703, 133, 833, 487 | none |
| 3 | `d_jong_7` | 1024, 0, 1536, 512 | 4 x 1 | 2.3 | (1280, 390) | (1096, 335), (1170, 298), (1464, 445), (1390, 482) | 1084, 162, 1476, 408 | none |
| 4 | `d_jong_6` | 0, 512, 512, 1024 | 4 x 1 | 2.3 | (256, 902) | (72, 847), (146, 810), (440, 957), (366, 994) | 90, 641, 399, 971 | none |
| 5 | `d_jong_5` | 512, 512, 1024, 1024 | 4 x 1 | 2.3 | (768, 902) | (584, 847), (658, 810), (952, 957), (878, 994) | 703, 626, 833, 999 | none |
| 6 | `d_jong_gulung` | 1024, 512, 1536, 1024 | 4 x 1 | 2.3 | (1280, 902) | (1096, 847), (1170, 810), (1464, 957), (1390, 994) | 1114, 684, 1423, 971 | none |

## DAULAT batch D02: working town and port (approved 2027-01-01)

| ID | File to save in `prosperia/art/sumber/` | Guide | Status |
| --- | --- | --- | --- |
| DLT-005 | `D01_kerja.png` | `guides/D01_kerja_guide.png` | INTEGRATED (2027-01-01, version 1.2.0) |
| DLT-006 | `D02_pelabuhan.png` | `guides/D02_pelabuhan_guide.png` | INTEGRATED (2027-01-01, version 1.2.0) |
| DLT-007 | `D02_lancang.png` | `guides/D02_lancang_guide.png` | INTEGRATED (2027-01-01, version 1.2.0) |
| DLT-008 | `D02_ikon.png` | `guides/D02_ikon_guide.png` | INTEGRATED (2027-01-01, version 1.2.0) |
| DLT-009 | `D02_lambang.png` | `guides/D02_lambang_guide.png` | INTEGRATED (2027-01-01, version 1.2.0) |

Paint in this order without waiting between sheets and commit each one separately. The game runs on temporary models until they arrive. All "Rules for all DLT sheets" below still apply, with the exceptions noted per sheet. **Style reference is now `sumber/D01_rumah.png`, `D01_muara.png` and `D01_istana.png`**: same thatch, ridge poles, timber and line weight.

### DLT-005: `D01_kerja.png`, working buildings (2 x 2)

1. Rice pounding shed: open thatched shed, two big wooden mortars with foot-levers, woven tray of rice, sacks. No chimney, no machine.
2. Sawing shed: open thatched shed, log on trestles being sawn, log pile at the left, plank stacks in front. Hand tools only.
3. Food stall: low thatched hip roof on posts, wooden counter with clay pots, fruit and banana leaves, two low benches. No plastic, no glass, no metal awning.
4. Small timber village surau: two-tier pyramid thatched roof with a small carved wooden finial, low stone base, shuttered windows, water jar. No dome, no minaret, no crescent.

Cells 1 and 2 may keep a thin packed-earth work floor inside the footprint, as in the guide.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Footprint | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `d_lesung` | 0, 0, 768, 512 | 2 x 2 | 3.2 | (384, 360) | (179, 360), (384, 258), (589, 360), (384, 462) | 198, 126, 576, 453 | none |
| 2 | `d_bengkel` | 768, 0, 1536, 512 | 2 x 2 | 3.2 | (1152, 360) | (947, 360), (1152, 258), (1357, 360), (1152, 462) | 962, 112, 1343, 455 | none |
| 3 | `d_gerai` | 0, 512, 768, 1024 | 2 x 2 | 3.2 | (384, 862) | (179, 862), (384, 760), (589, 862), (384, 964) | 218, 664, 557, 924 | none |
| 4 | `d_surau` | 768, 512, 1536, 1024 | 2 x 2 | 3.2 | (1152, 867) | (947, 867), (1152, 765), (1357, 867), (1152, 969) | 971, 647, 1337, 948 | entrance (1050, 918) |

### DLT-006: `D02_pelabuhan.png`, port buildings (3 x 2, **cell 6 stays empty #FF00FF**)

1. Harbour master's house: raised timber office, two-tier thatched roof, front gallery, deep red shutters, carved brackets. Official but modest. No flag.
2. Merchants' lodging: long raised house, full-width gallery, row of four small windows, central steps.
3. Beacon tower: stone base, tapering timber frame with ladder, railed platform, **open fire in a stone bowl** under a small thatched roof. Not a masonry lighthouse, no lamp glass. Keep the fire orange and yellow, with no glow spilling on the background.
4. Shipyard: thatched shed at the back, log rollers and two slipway rails toward the front-left, half-built wooden hull with open ribs, plank and log stacks. Cyan line is the shoreline. Do not paint water.
5. Tin working: small thatched shed, timber sluice running down to a shallow washing pit, gravel heaps, three small tin ingots. The pit water may be painted, it is part of the object.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Footprint | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `d_syahbandar` | 0, 0, 512, 512 | 2 x 2 | 3.2 | (256, 355) | (51, 355), (256, 253), (461, 355), (256, 457) | 75, 104, 443, 425 | entrance (154, 406) |
| 2 | `d_tumpangan` | 512, 0, 1024, 512 | 2 x 2 | 3.2 | (768, 355) | (563, 355), (768, 253), (973, 355), (768, 457) | 581, 86, 971, 433 | entrance (666, 406) |
| 3 | `d_api` | 1024, 0, 1536, 512 | 2 x 2 | 2.8 | (1280, 392) | (1101, 392), (1280, 302), (1459, 392), (1280, 482) | 1163, 38, 1397, 450 | entrance (1181, 432) |
| 4 | `d_limbungan` | 0, 512, 512, 1024 | 3 x 3 | 2.3 | (256, 842) | (35, 842), (256, 732), (477, 842), (256, 952) | 72, 616, 479, 932 | shoreline (182, 768) to (403, 879), sea on the front-left side |
| 5 | `d_lombong` | 512, 512, 1024, 1024 | 2 x 2 | 3.2 | (768, 872) | (563, 872), (768, 770), (973, 872), (768, 974) | 576, 636, 960, 968 | none |

### DLT-007: `D02_lancang.png`, one trading ship in five directions (3 x 2)

The **same vessel** in every cell: a Malay lancang of the 1400s. Dark timber hull with a deep red upper strake and ochre gunwale, raised bow and stern, two masts with tilted rectangular woven-mat sails (tanja rig), a small thatched cabin at the **stern**, a few crates and sacks on deck. No European triangular jib, no gun ports, no people.

1. Bow pointing down-right. 2. Bow pointing straight down toward the viewer. 3. Bow pointing right. 4. Bow pointing up-right. 5. Bow pointing straight up, away from the viewer, stern cabin nearest. 6. Same direction as cell 1, **sails furled** on their yards, used at anchor and at the landing.

- The packer mirrors cells 1, 3 and 4 for the left-hand directions, so no text or one-sided emblem anywhere.
- Waterline must sit exactly where the guide's hull sits. The blue cross is the centre of the waterline. Paint no water, wake, reflection or shadow.
- Hull length, mast height and colours must match between cells. Thin rigging at least 3 px wide, or leave it out.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Length guide | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `d_lancang_0` | 0, 0, 512, 512 | 3 x 1 | 2.6 | (256, 395) | (90, 353), (173, 312), (422, 437), (339, 478) | 117, 165, 381, 456 | none |
| 2 | `d_lancang_1` | 512, 0, 1024, 512 | 3 x 1 | 2.6 | (768, 395) | (602, 353), (685, 312), (934, 437), (851, 478) | 717, 144, 819, 481 | none |
| 3 | `d_lancang_7` | 1024, 0, 1536, 512 | 3 x 1 | 2.6 | (1280, 395) | (1114, 353), (1197, 312), (1446, 437), (1363, 478) | 1106, 169, 1454, 409 | none |
| 4 | `d_lancang_6` | 0, 512, 512, 1024 | 3 x 1 | 2.6 | (256, 907) | (90, 865), (173, 824), (422, 949), (339, 990) | 118, 670, 381, 968 | none |
| 5 | `d_lancang_5` | 512, 512, 1024, 1024 | 3 x 1 | 2.6 | (768, 907) | (602, 865), (685, 824), (934, 949), (851, 990) | 717, 657, 819, 993 | none |
| 6 | `d_lancang_gulung` | 1024, 512, 1536, 1024 | 3 x 1 | 2.6 | (1280, 907) | (1114, 865), (1197, 824), (1446, 949), (1363, 990) | 1142, 703, 1405, 968 | none |

### DLT-008: `D02_ikon.png`, trade goods icons (3 x 2)

Same treatment as `sumber/H3_ikon.png`, but period goods. Each icon centred inside the grey rounded box of its cell (box bounds are 56 px in from the cell edges), filling 75 to 95% of it. The box itself must not remain. Readable at 36 px.

1. `ikon_timah` stack of dull silver tin ingots. 2. `ikon_lada` open sack and a small wooden bowl of black peppercorns. 3. `ikon_kain` three rolls of patterned cotton cloth in indigo, deep red and ochre. 4. `ikon_cengkih` small basket of dried cloves. 5. `ikon_sutera` folded silk in gold and jade green. 6. `ikon_tembikar` blue-and-white bowl and jar.

No pink, purple or magenta cloth.

### DLT-009: `D02_lambang.png`, app icon

**Exception: 1024 x 1024, opaque, full-bleed painting, no magenta background.** A Malay lancang like DLT-007 with warm golden mat sails, seen from the front-left, on a turquoise river mouth, with a thatched royal hall on a green hill behind and coconut palms at one side. Warm morning light. No modern buildings, text, border or rounded corners. Keep everything important inside the green circle of the guide, and the horizon near the cyan line.

### How Claude checks D02

`panduan_daulat.py --semak` checks DLT-005 to DLT-008. Ship directions are also tested in motion, because a wrong waterline makes the ship jump when it turns. DLT-009 is reviewed by eye at 32, 180 and 512 px.

### Rules for all DLT sheets

- PNG, exactly **1536 x 1024**. Cells read left to right, then top to bottom. Full detail is in the tables below and in `guides/<name>.json`.
- Background is flat **#FF00FF** edge to edge, including under floors, between posts, through doors, gates and rails. No magenta, pink or purple on any object.
- True 2:1 isometric orthographic, ground edges at 26.565 degrees, no perspective. Sun from the upper left: front-left faces bright, right faces darker.
- Match `sumber/pondok_0.png` and `sumber/H1_kampung.png` for line weight, thatch and timber detail.
- The grey blocks are mass only. Replace them with real hand-painted architecture, but keep position, ground contact, overall width, ridge direction and entrance side. Stay within 20 px of the object bounds (4 px for DLT-004 wall ends). At least 12 px of clean background at every cell edge.
- Guide marks must not remain: white diamond = footprint, blue cross = ground anchor, green bar = where the road-side entrance or stair foot goes, cyan line = shoreline, red dots = exact wall ends.
- Entrances face the **front-left** edge. In the game a road may touch any side, so leave no path or paving in the painting.
- No ground plane, grass, soil, water, baked or cast shadow on the ground, people, animals, text, flags or logos. The packer adds the ground shadow.
- All coordinates below are pixels on the full sheet.

### DLT-001: `D01_rumah.png`, six stilt homes for a settlement around 1400

1. Low nipah thatch, ridge left-back to right-front, steps at the left end, covered porch with rail, water jar or barrel at the right.
2. Tall steep gable facing front-left, open veranda under the gable, rail beside the steps.
3. Woven bamboo walls in a diagonal weave, fish drying on a wooden rack in front.
4. Two roofs: tall main gable plus a lower lean-to kitchen on the right.
5. Plank walls with a carved vent strip under the eaves, centred steps, two shuttered windows.
6. Broad family house with a full-width shaded porch, two rail sections and centred steps.

All roofs are honey nipah or rumbia thatch. No clay tiles, metal, glass, curtains, flower pots on concrete or colonial balustrades. Vary thatch tone and wall tone between the six so a street does not look cloned.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Footprint | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `dr_0` | 0, 0, 512, 512 | 2 x 2 | 3.2 | (256, 350) | (51, 350), (256, 248), (461, 350), (256, 452) | 100, 155, 428, 410 | entrance (117, 383) |
| 2 | `dr_1` | 512, 0, 1024, 512 | 2 x 2 | 3.2 | (768, 350) | (563, 350), (768, 248), (973, 350), (768, 452) | 608, 107, 934, 414 | entrance (635, 386) |
| 3 | `dr_2` | 1024, 0, 1536, 512 | 2 x 2 | 3.2 | (1280, 350) | (1075, 350), (1280, 248), (1485, 350), (1280, 452) | 1132, 135, 1444, 431 | entrance (1149, 387) |
| 4 | `dr_3` | 0, 512, 512, 1024 | 2 x 2 | 3.2 | (256, 862) | (51, 862), (256, 760), (461, 862), (256, 964) | 108, 629, 410, 922 | entrance (125, 899) |
| 5 | `dr_4` | 512, 512, 1024, 1024 | 2 x 2 | 3.2 | (768, 862) | (563, 862), (768, 760), (973, 862), (768, 964) | 605, 624, 944, 924 | entrance (666, 913) |
| 6 | `dr_5` | 1024, 512, 1536, 1024 | 2 x 2 | 3.2 | (1280, 862) | (1075, 862), (1280, 760), (1485, 862), (1280, 964) | 1106, 604, 1475, 935 | entrance (1178, 913) |

### DLT-002: `D01_muara.png`, fishing shed, landing, store and market

1. Open fishing shed: nets hung on the front-left side, traps, baskets and floats, plank back wall.
2. Timber landing: plank deck on round piles, eight rope-wrapped bollards, thatched cargo shelter at the back, a few crates and sacks. Leave most of the deck empty, carts and cargo are simulated. Piles continue below the deck and below the front corner of the footprint: keep that, they stand in the water. Do not paint water.
3. Raised ventilated store: plank walls, rows of vent holes under the eaves, wide double door, sacks on the porch.
4. Open market hall: two-tier thatched hip roof, ochre cloth awnings on both visible sides, counters with fruit, fish, baskets and rice.

Boats and wakes are not on this sheet. They stay separate and code-rendered for now.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Footprint | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `d_nelayan` | 0, 0, 768, 512 | 2 x 2 | 3.2 | (384, 350) | (179, 350), (384, 248), (589, 350), (384, 452) | 205, 130, 568, 421 | entrance (251, 386) |
| 2 | `d_pengkalan` | 768, 0, 1536, 512 | 3 x 3 | 2.8 | (1152, 296) | (883, 296), (1152, 162), (1421, 296), (1152, 430) | 896, 40, 1408, 471 | shoreline (1062, 206) to (1331, 341), sea on the front-left side |
| 3 | `d_gudang` | 0, 512, 768, 1024 | 3 x 3 | 3 | (384, 842) | (96, 842), (384, 698), (672, 842), (384, 986) | 164, 539, 639, 942 | entrance (240, 914) |
| 4 | `d_pasar` | 768, 512, 1536, 1024 | 3 x 3 | 3 | (1152, 842) | (864, 842), (1152, 698), (1440, 842), (1152, 986) | 881, 593, 1423, 954 | entrance (1008, 914) |

### DLT-003: `D01_istana.png`, early royal compound in timber

1. Early timber palace on posts: long tiered thatch roof with a raised upper tier, carved ridge ends, full front gallery, central stairs, deep red shutters.
2. Open audience hall: two-tier thatched roof on carved posts, low rails, central stairs, a small raised dais with yellow cloth at the back.
3. Carved gate: two heavy posts each side, open passage you can see through, small thatched roof, deep red carved panel.
4. Raised pavilion: hip thatch roof, rails on all sides, steps on the left.

Restrained ochre, ivory and deep red trim. No gold spires, onion domes, stone castles or tiles. The hill is a separate layer: paint no ground, slope or paving.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Footprint | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `d_istana` | 0, 0, 768, 512 | 4 x 4 | 2.3 | (384, 346) | (90, 346), (384, 199), (678, 346), (384, 493) | 154, 48, 639, 450 | entrance (237, 420) |
| 2 | `d_balai` | 768, 0, 1536, 512 | 3 x 3 | 3 | (1152, 330) | (864, 330), (1152, 186), (1440, 330), (1152, 474) | 898, 38, 1412, 435 | entrance (1008, 402) |
| 3 | `d_gerbang` | 0, 512, 768, 1024 | 2 x 2 | 3.2 | (384, 862) | (179, 862), (384, 760), (589, 862), (384, 964) | 235, 597, 530, 913 | entrance (282, 913) |
| 4 | `d_serambi` | 768, 512, 1536, 1024 | 2 x 2 | 3.2 | (1152, 862) | (947, 862), (1152, 760), (1357, 862), (1152, 964) | 986, 658, 1329, 922 | entrance (1050, 913) |

### DLT-004: `D01_kota.png`, timber defences

1. Straight palisade along the axis that runs down to the right.
2. Straight palisade along the axis that runs down to the left.
3. **Junction post**, replacing the earlier "corner" idea: a free-standing bundle of four thick sharpened logs tied with rope. It covers the joint of any two straight pieces, so no left, right, front or back corner variants are needed.
4. Closed double gate with small thatched roof, axis down to the right, palisade wings each side.
5. The same gate on the axis down to the left.
6. Watchtower: four splayed legs with cross bracing, ladder on the front-left side, railed platform, small hip thatch roof.

**Endpoints must match.** Cells 1, 2, 4 and 5 are repeated edge to edge in the game. The wall must reach both red dots exactly, at the same ground height, log height (about 158 px above ground in cells 1 and 2, 101 px in cells 4 and 5) and rail height, and stop there. Tolerance 4 px. No end posts on cells 1 and 2.

| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Footprint | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `d_pagar_x` | 0, 0, 512, 512 | 1 x 1 | 5 | (256, 330) | (96, 330), (256, 250), (416, 330), (256, 410) | 157, 99, 341, 374 | wall ends (176, 290) and (336, 370) |
| 2 | `d_pagar_y` | 512, 0, 1024, 512 | 1 x 1 | 5 | (768, 330) | (608, 330), (768, 250), (928, 330), (768, 410) | 683, 104, 867, 374 | wall ends (848, 290) and (688, 370) |
| 3 | `d_bucu` | 1024, 0, 1536, 512 | 1 x 1 | 5 | (1280, 330) | (1120, 330), (1280, 250), (1440, 330), (1280, 410) | 1203, 81, 1356, 361 | none |
| 4 | `d_pintu_x` | 0, 512, 512, 1024 | 3 x 1 | 3.2 | (256, 842) | (51, 791), (154, 740), (461, 893), (358, 944) | 90, 573, 413, 921 | wall ends (102, 765) and (410, 919) |
| 5 | `d_pintu_y` | 512, 512, 1024, 1024 | 1 x 3 | 3.2 | (768, 842) | (563, 893), (870, 740), (973, 791), (666, 944) | 611, 574, 933, 921 | wall ends (922, 765) and (614, 919) |
| 6 | `d_menara` | 1024, 512, 1536, 1024 | 2 x 2 | 3.2 | (1280, 892) | (1075, 892), (1280, 790), (1485, 892), (1280, 994) | 1107, 547, 1453, 956 | entrance (1157, 933) |

### How Claude checks DLT sheets

`python3 prosperia/alat/panduan_daulat.py --semak` checks size, flat background, clipping, width and ground line in every cell. Then `python3 prosperia/alat/pek_daulat.py` keys and packs them over the temporary models. Status becomes `INTEGRATED` or `REVISION_NEEDED` here.

---

## Prosperia history (PRS)

| ID | File to save in `prosperia/art/sumber/` | Status |
| --- | --- | --- |
| PRS-001 | `pondok_0.png` | INTEGRATED (2026-12-31, commit e180178) |
| PRS-002 | `H1_kampung.png` | INTEGRATED (2026-12-31) |
| PRS-003 | `H2_besar.png` | INTEGRATED (2026-12-31) |
| PRS-004 | `H3_ikon.png` | INTEGRATED (2026-12-31) |
| PRS-005 | `H4_industri.png` | RECEIVED, checked and accepted. Waiting for its city stage |
| PRS-006 | `H5_menara.png` | RECEIVED, checked and accepted. Waiting for its city stage |
| PRS-007 | `H6_metropolis.png` | RECEIVED, checked and accepted. Waiting for its city stage |

The pilot worked in the game, so these six sheets (54 assets) were approved together. All have arrived; nothing is open for drawing now. Draw them in this order without waiting for approval between sheets, and commit each one as soon as it is done. PRS-002 to PRS-004 replace artwork that is in the game today. PRS-005 to PRS-007 are for the next two city stages.

Known cleanup before use: the red cloth in `ikon_kain` and the roof of `ikon_kereta` contain larger patches of key colour that still turn transparent. Fix them in `pek.py` when those goods enter the game; no redraw needed.

## PRS rules for all six sheets

- PNG, 1536 x 1024. Paint over `prosperia/art/guides/<file name>_guide.png`. Order is left to right, then top to bottom.
- Each asset stays inside its own cell, at the guide's position, width and height, with clean background all round. Claude's packer corrects small shifts, but not objects that cross into another cell.
- True 2:1 isometric, no perspective. Light from the upper left, right-hand walls darker. Same painter as `pekan.png` and `pondok_0.png`.
- Background is flat #FF00FF everywhere, including gaps and see-through parts. White diamonds are guide marks and must not remain. No cast shadow, glow, people, animals, text, logos or flags. No magenta, pink or purple objects.
- Grey blocks show mass only: replace them with real architecture. Walls must meet the roof cleanly, with no stepped gaps.

| Sheet | Grid | Cells in order |
| --- | --- | --- |
| `H1_kampung` | 4 x 2 | second nipah hut (blue shutters, ridge turned the other way); rice mill; sawmill; logging camp; stone quarry; food stall; small village surau; village clinic (red crescent) |
| `H2_besar` | 3 x 2 | trading pier with shed and wooden crane; two-storey school; paddy just planted; paddy young green; paddy tall green; paddy ripe gold |
| `H3_ikon` | 6 x 4 | fish crate; unhusked rice sacks; white rice sacks; logs; planks; stone; gold coins; hammer with planks; map with pin; balance scale; cotton; cloth rolls; folded clothes; rubber sheets; tyre; iron ore; steel bars; oil barrel; fuel can; circuit board; small car; vegetables; bread; two villagers' heads |
| `H4_industri` | 3 x 2 | textile mill; steelworks; rubber and tyre factory; electronics factory; container yard with gantry crane; hospital (red crescent) |
| `H5_menara` | 4 x 1 | low-cost flats; condominium; office tower; landmark glass skyscraper with spire |
| `H6_metropolis` | 3 x 2 | shopping mall; elevated MRT station; seafront hotel; university; solar farm; city park with fountain |

Carts, boats and ships stay as code-rendered 3D because they need many matching directions. Do not draw them.

Claude checks every sheet with `python3 prosperia/alat/helaian.py --semak` and installs it with `python3 prosperia/alat/pek.py`.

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
| ChatGPT sheets PRS-001 to PRS-004 | Both huts, rice mill, sawmill, logging camp, quarry, food stall, surau, clinic, pier, school, paddy, goods and command icons |
| `kebun/art/` (DesaKu) | Coconut palm, five villagers |
| `alat/model.js` (code) | Bridge, carts, sampans, trading ship, rocks |
| `alat/tanah.js`, `alat/jalan.py` (code) | Terrain and roads |

The builder sprites in `sprites/` were tested and not used, because each one has its own grass tile baked in and shows a hard diamond edge on the painted terrain.

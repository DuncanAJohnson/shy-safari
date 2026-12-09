# Snowdrift Square: plan for a winter Limited-time Scene

The Scene is in the app with three pilot snowpeople. This plan takes it
to its full Roster of twelve and gives it its own Note. It borrows from
Pumpkin Hollow (ADR 0009, art brief §14) only what it needs: the limited
dates and the countdown in its last week. It has no Unlock Days and no
Newcomers: every snowperson is out from the first day.

## The idea

A town park on a snowy winter evening, where the town's snowpeople come
out when the room is quiet. Every snowperson is a different kind: a little snow
kid, one dressed for a job, one dressed for an adventure. The Scene is about
the variety, like a snowperson parade, so no one job or theme takes over. More
kinds can join later without changing the backdrop.

It is a holiday Scene with nothing religious in it. Snow, lights, cocoa,
mittens and sledding are winter, not any one faith's holiday.

## The backdrop

Snowdrift Square at dusk, drawn in the savanna's cartoon style (§1 and §2 of
the art brief apply, as for the Hollow).

- **Sky.** Dusk blue running down to a soft lavender and a thin band of
  peach where the sun has set. A few early stars. As with the Hollow, the
  night is never black. The calm middle of the sky (about x 0.3–0.7,
  y 0.1–0.4) is kept clear for a Note.
- **Far distance.** Rolling snowy hills with a row of little town rooftops
  along them, warm yellow windows and thin chimney smoke. No church
  steeples or spires.
- **Left: the warming hut.** A small wooden cabin with a snow-heavy roof,
  icicles along the eaves, a glowing window and a cocoa counter at the
  front. No text on it.
- **Middle: the park green.** A frozen pond with a smooth pale-blue sheen,
  ringed by snowbanks. Two old iron lampposts with string lights looped
  between them (warm multicolour bulbs). Nothing hangs from the lampposts.
- **Right: the sledding hill.** A gentle snowy slope with a wooden sled
  parked at the top and a few snow-covered pine trees beside it. The pines
  are plain snowy trees: no ornaments, no star on top.
- **Foreground.** A wide band of fresh snow where the snowpeople walk,
  with soft drifts and a few footprint trails.

### What stays out

To keep it non-religious and clear of the big holiday brands: no decorated
trees, star toppers, nativity, menorahs, kinara, candles in windows, Santa,
elves, reindeer, stockings, presents, candy canes or bow-tied wreaths. No
copyrighted snowperson looks either (see "Keeping clear" below).

### Ambient Life

- Snow falling gently, in two or three sizes.
- **A penguin on the pond.** Scenery, not a Creature: never earned, never
  counted. It stays still. In the north it stands mid-glide on the frozen pond in a
  red scarf. In the south the same penguin is in the same spot, sitting in
  the bay in a yellow swim ring and sunglasses
  (`ambient/penguin-skate.svg`, `ambient/penguin-swim.svg`). A penguin
  because it is at home on ice and in water, and can't be mistaken for one
  of the snowpeople.
- String lights that glow and dim slowly, out of step with each other.
  Never a flash or a blink.
- Smoke curling from the town chimneys.
- Steam rising off the mugs on the warming hut's counter.
- Loose scenery that layers with the snowpeople, as the Hollow's pumpkins
  do: a snowball pile, a pair of mittens drying on a fence post, a small
  drift.

### Too Loud

Deliberately dull, so being loud is never worth doing on purpose. The
square pales under one still, even veil and loses a little colour. Nothing
moves, swirls, blows or builds up: no flurry, no wind, no sound, and no
difference between the northern and southern looks. It is the plainest Too
Loud of any Scene (`winter/scene.css`).

### Note

A painted wooden sign hanging from an iron bracket, in place of the
savanna's cloud it borrows today.

- **The bracket.** A dark iron bar across the top, in the lampposts' iron,
  with a small curl at each end. Two short chains drop from it to the
  sign's top corners. The bracket is part of the Note, so the sign never
  needs a lamppost behind it and can be dragged anywhere.
- **The board.** A cream painted panel, which is what the pen writes on,
  inside a frame of warm brown planks with rounded corners. The frame is
  the border the teacher grabs to move and resize it.
- **The trim.** A soft cap of snow along the top of the frame, lumpier at
  the corners, and three unlit string-light bulbs (red, yellow, teal)
  hanging just under the bracket between the chains. Nothing on it glows,
  blinks or sways.
- **Inks.** Dark ink is the shared `#2b2b3a`; the coloured pens are the
  usual set, all of which read on cream.
- **Southern look.** The same sign with no snow cap, and a small sprig of
  green leaves on one top corner instead.
- **Where it starts.** In the calm middle of the sky, about x 0.3, y 0.06,
  0.4 wide and 0.28 tall: above the string lights and clear of the southern
  sun on its right.
- **No faces and no text** in the artwork, as everywhere.

How it is built, following `halloween/` file for file: a
`winter/noteShape.ts` that works out the bracket, chains, frame and
writing area from the Note's width and height (with a `noteShape.test.ts`
checking the writing always sits inside the board, at small and large
sizes), a `winter/NoteArt.svelte` that draws it, and `winter/note.ts`
pointing at both. The chains and the bracket keep their thickness as the
Note is resized; only the board stretches.

### Departure

The Scene's default: when the room is Too Loud the snowpeople are startled
and run off the edge of the Scene, as on the savanna. No Creature overrides
it, and none of them ever melts.

## The twelve snowpeople

Twelve in all, fewer than the seventeen or eighteen of other Scenes: 6
Common, 3 Uncommon and 3 Rare. All are out from the first day.

They share one look so they read as one town. They face the class
front-on, so they do not turn round when they change direction (`flips:
false`). They are drawn flat and simple: plain white snowballs with no
shading, the small carrot nose pointing out and a little to the right, the
signature eye, a pink blush and a small smile. Outfits are what tells them
apart, so each has its own headwear and its own main colour, and no two
share both.

There is one build, the same size for all twelve: two snowballs, twig arms
with mittens, and one or more coal buttons. An outfit is painted on the body
ball (a coat, a suit, scrubs), never built as a taller body with sleeves. No
one has hair; bows, hats and crowns do that job. The table below is the
cast; where a line further down mentions hair, braids, a ponytail or
sleeves, the drawing leaves them out.

| Tier     | Snowperson         | Slug               | Headwear                          | Main colour | Motion  |
| -------- | ------------------ | ------------------ | --------------------------------- | ----------- | ------- |
| Common   | Snow Cozy          | `snow-snug`        | Pink earmuffs over two braids     | Pink        | `trot`  |
| Common   | Snow Floater       | `snow-floater`     | Yellow rain hat                   | Balloons    | `hover` |
| Common   | Snow Party         | `snow-party`       | Striped cone hat with a pom       | Yellow      | `hop`   |
| Common   | Snow Reader        | `snow-reader`      | Purple headband, round glasses    | Blue book   | `graze` |
| Common   | Snow Swimmer       | `snow-swimmer`     | Swim cap and goggles              | Yellow duck | `trot`  |
| Common   | Snow Painter       | `snow-painter`     | Beret                             | Purple      | `graze` |
| Uncommon | Snow Firefighter ✓ | `snow-firefighter` | Red fire helmet                   | Tan coat    | `graze` |
| Uncommon | Snow Chef          | `snow-chef`        | Tall cream chef's hat             | Slate apron | `graze` |
| Uncommon | Snow Doctor        | `snow-doctor`      | Teal scrub cap over a ponytail    | Teal        | `graze` |
| Rare     | Snow Frog          | `snow-frog`        | Frog hood with two eyes on top    | Green       | `hop`   |
| Rare     | Snow Astronaut ✓   | `snow-astronaut`   | Glass bubble helmet               | Orange suit | `graze` |
| Rare     | Snow Hero          | `snow-hero`        | Eye mask, ponytail streaming back | Purple cape | `soar`  |

**Cut after the first full sheet (9 December 2026):** the Snow Kid, the Snow
Pop Star and the Snow Mermaid are out of the Roster, the Snow Frog moved up
from Uncommon to Rare, and two were renamed (Balloon to Floater, Bookworm
to Reader). Lines further down that still mention the three cut ones
describe drawings that are no longer in the app.

✓ is drawn already. Slugs are unique across every Scene. The Snow Kid is
the pilot's `snowlet`; its file and slug are renamed when the rest are
built.

**Names.** None is called a "snowman", and none is a "Snowlet": each is
"Snow" and what it is. In the plan and in the app they are snowpeople.

**Who they are for.** A mix on purpose. Several have long hair, braids or a
ponytail, and the Pop Star, the Mermaid and the Hero are aimed squarely at
girls, without making pink the only way to tell. Nobody's card says boy or
girl. The quirky ones (the Frog, the Swimmer in the snow) are there to make
a class laugh.

**Three of them fly.** The Snow Astronaut floats slowly across the sky, the
Snow Floater drifts low under its balloons and the Snow Hero wheels round
the sky, so the square has something overhead as
well as on the snow. Fliers have no contact shadow, and they keep below the
string lights' highest point and clear of the middle of the sky where a
Note sits, as far as the shared flying motions allow.

### What each one wears

Each has one prop at most, big enough to read from the back of a room.
Hair is knitted yarn, in a warm brown, a yellow or a dark plum, so it is
flat colour like everything else.

**Common**

- **Snow Kid.** Drawn: teal bobble hat with a yellow brim and pom, red
  scarf with one hanging tail, red mittens.
- **Snow Cozy.** Big round pink earmuffs joined by a band over the head,
  two short yarn braids hanging below them with a bow on each, and purple
  mittens. Both arms out.
- **Snow Floater.** Carried off by its balloons: it holds the strings of
  three big balloons (red, yellow and teal) above its head in one mitten
  and drifts slowly through the air under them, the other arm out for
  balance. A yellow rain hat and a short scarf. It floats low over the
  square and never lands.
- **Snow Party.** A yellow-and-red striped cone hat with a pom on its point
  and a red bow tie. Both arms up. A party, not any one holiday.
- **Snow Reader.** Round glasses, a purple headband, and an open blue
  book held in both mittens in front of its body. A nod to the classroom.
- **Snow Swimmer.** Dressed for the pool in the middle of the snow: a
  yellow rubber-duck swim ring round its middle with the duck's head
  sticking out in front, a red swim cap and teal goggles pushed up on it.
  The duck has a dot eye and an orange beak, and no more face than that.
- **Snow Painter.** A purple beret tipped to one side, a cream palette with
  three dabs of colour in one mitten and a brush in the other.

**Uncommon**

- **Snow Firefighter.** Drawn: red helmet with a brass shield, tan coat
  with two yellow bands, red collar and mittens.
- **Snow Frog.** A snowperson zipped into a green frog costume: a one-piece
  green suit over its middle with a pale green belly patch, green mittens,
  and a green hood pulled up round its face. On top of the hood sit two big
  round frog eyes, plain white discs with dark dots, so they read as part
  of the costume and not as a second face. Its own face shows in the hood's
  opening, carrot nose and all. It moves by hopping, like a frog. In the
  southern look its sunglasses go on its own eyes, not the hood's.
- **Snow Chef.** A tall cream chef's hat (cream, so it stands apart from
  the white head), a red neckerchief, a slate apron, and a wooden spoon.
- **Snow Doctor.** A teal scrub top and cap with a yarn ponytail out of the
  back of the cap to one side, and a stethoscope round its neck: a slate
  loop ending in a yellow disc on its chest.
- **Snow Pop Star.** A pink jacket with a yellow star on the chest, a high
  yarn ponytail held by a yellow star clip, and a microphone held up in one
  mitten. The other arm is thrown out wide.

**Rare**

- **Snow Astronaut.** Drawn: orange suit, slate collar and backpack, cream
  chest panel and gloves, glass bubble helmet, one arm waving.
- **Snow Mermaid.** Her bottom snowball is wrapped in a teal tail with a
  few big scallop scales, ending in a two-lobed fin that curls up at one
  side. Long wavy yarn hair falls past her shoulders, with a small shell
  crown on top. She shuffles slowly, as a mermaid on land would. Kept clear
  of any film's mermaid: no red hair with a green tail, no purple shell top.
- **Snow Hero.** A flying superhero: a purple cape spread wide behind it, a
  purple eye mask, a yellow star on its chest and one mitten punched up in
  the air. A yarn ponytail streams out to one side. It wheels slowly round
  the sky above the square. In the southern look its sunglasses go over
  the mask. No real hero's colours or emblem: no red cape with a blue
  suit, no letter on the chest.

### Rules for the set

- **Sunglasses.** Every file carries the hidden `.wear-shades` group over
  its eyes. On the Reader they cover its glasses.
- **Parts.** `part-arms` on every one; `part-tail` only where something
  hangs and can sway (the Snow Kid's scarf, braids, a ponytail, the
  Mermaid's fin, the Hero's cape).
- **No Collection facts.** These are made-up snowpeople, so their cards
  show a name and nothing else. Names are in English, Spanish and French.
- **Listening poses** are not needed: they already face the class, so they
  just stop.
- **Checked the same way** as the pilot three: drawn from the two builds'
  generator, rendered at real size on the snow blue, and named blind by a
  fresh reviewer before any is kept.

### Order of work

1. Rename the pilot `snowlet` to `snow-kid` (file, Roster, names, the
   drawing script).
2. The Commons that only add headwear, hair or something round the middle
   (Snug, Party, Painter), since they reuse the Snow Kid whole.
3. The Bookworm and the Swimmer, whose props sit in front of the body.
4. The four Uncommons, from the firefighter's build.
5. The Mermaid, which needs its own body, and the two fliers (Floater and
   Hero), which need checking in the air against the sky and the lights.
6. The sign Note.
7. Names in three languages, the Roster and its test (7, 5 and 3), and a
   preview of all fifteen together to check no two look alike.

## When it runs

From today, Tuesday 8 December 2026, to the end of Friday 15 January 2027,
by the teacher's computer's own calendar. It is gone from every menu on 16
January (`winter/calendar.ts`).

- **Everyone is out from the start.** No Unlock Days, no Newcomers, no
  "new today" on the Collection.
- **Limited time notice.** The Scene carries the "Limited time" badge in
  the Scene dropdown for its whole run.
- **Countdown in its last week.** From Saturday 9 January, seven days
  before it goes, the line under its name in the dropdown reads "Leaves in
  7 days", counting down to "Last day!" on 15 January. These are the same
  words Pumpkin Hollow used. Before that the line is its usual hint.
- **Nothing is deleted** when it closes: each Class's snowpeople stay in
  that browser for next year.

## Southern hemisphere mode

December is summer south of the equator, so a class in Sydney or São Paulo
gets a sunny version of the same Scene. Same square, same Roster, same
calendar. Only the look changes:

- **It is a beach.** No snow anywhere: a clear blue sky with a couple of
  soft clouds, a bay of blue sea where the pond was, foam and wet sand at
  the water's edge, and sand dunes where the snowdrifts were. The town
  across the bay has terracotta roofs and green hills behind it.
- **The sun is out.** A round sun as its own Ambient Life piece
  (`ambient/sun.svg`), sized in `wu` so it stays round on a 4:3 screen, as
  the Hollow's moon is.
- **The same furniture, dressed for summer.** The pines are green with no
  snow. The hut sells lemonade: a jug with lemon slices and two glasses
  with straws. The lamps are unlit and the string-light bulbs are coloured
  but not glowing. A beach umbrella and a towel sit on the dune where the
  sled was.
- **Every snowperson wears sunglasses.** Each Creature file carries a
  `<g class="wear-shades" display="none">` over its eyes. The winter look
  never shows it; the southern look turns it on with one CSS rule on the
  Scene (`.wear-shades { display: inline }`), so there is one set of
  Creature files and every later snowperson gets sunglasses the same way.
- **Nobody melts.** The snowpeople are as solid on the sand as on the
  snow. A melting snowperson is sad for little ones, so the joke is the
  sunglasses, not the thaw.

The backdrop is a second file, `ambient/backdrop-south.svg`.

**How a class gets it:** the teacher chooses. While Snowdrift Square is the
Scene on screen, a globe button sits in the bottom right corner: blue sea and green blobby
continents. It is the right way up for the Northern hemisphere; pressing it
turns the globe over for the Southern. It is
there before a Session starts and during one, and fades with the other
corner buttons. The choice is remembered on that computer with the settings
(`settings.hemisphere`) and starts as north. Nothing is guessed from the
clock or the location.

Still to decide:

1. **Ambient Life.** Falling snow stops in this mode and the sun breathes
   slowly. Gentle waves on the bay could join it.

## Keeping clear of other people's designs

No Frosty the Snowman look (no black top hat with a flower, no corncob
pipe, no button nose; and don't use the name "Frosty"). No Olaf (no
separated floating head pieces, no buck tooth, no twig hair tuft). The
firefighter's gear is generic, with no real fire department's patch, logo or
colours, and the astronaut's suit has no real space agency's flag or logo.
The frog suit is a plain costume, not a known frog: no pointed collar
(Kermit), no crown, no frog from a game or a meme. The mermaid is not
Ariel and the duck ring is a plain rubber duck.

## Open questions

1. **Too Loud in the south.** Settled: the same plain veil as the north.
2. **Ambient Life in the south.** Falling snow stops and the sun breathes
   slowly. Gentle waves on the bay could join it.
3. **Name.** "Snowdrift Square" is a working name.

## What is wired in so far

The Scene is in the app as `winter` (`src/lib/scenes/winter/`): the three
pilot snowpeople rolled as in any other Scene, both backdrops, falling
snow or the sun, the plain Too Loud veil, names in English, Spanish and
French, and the hemisphere choice in Settings. It is on offer from 8
December 2026 to 15 January 2027, carries the Limited time badge, and
counts down in the dropdown over its last seven days.

Not built yet: the other twelve snowpeople, the hanging-sign Note (it
borrows the savanna's cloud for now), the string lights glowing and
dimming, and an ADR and `CONTEXT.md` entry for a second Limited-time Scene.

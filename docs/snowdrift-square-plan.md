# Snowdrift Square: plan for a winter Limited-time Scene

A draft plan, not yet a decision. The three Creatures below are a pilot:
more kinds of snow people will join the Roster later. It follows the pattern Pumpkin Hollow set
(ADR 0009, art brief §14) so most of the engine work is already done:
calendar, Newcomers, countdown, per-Creature departure.

## The idea

A town park on a snowy winter evening, where the town's snow people come
out when the room is quiet. Every snowman is a different kind: a little snow
kid, one dressed for a job, one dressed for an adventure. The Scene is about
the variety, like a snowman parade, so no one job or theme takes over. More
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
  between them (warm multicolour bulbs). Paper-snowflake banners hang from
  the lampposts.
- **Right: the sledding hill.** A gentle snowy slope with a wooden sled
  parked at the top and a few snow-covered pine trees beside it. The pines
  are plain snowy trees: no ornaments, no star on top.
- **Foreground.** A wide band of fresh snow where the snow people walk,
  with soft drifts and a few footprint trails.

### What stays out

To keep it non-religious and clear of the big holiday brands: no decorated
trees, star toppers, nativity, menorahs, kinara, candles in windows, Santa,
elves, reindeer, stockings, presents, candy canes or bow-tied wreaths. No
copyrighted snowman looks either (see "Keeping clear" below).

### Ambient Life

- Snow falling gently, in two or three sizes.
- String lights that glow and dim slowly, out of step with each other.
  Never a flash or a blink.
- Smoke curling from the town chimneys.
- Steam rising off the mugs on the warming hut's counter.
- Loose scenery that layers with the snow people, as the Hollow's pumpkins
  do: a snowball pile, a pair of mittens drying on a fence post, a small
  drift.

### Too Loud

The snow thickens into a swirling flurry that hides the square. The Arctic
already does a whiteout, so this one should feel cosier: bigger, slower
flakes rather than a blizzard.

### Note

A painted wooden sign hanging by two short chains from a lamppost arm, with
a cap of snow on top and a few string-light bulbs along its upper edge.

### Departure

The Scene's default: when the room is Too Loud the snow people are startled
and run off the edge of the Scene, as on the savanna. No Creature overrides
it, and none of them ever melts.

## The three Creatures

All three share one look so they read as one town. They face the class
front-on, so they do not turn round when they change direction (`flips:
false`). They are drawn flat and simple: plain white snowballs with no
shading, a small carrot nose, the signature eye and a pink blush. Their
outfits are what tells them apart.

| Tier     | Creature         | Slug               | Width | Motion  |
| -------- | ---------------- | ------------------ | ----- | ------- |
| Common   | Snowlet          | `snowlet`          | ~44   | `hop`   |
| Uncommon | Snow Firefighter | `snow-firefighter` | ~75   | `graze` |
| Rare     | Snow Astronaut   | `snow-astronaut`   | ~80   | `graze` |

Widths are against a 1920px-wide Scene, like the other Rosters. Slugs are
unique across every Scene (checked against the existing Rosters).

### Common: the Snowlet

The classic: a little snow kid, two snowballs tall, with a knitted bobble
hat and a long striped scarf whose tail flaps as it hops. Twig arms, a short
carrot nose, two coal buttons. It hops in short bouncy hops with long sits
between, like the Hollow's toad.

- Parts: `part-arms` (the twigs wave), `part-tail` (the scarf end).
- Listening pose: it sits still and holds its mittens together in front.

### Uncommon: the Snow Firefighter

A snowman dressed for duty: a red firefighter's helmet with a plain brass
shield (no number, no text), a tan coat with two yellow reflective bands
and a red collar, and red mittens. It carries nothing. It ambles slowly
with long stops, gliding on its bottom snowball.

- Parts: `part-arms` (the two sleeves).
- Listening pose: stands to attention and tips its helmet to the class.

### Rare: the Snow Astronaut

Built like the firefighter, so the two read as a pair: a snowman in an
orange space suit with a slate collar ring and hem, a cream chest panel
with two big buttons, cream gloves, and a slate backpack showing behind its
shoulders. A round glass bubble helmet with a white rim sits over its
snowball head, so the whole face shows. One arm is raised in a wave. It
stands on the snow like the others; it does not float.

- Parts: `part-arms` (the two sleeves; the raised one waves).
- Listening pose: lowers its arm and stands still, facing the class.

## When it runs

Today is Tuesday 8 December 2026. A proposal, using the Hollow's calendar
shape (opening Roster, then one Newcomer per unlock day, then a countdown):

| Date            | What happens                                         |
| --------------- | ---------------------------------------------------- |
| Sun 13 Dec      | Opens with the Snowlet                               |
| Wed 16 Dec      | Newcomer: the Snow Firefighter                       |
| Fri 18 Dec      | Newcomer: the Snow Astronaut (last day before many schools break) |
| after 18 Dec    | Countdown, covering winter break                     |
| Sat 16 Jan 2027 | Last day; it closes the day after                    |

Running into January gives classes that come back from break a week or two
with the whole Scene. A snowman Scene still makes sense in January, which a
Christmas one would not.

## More snowman kinds, later

The backdrop is general, so new kinds can be added in later years or as
extra Newcomers without redrawing anything: a snow chef with a tall hat and
wooden spoon, a snow skater gliding on the pond, a snow painter with a
beret and easel, a snow doctor, a snow knight in a pot helmet, a snow
musician with a drum.

## Keeping clear of other people's designs

No Frosty the Snowman look (no black top hat with a flower, no corncob
pipe, no button nose; and don't use the name "Frosty"). No Olaf (no
separated floating head pieces, no buck tooth, no twig hair tuft). The
firefighter's gear is generic, with no real fire department's patch, logo or
colours, and the astronaut's suit has no real space agency's flag or logo.

## Open questions

1. **Only one Common.** Every other Scene has seven to nine Commons, so a
   full Session here would be mostly Snowlets. Options: let each Snowlet
   arrive in a different hat-and-scarf colour (a small engine change), or
   bring in some of the kinds above as extra Commons.
2. **Which kinds.** The firefighter and astronaut are suggestions; any two
   from the "later" list could swap in.
3. **Dates.** The table above assumes most schools break around 19 December.
   Change to suit.
4. **Name.** "Snowdrift Square" is a working name.

## Rough build order

1. Backdrop and Ambient Life (`src/lib/scenes/winter/`), Note look, Too Loud
   flurry. Add `winter` to `SceneId`.
2. The three Creatures and their listening poses.
3. A `winter/calendar.ts` with the dates above, reusing the Hollow's
   Newcomer and countdown logic (likely worth making that logic shared
   rather than copying it).
4. Art brief §15 and an ADR note that a second Limited-time Scene exists;
   update `CONTEXT.md`'s Scene and Limited-time Scene entries.

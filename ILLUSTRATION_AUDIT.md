# Technique illustration review — 14 December 2026

## Scope and evidence

All 466 base catalogue recipes loaded from index.html in production script order.
Rendered Get Ready for each recipe and 2,373 cooking steps (7,465 separately rendered
action sentences and 3,817 ingredient prep notes) at four portions.
All 1,244 rendered technique image references point to existing files. Visually
checked the artwork contact sheets for all 59 WebP technique files (58 exposed
by the UI, one intentionally suppressed duplicate). This is a catalogue-wide
automated screen and asset inspection, not a manual mobile walk-through of every
action or appliance/portion variant.

## Corrections

- Bell pepper pieces, squares and chunks now show the dice guide rather than
  the deseed-only card. Halving for stuffed peppers still shows deseeding.
- Lengthways carrot matchsticks use the baton illustration; round slices do not
  also show a redundant peeling card.
- Halloumi cubes no longer show the slice card.
- Already-cut potatoes and tossing prepared squash/onions do not get cutting
  guides; assembling equipment no longer displays a whisking guide.
- Reserving bean liquid does not show a drain-and-rinse picture.
- Muffin paper cases do not show a parchment-lining guide.
- Halloumi couscous: half-moon courgette, deseed pepper and dice pepper images
  now appear beneath their specific sentences rather than the opening summary.

## New illustration backlog (not yet created)

Approved artwork must remain consistent with the existing square cream-paper
cards, bold dark-green heading, short instructional caption, clear hand-drawn
ingredient/equipment visuals, and no unrelated recipe step numbers. Show the
actual end result and place each card directly under the relevant action.
Do not repurpose cheese grating for other ingredients or sliced halloumi for cubes.

Prioritise beginner cooking techniques currently matched by the app but lacking
approved full-colour WebP artwork: gentle simmer, softened onion, draining hot
pasta/vegetables, meat doneness check, mashed potato, browning mince or meat pieces,
boiling potatoes, pasta and rice, wilting spinach, and making roux/adding milk.
Also candidate missing prep guides: citrus zest (avoid white pith), grating
carrot/cucumber/apple/onion, halloumi cubes, cucumber rounds/half-moons,
flour–egg–crumb coating, meatball shaping, and muffin paper cases.
Legacy SVG artwork is not automatically surfaced; it does not match the approved
visual style. The catalogue test reports match frequencies for these suppressed
legacy keys as a prioritisation aid, not exact verified counts of missing placements.

## Regression

Run `node tests/illustrations.cjs`, `node tests/task-illustrations.cjs` and
`node tests/illustration-catalogue.cjs`. Existing placement tests exercise 2,
4 and 6 portions and task reordering; the catalogue test covers all loaded base
recipes and verifies image files. New artwork must be visually checked before
approval, then tested in the applicable task and Get Ready screens.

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

## 20 December 2026 — preparation coverage pass

Screened all 466 base recipes, 3,817 Get Ready notes and 2,374 cooking steps (7,695 action sentences). Visually inspected contact sheets of the 59 existing WebP assets. The baseline matcher selected an approved visual on 1,006 prep notes. The updated matcher selects an approved visual on 1,111 notes, including 126 notes using one or more of eight new illustrations. 142 prep rows changed. This is automated coverage, not a manual sign-off of each recipe or variant. The asset review and regression tests do not establish that every placement is correct.

Added matching Cooking School lessons and new WebP artwork for citrus zest, citrus juice, baby potato halves, cucumber rounds, carrot grating, cucumber grating, halloumi cubes and dry rice rinsing. Corrected ingredient-row leakage from shared preparation notes (cheese on butter/yoghurt, pepper/onion on beef mince), fresh pepper diagrams on jarred roasted peppers, beef strips on lamb and incorrect/redundant carrot shape cards. All eight newly illustrated lessons render in Cooking School. Rejected a generated garlic-grating panel because its finger position was too close to the grater.

Outstanding: additional distinct prep techniques need artwork, including garlic grating and pressing, onion and apple grating, slicing cabbage, washing leaves/produce, draining sweetcorn and tuna, citrus wedges, halving strawberries and tomatoes, and meatball shaping. Routine weighing, counting, refrigeration and notes that describe no action should not get misleading prep pictures. Verify remaining unmatched notes and appliance/portion variants, then manually check mobile placement. No claim of full prep coverage is made.

The illustration matcher tests, task placement tests and catalogue render checks pass (66 exposed approved guides, 1,398 rendered references across the catalogue). The new guides have caption/three-step text in the shared catalogue, with recipe-specific instructions taking precedence.


## 21 December 2026 — cut geometry and wording spot audit

Visually inspected 40 current halving, quartering, wedge, baton and carrot-plank image files (20 halving files including the reported mushroom artwork, and 20 related-cut files). Four halving action illustrations depicted a blade entering an already halved ingredient, effectively quartering or slicing it. Replaced mushroom, aubergine, courgette and large tomato action artwork with visually checked images showing a whole ingredient being cut centrally, with two completed halves alongside. The courgette is trimmed, and the tomato stalk removed, as the written steps specify. Retained the distinct approved carrot plank and baton artwork and the separate tomato finished-result card.

Corrected action matching for singular tomato as well as plural tomatoes, including cherry tomato. Added and ran `node tests/halving-illustrations.cjs`: 18 exact-action selection checks and four halving file/render-reference checks passed locally. This is a targeted visual and matching audit; the remaining illustrations, every recipe placement, and mobile layouts still require review. The automated checks do not assess artwork geometry or hand safety; review those visually before any image is approved.

## 21 December 2026 — second pass: exact cuts, cooking-state pictures and navigation

Screened all 466 base recipes, 3,817 Get Ready rows and 2,374 steps (7,695 action sentences), and visually inspected contact sheets for 96 additional action pictures and 48 guides without separate action photographs. The contact-sheet pass is not a full-size visual sign-off for every asset. The previous halving audit is retained.

Corrected conflicting beef artwork on the Greek lamb traybake by excluding non-beef steak types from the generic steak rule. Replaced the baby-potato quartering and parsnip half-moon visuals with dedicated action and finished-result images; the potato lesson shows the initial halving and then the second cut. New asset filenames prevent previously cached incorrect images from being reused.

Added four photorealistic cooking technique examples (gentle simmer, softened onions, mashing plain cooked potatoes, wilted spinach), with action-level guards to suppress misleading timing, already-prepared and unrelated-food references. The examples are not recipe photographs. Added natural fifths to whole-ingredient portion wording without changing exact quantities, including delicate baking ingredients.

Kept all 179 School lessons; the category chooser collapses when a category is picked or a global search is entered. Cooking School is directly accessible from Recipes; duplicate Drinks shortcut removed from the former More to explore section, and estimated cost information stays in Filter and sort recipes.

All local illustration, School, task, household split, mixed-method, soup, home-cooked meal, portion wording and release-asset tests passed. The full catalogue render found 159 approved guides and 3,211 references to existing technique files (up from 155 and 2,752 in the initial render). All 466 public and 5 saved-only recipe pages regenerated and passed the generated-page check. Illustration regressions have been added to the page regeneration workflow. Local Chromium executable was unavailable, so this pass does not include a manual phone-size layout sign-off.

Still pending: remaining cooking technique photography (the matcher reported 13 unillustrated categories, including roasting, temperature probing, hot draining, boiling potatoes, pasta and rice, browning meat, reducing sauces, roux and milk sauces), remaining full-size visual and recipe-specific mobile placement inspections, appliance and portion-variant visual checks, and physical kitchen testing. Never mark recipes kitchen-tested on the basis of software tests or generated imagery.

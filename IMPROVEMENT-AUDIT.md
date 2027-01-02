# Improvement programme — tracked audit
Started 2 January 2027. Each item requires evidence before being marked complete. "Kitchen-tested" only means actual documented home cooking, not software or desk testing.

## Phase 1 — User journey (in progress)
Baseline inspected on production 2 January: Home, Cook Tonight, Recipes, Meal Planner, Shopping, Pantry, Household, Settings, Cooking School; sampled Paprika chicken with chips and baked beans through Get Ready and all three Cook Along steps, without confirming stock use or editing the live household's pantry or meal plan.
- [x] Reproduced no-results query "chicken chips and beans" despite the matching existing recipe.
- [x] Reproduced breakfast-first Cook Tonight ordering.
- [x] Identified pantry suggestion base-recipe exclusion bypass in source.
- [x] Added compact dinner suggestions, persistent shopping status and reduced duplicated Home shortcuts.
- [x] Reviewed existing meal planner date strip, pantry review, shopping groups and locally saved family preferences; retain existing behavior/data.
- [ ] Verify first-time flow and layout at narrow mobile sizes (320–430 CSS px), tablet and desktop.
- [ ] Verify actual choose → plan → shopping → Get Ready → cook → serve → pantry review in an isolated test household; preserve real user state.
- [ ] Check keyboard/accessibility, back navigation, empty/loading/error states and performance with full catalogue; continue screen-specific fixes.

## Phase 2 — Planning and discovery (in progress)
- [x] Natural-language multi-term recipe search with labelled related suggestions, including the existing paprika chicken recipe; ingredient/app filters remain upstream.
- [x] Dinner-first ordering in Cook Tonight; pantry ready and nearly-ready buckets preserved.
- [x] Fixed exclusion enforcement on pantry suggestions for base and alternate variants.
- [ ] Automatic weekly plans: preview before applying; budget (ingredient-use estimate), portions/diet/appliances/time/stock; do not overwrite existing meals; support individual swaps. Verify stock allocation across multiple meals.
- [ ] Propagate household preferences and ingredient exclusions consistently across every discovery and planning surface.

## Phase 3 — Cook Along (pending)
- [ ] Catalogue-wide recipe/method/alternative/portion audit with verified counts; equipment and exact quantities, sequencing, timer and reminders, readiness, safety.
- [ ] Verify UK authoritative guidance before revising safety. Record genuine kitchen tests separately.
- [ ] Improve optional spoken guidance and background/locked-screen alert tests on Android.
- [ ] Representative accurate visuals for approval before bulk replacement.

## Phase 4 — Pantry/shopping (pending)
- [ ] Bulk staples entry, actual pack quantities and stock reconciliation; preserve deductions, dates and existing data.
- [ ] Explore barcode/receipt scanning without paid integrations; require user confirmation.
- [ ] Use-soon ideas, use-by guidance, ingredient-use versus full-pack costs; explore legitimate retailer integration.

## Phase 5 — Cooking School (pending)
- [ ] Structured learning pathway and practice recipes; submit representative illustration/animation samples for approval.

## Phase 6 — Family (pending)
- [ ] Preferences, votes, favourites, feedback; secure sync research; backup/restore test before any migration.

## Phase 7 — Creator Studio (pending)
- [ ] Owner-only access: enforce server-side authorization, not just a hidden link. Existing public Studio requires remediation.
- [ ] Separate long/short templates, 1080p landscape/vertical, genuine 15–60s Shorts, optional rights-cleared audio, thumbnails and upload metadata, brand separation.
- [ ] One complete YouTube guide + four distinct Shorts for approval; play through each export, verify instructions/portions/visuals/timing/audio; do not publish.
- [ ] Prioritize documented kitchen-tested promotional recipes.

## First increment verification
- Node syntax checks passed for app.js and recipe-search.js before the small final Home wording/order adjustment.
- Focused search regression checks passed for independent/reordered terms, exact and related matching, explicit exclusion, avoidance-query handling, empty query. The production catalogue and browser must still be retested after deployment.
- No paid services, migrations, recipe additions, pantry deductions or household setting changes made in this increment.

- Preview deployment READY; protected Vercel fetch returned 200 and exact app.js and recipe-search.js contents matched branch source.
- Production commit 392f02a6dfafb03a1f3da5ab48e7d279e3e4d096, deployment dpl_8B12nsgkXoxwTvFn3XTpABZzvvLa READY, production alias assigned. Live desktop browser verified Home with Today’s meals, shopping empty state and three dinner suggestions; Recipes query “chicken chips and beans” returns Paprika chicken with chips and baked beans; Cook Tonight lists dinner-tagged choices first. No app-origin console errors observed during this smoke test (browser extension logged unrelated errors).
- Remaining verification: narrow mobile screens, accessibility and isolated end-to-end plan, shopping, Cook Along and pantry deduction test; full preference propagation and full-catalogue review not yet complete.

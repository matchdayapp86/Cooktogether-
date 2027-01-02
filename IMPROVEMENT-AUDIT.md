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
- [x] Verified choose → plan → shopping → Get Ready → cook → serve → pantry review in an isolated Vercel preview household; mobile viewport confirmation remains separate.
- [ ] Check keyboard/accessibility, back navigation, empty/loading/error states and performance with full catalogue; continue screen-specific fixes.

## Phase 2 — Planning and discovery (in progress)
- [x] Natural-language multi-term recipe search with labelled related suggestions, including the existing paprika chicken recipe; ingredient/app filters remain upstream.
- [x] Dinner-first ordering in Cook Tonight; pantry ready and nearly-ready buckets preserved.
- [x] Fixed exclusion enforcement on pantry suggestions for base and alternate variants.
- [x] Automatic weekly plans: preview before applying; budget (ingredient-use estimate), portions/diet/appliances/time/stock; do not overwrite existing meals; support individual swaps. Verified stock allocation in regression tests; preview/apply/swap/shopping flow tested on Vercel.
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
- [ ] Owner-only access: server-side authorization implemented and live fail-closed, public static Studio removed. Await owner setting Vercel password and actual login check.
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

## Second increment verification (2 January 2027)
- Isolated Vercel preview, first-time appliance selection (hob, oven, microwave), natural-language search, add two-portion paprika chicken dinner, five shopping requirements, mark bought, review actual packs, add to Pantry, return Home, Get Ready, all 3 guide screens, serving, finish and confirm ingredient usage. Test stock 1,000g potatoes, 500g chicken, 10 tbsp oil, 2 tbsp paprika, 1 tin beans → 550g, 200g, 8 tbsp, 1.67 tbsp, 0.25 tin. Saving the identical cooked correction left all balances unchanged. No real user data changed; no food actually cooked. Timer controls and instructions inspected; no timed physical cooking or locked-screen test.
- Findings: split oil displayed twice as 2 tbsp instead of 1 tbsp; paprika uses canonical stock tbsp rather than tsp (phase 4 unit/pack review); cooked planner displayed Resume Cook Along; Swap meal hidden behind options. Second increment adds exact split oil amounts in overview and guide (1, 2, 4, 6 portions tested), direct Swap meal and no Resume CTA for cooked meals.
- Weekly planner implementation with preview, 7- or 21-slot plan, selected week, ingredient-use budget including existing meals, max time, portions, strictest household diet, avoidance terms, likes/votes/favourites, ingredient exclusions and recorded appliances; per-key stock reserved for existing meals and consumed across suggestions; only empty slots applied, atomic save, stale preview guard. Logic regression tests on all 555 actual recipes pass (tests/weekly-planner.cjs). Preview UI, apply, swapping and production verification recorded below.
- Mobile browser widths remain unverified: local Chromium executable is missing; cloud browser has desktop viewport only. Responsive CSS added for planner and mobile physical-device test still required.

- Vercel preview interaction passed: generated 7 vegetarian dinners for two people, max 45 minutes, £35 ingredient-use target; 7 new, 0 unfilled, £19.22 estimated. Applied all seven, swapped Saturday dinner to lentil cottage pie, retained two portions, and viewed consolidated shopping list (35 items to buy). Manual swap can override generation preferences/time; this is a remaining UX follow-up (warn/show constraints). Production verification recorded below.

## Third increment verification (2 January 2027)
- Planner production commit fe9a90a990d3843d4a01a280b3de4e362a50e583, deployment dpl_7KKZgCuGTp38k5BGZgt8cY96KDmk READY with public alias. Subsequent owner Studio deployment retained planner code (public app.js 200, contains weekly planner). Live browser Home and Meal Plan opened with 'Plan a week automatically' and all week/time/diet options; no live household data written.
- Creator Studio server-only HTTP Basic authentication (username owner; high-entropy Vercel environment variable CREATOR_STUDIO_PASSWORD, minimum 24 characters). Local Node authorization test passed: missing/short configuration denies access, wrong/missing credentials 401 with challenge, valid dummy credential 200, no password leak, HEAD no body, unsupported method denied, no-store. Public static HTML/JS removed; navigation link removed. Preview dpl_AoSfaPWN8b2RuqV5iTBhAF8XmSFk and production dpl_ADNDTbMhoNa3QjpcBBdNuQZeTpCQ READY; production / 200, /app.js 200, /creator-studio and /creator-studio.html 503 (fail-closed), /api/creator-studio and /api/creator-studio.mjs 503, /creator-studio.js 404. Owner must configure password on Vercel then redeploy; actual owner sign-in still pending. Historical downloads cannot be revoked; legacy deployments should be independently reviewed for access. No payment or migrations.
- Mobile executable still unavailable (Chromium wrapper exists but /usr/lib/chromium/chromium missing). Physical Android/narrow viewport checks remain pending. Full recipe catalogue physical tests, phase 3–6 and video production remain pending.

## Fourth increment verification (2 January 2027)
- Phase 3 started with serving/leftover safety: FSA guidance checked at https://www.gov.uk/government/publications/how-to-chill-freeze-and-defrost-food-safely/how-to-chill-freeze-and-defrost-food-safely and https://www.gov.uk/government/publications/home-food-fact-checker/home-food-fact-checker#rice . Added optional finish-screen guidance for safely cooling and storing cooked leftovers, with rice-specific timing. Node app.js syntax and targeted panel assertions passed. Isolated Vercel preview dpl_9Cdt9JssqY4Aa31Bm9rHYtaWqjqA: opened paprika chicken, Get Ready, all three guide steps, final screen, expanded leftover details; both guidance links and Finish & update Pantry button visible. No food cooked or pantry deduction performed for this screen check. Production commit ebdb01ed97fbf2df72dd3086b693ab654adea11b, deployment dpl_2PCdXtKDWQpy6Lkxcdo8ehaqbtCg READY with public alias. Verified public / and /app.js 200; leftovers panel and planner present; Studio remains blocked (503). Full recipe safety and portion audits, appliance variations, real kitchen tests and phone timer testing remain open.

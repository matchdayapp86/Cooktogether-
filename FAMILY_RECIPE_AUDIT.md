# Everyday family dinner audit — 26 December 2026

Scope: all 39 `family-` recipe IDs (26 dinners and 13 burgers), not a physical kitchen test. No new recipes, no removed recipes, and no new turkey recipes. The public catalogue remains 505 recipes.

## Editorial checks

- Reviewed the start-to-finish method, ingredient forms, split measures, raw handling, equipment, heat and doneness, serving and estimated time for every family recipe.
- Separated overlapping cooking starts from final food safety checks and updated the time estimates where necessary. Pasta and rice now use their packet timing, not a standalone 2-minute deduction reminder.
- Nine bakes/pies have serving-adjusted oven-dish suggestions, with headroom for larger batches.
- All 13 burgers have distinct prep, burger shaping or fillet coating, wedge timing, cooking and serving stages. The lentil, chickpea and black bean patties use commercially cooked drained pulses and more practical mix sizes. Use a clean food thermometer for egg-bound patties.
- Normalised passata to grams, sausage quantities to whole sausages, and tinned lentils to tins (restored an available ingredient cost estimate). Split step quantities are scaled using the existing ingredient quantity engine. Fractional eggs have preparation guidance.
- Clarified packaged-ingredient allergen checks, chilled ingredients, cross-contamination, raw meat/fish and cooked-component labels. Do not rely on ingredient names alone to establish suitability for an allergy.
- The existing long-braise rice handoff now explicitly tells cooks to check the packet before starting their side. Existing tests were amended for the genuine catalogue additions and the original single-portion drinks scope, not to suppress any failing food safety assertions.

### Recipe-by-recipe coverage

| Recipe family | Specific review |
|---|---|
| Chicken & bacon pasta bake, sausage & bacon pasta bake | Fully cook meat, then sauce and timed undercooked pasta, then bake in scaled dish. |
| Chicken & chorizo pasta, creamy turkey & mushroom pasta, garlic mushroom pasta | Start pasta near the end of sauce preparation; reserve water; heat the finished sauce. |
| BBQ chicken rice, creamy garlic pork rice | Align packet rice cooking with protein and sauce; final hot checks. |
| Chicken & broccoli cheese bake | Blanch broccoli, cook chicken and sauce, bake, boil new potatoes alongside. |
| Beef meatballs & onion gravy | Shape the balls, brown safely, time potato boil with gravy, check meatballs before serving with peas. |
| Loaded beef chilli wedges | Roast then top with cooked thick chilli and melt cheese; split oil and seasoning. |
| Sausage & vegetable casserole | Part-cooked plate is never reused for cooked food; simmer and check each sausage. |
| Lamb & onion gravy, lamb & potato curry | Lamb shoulder, gentle braise, tenderness and safe temperature before serving sides. |
| Turkey bolognese, smoky turkey chilli | Packet spaghetti/rice and final minced poultry check. |
| Turkey bacon leek pie, cheese potato onion pie | Chilled pastry, scaled pie dish, wash and steam vents, bake centre check; peas near end. |
| Turkey meatball mozzarella pasta bake | Bake meatballs, sauce and pasta timers, separate meatball check, finish bake. |
| Garlic turkey steaks | Even thickness, potato and pea coordination, safe poultry temperature. |
| Honey BBQ turkey wraps | Grated slaw separate from raw turkey, cooked strips and freshly glazed filling. |
| Salmon broccoli pasta, cod parsley mash, tomato cheddar fish | Fish fillet thickness and thawing, separate oven and side timers, final opaque/flaking/hot check. |
| Cauliflower broccoli cheese | Part-cook vegetables and make cheese sauce; roast potatoes and bake together. |
| Roast vegetable mozzarella pasta | Even veg, separate roast and pasta timing, appropriately sized bake dish. |
| Chickpea potato curry | Ready-cooked pulses, tender potatoes, hot rice. |
| Bacon, pork apple, mint lamb, turkey cheese, BBQ onion mince burgers | Even patty size, batch cooking, cooked toppings, temperature and ready wedges. |
| Southern chicken, peri-peri chicken, crispy cod tartare burgers | Toppings kept away from raw fish/poultry, coating, thickness, independent oven cook and safety checks. |
| Halloumi and portobello garlic burgers | Cheese/vegetable cooking times, no excess salt on halloumi, hot wedges. |
| Mushroom lentil, black bean sweetcorn, chickpea carrot burgers | Ready-cooked pulses, moisture control, measured egg, firm chilled patties and doneness. |

## Reference benchmarks

Food safety: Food Standards Agency [Cooking your food](https://www.food.gov.uk/safety-hygiene/cooking-your-food), [cross-contamination](https://www.food.gov.uk/safety-hygiene/avoiding-cross-contamination), [food allergy and intolerance](https://www.food.gov.uk/safety-hygiene/food-allergy-and-intolerance), and [beef burger advice](https://www.food.gov.uk/sites/default/files/media/document/beef-burger-advice-industry.pdf). See also [FSA rice safety guidance](https://www.food.gov.uk/print/pdf/node/4286).

Timing and preparation ranges cross-checked against comparable UK recipes: Good Food [chicken pasta bake](https://www.bbcgoodfood.com/recipes/chicken-pasta-bake), [meatball pasta bake](https://www.bbcgoodfood.com/recipes/meatball-pasta-bake-pasta-al-forno), [railway lamb curry](https://www.bbcgoodfood.com/recipes/railway-lamb-curry), [fish and chip traybake](https://www.bbcgoodfood.com/recipes/fish-chip-traybake), [turkey mushroom pies](https://www.bbcgoodfood.com/recipes/turkey-mushroom-pot-pies), [lamb and chickpea burgers](https://www.bbcgoodfood.com/recipes/lamb-chickpea-pitta-burger), Tesco [baked fish burgers](https://www.tesco.com/recipes/en-GB/recipe/baked-fish-burgers), [meatballs](https://www.tesco.com/recipes/en-GB/recipe/classic-meatballs-with-tomato-sauce). The app instructions are independently authored estimates; the sources do not validate these exact dishes.

## Automated verification

`node tests/everyday-expansion.cjs` runs the actual application logic with simulated DOM and storage: all new recipes, 152 current cooking stages, 912 step renders and 234 prep renders at 1/2/3/4/6/8 portions; 2,796 shopping quantity checks; 78 actual pantry deduction and correction scenarios; 139 timer starts and 417 independent extensions; 168 non-thermometer guidance renders; 21 packet-timer controls. The test runs automatically in the recipe-page refresh workflow.

Other checks: full recipe content audit, nutrition estimates and references, cost estimates, mixed-method warnings, shopping/pantry and plan behaviour, illustration matching, recipe search, timers, asset and generated-page consistency. Full real-browser Playwright tests could not start because the local Chromium executable was absent. Native Android hardware notification, touch layout, all individual photos, taste and physical doneness in real kitchens remain unverified. Preserve Kitchen test pending.

## Final live-browser follow-up
- Checked the mushroom and lentil burger detail and opened Get Ready in the deployed browser. Corrected the repeated centre wording, ensured all breadcrumbs are accounted for in the single patty-shaping stage, and removed the meat-specific fallback and misleading potato/chicken technique illustrations from plant patties. Added targeted regression assertions for all three pulse-based burgers.

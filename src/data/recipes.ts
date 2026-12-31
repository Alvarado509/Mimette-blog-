import { Recipe } from '../types/content';
import { IMAGES } from './categories';

export const RECIPES: Recipe[] = [
  {
    slug: 'crispy-lemon-herb-chicken-thighs',
    title: 'Crispy Lemon-Herb Chicken Thighs with Olives & Shallots',
    shortDescription:
      'Golden cast-iron chicken thighs braised gently in pan juices with sweet caramelized shallots, briny green olives, charred lemon, and fresh thyme.',
    editorialIntro:
      'There are very few weeknight dinners as dependable as a skillet of bone-in chicken thighs seared hard until the skin turns crisp and amber, then finished in the oven alongside shallots and lemons. As the citrus chars, its acidity softens into something floral and savory, blending with the olive brine and rendered chicken fat into a sauce you will want to scoop straight from the pan with warm bread.',
    image: IMAGES.chickenSkillet,
    imageAlt:
      'Cast iron skillet holding crispy golden lemon-herb chicken thighs with charred lemon halves, Castelvetrano olives, roasted shallots, and fresh thyme on a weathered oak table',
    aspect: 'portrait',
    primaryCategory: 'high-protein',
    categories: ['high-protein', 'one-pan-meals'],
    dietaryTags: ['Gluten-Free', 'Dairy-Free', 'High Protein'],
    prepTimeMinutes: 12,
    cookTimeMinutes: 35,
    totalTimeMinutes: 47,
    servings: 4,
    difficulty: 'Easy',
    proteinGrams: 38,
    nutritionEstimate: {
      calories: 460,
      proteinGrams: 38,
      carbsGrams: 9,
      fatGrams: 30,
      fiberGrams: 2,
      note: 'Estimated per serving using standard USDA weights for skin-on bone-in chicken thighs; not lab-verified.',
    },
    publishedDate: '2026-10-14',
    updatedDate: '2026-12-08',
    author: 'Mimette Editorial Kitchen',
    trending: true,
    keywords: ['chicken thighs', 'one pan chicken', 'high protein dinner', 'lemon herb', 'olives', 'cast iron'],
    equipmentNote: 'A 12-inch oven-safe cast-iron or stainless-steel skillet gives the crispiest skin and deepest pan sauce.',
    ingredients: [
      { id: 'c1', amount: 2, unit: 'lb', name: 'bone-in, skin-on chicken thighs', note: 'patted thoroughly dry (about 4–6 thighs)', group: 'Main' },
      { id: 'c2', amount: 1.25, unit: 'tsp', name: 'kosher salt', note: 'plus more to taste', group: 'Main' },
      { id: 'c3', amount: 0.5, unit: 'tsp', name: 'freshly cracked black pepper', group: 'Main' },
      { id: 'c4', amount: 1, unit: 'tbsp', name: 'extra-virgin olive oil', group: 'Main' },
      { id: 'c5', amount: 4, unit: '', name: 'medium shallots', note: 'peeled and halved lengthwise', group: 'Aromatics & Pan Sauce' },
      { id: 'c6', amount: 0.75, unit: 'cup', name: 'Castelvetrano green olives', note: 'pitted and gently smashed', group: 'Aromatics & Pan Sauce' },
      { id: 'c7', amount: 1, unit: '', name: 'large lemon', note: 'halved crosswise, seeds removed', group: 'Aromatics & Pan Sauce' },
      { id: 'c8', amount: 6, unit: 'sprigs', name: 'fresh thyme', group: 'Aromatics & Pan Sauce' },
      { id: 'c9', amount: 3, unit: 'cloves', name: 'garlic', note: 'lightly crushed with the flat of a knife', group: 'Aromatics & Pan Sauce' },
      { id: 'c10', amount: 0.5, unit: 'cup', name: 'low-sodium chicken broth', note: 'or dry white wine', group: 'Aromatics & Pan Sauce' },
    ],
    substitutions: [
      {
        ingredient: 'Castelvetrano olives',
        alternative: 'Green Cerignola olives or capers (use 2 tablespoons drained)',
        note: 'Both add gentle salinity without overpowering the roasted shallots.',
      },
      {
        ingredient: 'Chicken broth',
        alternative: 'Dry white wine such as Sauvignon Blanc or Pinot Grigio',
        note: 'Simmer 2 minutes longer on the stovetop to cook off the alcohol before roasting.',
      },
      {
        ingredient: 'Fresh thyme',
        alternative: 'Fresh rosemary (2 sprigs) or 1 teaspoon dried oregano',
        note: 'Add woody herbs carefully so their fragrance complements rather than dominates the lemon.',
      },
    ],
    instructions: [
      {
        step: 1,
        title: 'Heat the oven and dry the chicken',
        body: 'Preheat the oven to 425°F (220°C). Use paper towels to pat every chicken thigh completely dry, especially across the skin side. Season generously on all sides with kosher salt and freshly cracked black pepper.',
        tip: 'Dry skin browns instead of steaming. If you have 20 minutes, let the seasoned thighs sit uncovered on the counter while the oven warms.',
      },
      {
        step: 2,
        title: 'Render and crisp the skin',
        body: 'Warm the olive oil in a 12-inch cast-iron skillet over medium heat until it shimmers lightly. Lay the chicken thighs skin-side down in a single layer without crowding. Cook undisturbed for 8 to 10 minutes, until the skin is deeply golden and releases easily from the skillet.',
      },
      {
        step: 3,
        title: 'Char the shallots and lemon',
        body: 'Flip the chicken thighs skin-side up. Tuck the halved shallots cut-side down, the lemon halves cut-side down, and the smashed garlic cloves into the gaps around the chicken. Cook 2 minutes more on the stovetop so the shallots pick up a light sear.',
      },
      {
        step: 4,
        title: 'Deglaze and nestle the olives',
        body: 'Pour in the chicken broth around the sides of the pan (avoid pouring it over the crispy skin), scraping up any browned bits with a wooden spoon. Scatter the Castelvetrano olives and tuck the fresh thyme sprigs throughout the skillet.',
      },
      {
        step: 5,
        title: 'Roast until tender and glossy',
        body: 'Transfer the skillet to the oven and roast for 20 to 25 minutes, until an instant-read thermometer inserted into the thickest part of a thigh registers 175°F (80°C) and the shallots are jammy and tender.',
      },
      {
        step: 6,
        title: 'Rest and squeeze charred lemon',
        body: 'Let the chicken rest in the skillet for 5 minutes. Before serving, squeeze half of one charred lemon gently over the pan juices (avoiding the crispy skin so it stays snappy) and serve directly from the skillet.',
      },
    ],
    cookingTips: [
      'Resist poking or sliding the thighs during the first 8 minutes. They will naturally unstick once the skin renders and crisps.',
      'Chicken thighs remain juicy at higher internal temperatures than chicken breasts—roasting to 175°F helps connective tissue soften cleanly.',
      'Serve alongside warm sourdough, steamed farro, or a crisp fennel salad to catch every spoonful of the lemon-olive pan jus.',
    ],
    storageAndReheating: [
      'Refrigerate leftover chicken, shallots, olives, and pan juices in an airtight container for up to 4 days.',
      'To preserve crisp skin when reheating, warm the chicken in a 375°F (190°C) oven or air fryer for 10 to 12 minutes, spooning the pan juices around the base once warm.',
      'Leftover shredded meat is wonderful tossed into warm grains or a simple arugula salad the following afternoon.',
    ],
    faqs: [
      {
        question: 'Can I use boneless, skinless chicken thighs instead?',
        answer: 'Yes. Sear them 4 minutes per side, add the aromatics and broth, and reduce the oven roasting time to 12 to 15 minutes until they reach 165°F–170°F internally.',
      },
      {
        question: 'Why does my chicken skin turn soggy in the oven?',
        answer: 'Two things cause soggy skin: adding broth directly on top of the thighs, or using a skillet that is too small so the skin sits submerged in liquid. Keep the pan sauce shallow around the lower half of the thighs.',
      },
      {
        question: 'Is it worth leaving the lemon halves in the skillet?',
        answer: 'Definitely. High heat caramelizes the lemon’s natural sugars, mellowing sharp sourness into a savory roasted citrus brightness that transforms the pan sauce.',
      },
    ],
    relatedSlugs: ['lemony-white-bean-tomato-skillet', 'miso-ginger-salmon-rice-bowls', 'brown-butter-sage-ricotta-gnocchi'],
  },
  {
    slug: 'miso-ginger-salmon-rice-bowls',
    title: 'Miso-Ginger Salmon Rice Bowls with Jammy Egg',
    shortDescription:
      'Flaky baked salmon glazed with sweet white miso and grated ginger over warm jasmine rice, crisp cucumber ribbons, scallions, and a softly boiled egg.',
    editorialIntro:
      'On nights when you want dinner on the table quickly without sacrificing texture or calm, this bowl hits every note. White miso caramelizes under high heat in just twelve minutes, leaving the edges of the salmon faintly lacquered and deeply savory. Pair it with cool cucumber ribbons, curled scallions, and a jammy six-and-a-half-minute egg for a balanced meal packed with natural protein.',
    image: IMAGES.misoSalmon,
    imageAlt:
      'Caramelized miso-ginger baked salmon over warm jasmine rice in a dark ceramic bowl with a halved jammy egg, shaved cucumber ribbons, scallions, and toasted sesame seeds',
    aspect: 'portrait',
    primaryCategory: 'quick-dinners',
    categories: ['quick-dinners', 'high-protein'],
    dietaryTags: ['Dairy-Free', 'High Protein', '30 Minutes'],
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    totalTimeMinutes: 25,
    servings: 2,
    difficulty: 'Easy',
    proteinGrams: 36,
    nutritionEstimate: {
      calories: 590,
      proteinGrams: 36,
      carbsGrams: 52,
      fatGrams: 25,
      fiberGrams: 3,
      note: 'Estimated per serving including half a cup of cooked jasmine rice and one large egg; not lab-verified.',
    },
    publishedDate: '2026-11-02',
    updatedDate: '2026-12-12',
    author: 'Mimette Editorial Kitchen',
    trending: true,
    quickDinner: true,
    keywords: ['salmon bowl', 'miso salmon', 'quick dinner', 'high protein', 'weeknight', 'rice bowl'],
    equipmentNote: 'A small parchment-lined rimmed baking sheet keeps the miso glaze from sticking to the pan.',
    ingredients: [
      { id: 's1', amount: 2, unit: '', name: 'salmon fillets', note: 'about 6 oz each, patted dry', group: 'Salmon & Glaze' },
      { id: 's2', amount: 2, unit: 'tbsp', name: 'white (shiro) miso paste', group: 'Salmon & Glaze' },
      { id: 's3', amount: 1, unit: 'tbsp', name: 'maple syrup', note: 'or honey', group: 'Salmon & Glaze' },
      { id: 's4', amount: 1, unit: 'tbsp', name: 'low-sodium soy sauce or tamari', group: 'Salmon & Glaze' },
      { id: 's5', amount: 1, unit: 'tsp', name: 'freshly grated ginger', group: 'Salmon & Glaze' },
      { id: 's6', amount: 1, unit: 'tsp', name: 'toasted sesame oil', group: 'Salmon & Glaze' },
      { id: 's7', amount: 2, unit: '', name: 'large eggs', note: 'chilled from the fridge', group: 'Bowls' },
      { id: 's8', amount: 1.5, unit: 'cups', name: 'warm cooked jasmine rice', group: 'Bowls' },
      { id: 's9', amount: 0.5, unit: '', name: 'English cucumber', note: 'shaved into thin ribbons with a peeler', group: 'Bowls' },
      { id: 's10', amount: 2, unit: '', name: 'scallions', note: 'thinly sliced lengthwise', group: 'Bowls' },
      { id: 's11', amount: 1, unit: 'tbsp', name: 'toasted white and black sesame seeds', group: 'Bowls' },
    ],
    substitutions: [
      {
        ingredient: 'White miso paste',
        alternative: 'Yellow miso (use slightly less honey to balance) or tahini mixed with soy sauce',
        note: 'White miso is mild and naturally sweet; red miso is stronger, so cut it down to 1½ tablespoons.',
      },
      {
        ingredient: 'Jasmine rice',
        alternative: 'Short-grain brown rice, farro, or warm quinoa',
        note: 'Whole grains add extra fiber and nutty chew alongside the soft salmon.',
      },
      {
        ingredient: 'Soy sauce',
        alternative: 'Tamari or coconut aminos',
        note: 'Makes the entire bowl effortlessly gluten-free.',
      },
    ],
    instructions: [
      {
        step: 1,
        title: 'Whisk the miso-ginger glaze',
        body: 'Heat the oven to 400°F (200°C) and line a small baking sheet with parchment paper. In a small bowl, whisk together the white miso paste, maple syrup, soy sauce, grated ginger, and toasted sesame oil until smooth and spreadable.',
      },
      {
        step: 2,
        title: 'Glaze and bake the salmon',
        body: 'Place the salmon fillets on the parchment-lined sheet. Spoon half of the miso glaze evenly over the tops and bake for 10 to 12 minutes, until the salmon flakes easily with a fork and the edges turn lightly blistered.',
        tip: 'Switch to the broiler for the final 60 seconds if you want deeper caramelization—watch closely so the maple syrup does not scorch.',
      },
      {
        step: 3,
        title: 'Boil the jammy eggs',
        body: 'While the salmon bakes, bring a small saucepan of water to a gentle boil. Lower the chilled eggs gently into the water with a slotted spoon and simmer for exactly 6 minutes and 30 seconds. Transfer immediately to a bowl of ice water for 3 minutes, then peel and halve.',
      },
      {
        step: 4,
        title: 'Prepare the crisp toppings',
        body: 'Peel the cucumber lengthwise into delicate ribbons. Soak the thinly sliced scallions in cold water for 2 minutes if you want them softly curled and mild, then drain well on a paper towel.',
      },
      {
        step: 5,
        title: 'Assemble warm bowls',
        body: 'Divide the warm jasmine rice between two shallow bowls. Set a miso-glazed salmon fillet over the rice, arrange the cucumber ribbons and curled scallions alongside, tuck in each halved jammy egg, and finish with toasted sesame seeds.',
      },
    ],
    cookingTips: [
      'Lower eggs into already simmering water straight from the refrigerator so the whites set cleanly while the yolks stay golden and silky.',
      'Leftover whisked miso glaze keeps for a week in a small jar and tastes wonderful brushed over roasted eggplant or crisp tofu.',
      'Avoid overcooking salmon: pull it from the oven as soon as the thickest section feels just firm and flakes with light pressure.',
    ],
    storageAndReheating: [
      'Store cooled salmon and rice separately from the cucumber ribbons and eggs for up to 2 days in the refrigerator.',
      'Gently reheat salmon and rice covered in a warm oven at 300°F for 8 minutes or enjoy the salmon flaked cold over fresh greens.',
    ],
    faqs: [
      {
        question: 'Can I make this dinner in an air fryer?',
        answer: 'Yes. Place the glazed fillets on a small square of parchment paper in the air fryer basket and cook at 390°F for 7 to 9 minutes depending on thickness.',
      },
      {
        question: 'Should I leave the salmon skin on?',
        answer: 'Baking skin-side down makes serving effortless—the salmon lifts cleanly away from the skin with a flat spatula when plated.',
      },
    ],
    relatedSlugs: ['crispy-lemon-herb-chicken-thighs', 'lemony-white-bean-tomato-skillet', 'brown-butter-sage-ricotta-gnocchi'],
  },
  {
    slug: 'brown-butter-sage-ricotta-gnocchi',
    title: 'Brown Butter Sage Ricotta Gnocchi with Toasted Walnuts',
    shortDescription:
      'Tender, pillowy homemade ricotta gnocchi finished in nutty brown butter with crispy fried sage leaves, toasted walnuts, and freshly shaved Parmigiano-Reggiano.',
    editorialIntro:
      'If you have always loved gnocchi but rarely have time to boil and rice potatoes, ricotta gnocchi is the quiet weeknight revelation you need. Made in a single mixing bowl with whole-milk ricotta, an egg, grated cheese, and just enough flour to hold a soft pillowy shape, these dumplings take barely twenty minutes from counter to simmering water. Nutty brown butter, crackly sage leaves, and toasted walnuts give them unmistakable depth.',
    image: IMAGES.ricottaGnocchi,
    imageAlt:
      'Shallow cream speckled bowl of homemade ricotta gnocchi tossed in brown butter with crispy fried sage leaves, toasted walnuts, cracked pepper, and shaved Parmigiano',
    aspect: 'portrait',
    primaryCategory: 'pasta',
    categories: ['pasta', 'quick-dinners'],
    dietaryTags: ['Vegetarian'],
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    totalTimeMinutes: 30,
    servings: 4,
    difficulty: 'Moderate',
    proteinGrams: 18,
    nutritionEstimate: {
      calories: 495,
      proteinGrams: 18,
      carbsGrams: 37,
      fatGrams: 31,
      fiberGrams: 2,
      note: 'Estimated per serving using whole-milk ricotta and unsalted butter; not lab-verified.',
    },
    publishedDate: '2026-10-28',
    updatedDate: '2026-11-30',
    author: 'Mimette Editorial Kitchen',
    trending: true,
    quickDinner: true,
    keywords: ['ricotta gnocchi', 'brown butter', 'sage', 'walnuts', 'homemade pasta', 'vegetarian dinner'],
    equipmentNote: 'A fine-mesh strainer lined with paper towels drains excess moisture from store-bought ricotta so you need less flour.',
    ingredients: [
      { id: 'g1', amount: 15, unit: 'oz', name: 'whole-milk ricotta cheese', note: 'drained well for 20 minutes', group: 'Ricotta Gnocchi' },
      { id: 'g2', amount: 1, unit: '', name: 'large egg yolk', note: 'plus 1 whole egg, lightly beaten', group: 'Ricotta Gnocchi' },
      { id: 'g3', amount: 0.75, unit: 'cup', name: 'finely grated Parmigiano-Reggiano', note: 'plus extra shaved curls for serving', group: 'Ricotta Gnocchi' },
      { id: 'g4', amount: 1, unit: 'cup', name: 'all-purpose flour', note: 'plus extra for dusting the counter', group: 'Ricotta Gnocchi' },
      { id: 'g5', amount: 0.75, unit: 'tsp', name: 'kosher salt', group: 'Ricotta Gnocchi' },
      { id: 'g6', amount: 0.25, unit: 'tsp', name: 'freshly grated nutmeg', note: 'optional, subtle warmth', group: 'Ricotta Gnocchi' },
      { id: 'g7', amount: 6, unit: 'tbsp', name: 'unsalted butter', group: 'Brown Butter Sauce' },
      { id: 'g8', amount: 16, unit: '', name: 'fresh sage leaves', group: 'Brown Butter Sauce' },
      { id: 'g9', amount: 0.33, unit: 'cup', name: 'walnut halves', note: 'lightly toasted and coarsely chopped', group: 'Brown Butter Sauce' },
      { id: 'g10', amount: 0.5, unit: 'tsp', name: 'freshly cracked black pepper', group: 'Brown Butter Sauce' },
    ],
    substitutions: [
      {
        ingredient: 'Walnuts',
        alternative: 'Toasted hazelnuts or pine nuts',
        note: 'Toasted hazelnuts pair remarkably well with browned butter and sage.',
      },
      {
        ingredient: 'Fresh sage',
        alternative: 'Fresh thyme leaves or finely grated lemon zest',
        note: 'Add lemon zest off the heat right before serving for a brighter profile.',
      },
      {
        ingredient: 'Whole-milk ricotta',
        alternative: 'Whole-milk cottage cheese blended completely smooth and drained',
        note: 'Increases protein gently while maintaining a tender crumb.',
      },
    ],
    instructions: [
      {
        step: 1,
        title: 'Drain the ricotta well',
        body: 'Spread the ricotta over a triple layer of paper towels set inside a colander or on a baking sheet. Blot gently with another towel and let rest 15 to 20 minutes to draw off excess whey.',
        tip: 'Wet ricotta forces you to add too much flour, which turns delicate gnocchi dense.',
      },
      {
        step: 2,
        title: 'Mix a soft dough',
        body: 'In a large bowl, stir together the drained ricotta, egg and egg yolk, grated Parmigiano-Reggiano, salt, and nutmeg. Sprinkle in the flour and fold gently with a silicone spatula just until the dough comes together. Avoid kneading.',
      },
      {
        step: 3,
        title: 'Roll and slice pillows',
        body: 'Turn the dough onto a lightly floured surface and divide into 4 portions. Roll each piece softly into a 3/4-inch-thick rope using lightly floured palms. Cut crosswise into 3/4-inch pillows and transfer to a parchment-lined tray dusted with flour.',
      },
      {
        step: 4,
        title: 'Brown the butter and crisp the sage',
        body: 'Set a large pot of well-salted water on to boil. Meanwhile, melt the unsalted butter in a wide light-colored skillet over medium heat. Once it foams and smells faintly nutty with golden-amber flecks, drop in the sage leaves for 30 seconds until crisp, then lift them out to a paper towel.',
      },
      {
        step: 5,
        title: 'Boil the gnocchi and glaze in the skillet',
        body: 'Drop the gnocchi in batches into the gently boiling water. When they float to the surface (about 2 minutes), give them 45 seconds more, then scoop directly into the warm brown butter skillet using a slotted spider along with 1/4 cup starchy cooking water.',
      },
      {
        step: 6,
        title: 'Finish with walnuts and Parmigiano',
        body: 'Toss gently over low heat until the butter lightly coats every pillow, letting a few bottoms kiss the pan for subtle golden color. Divide among warm bowls and top with crispy sage leaves, toasted walnuts, black pepper, and shaved Parmigiano-Reggiano.',
      },
    ],
    cookingTips: [
      'A stainless-steel or light enameled skillet makes it far easier to judge the color of browning butter before it crosses from amber to burnt.',
      'Handle the dough lightly—ricotta gnocchi should feel almost cloudlike on the spoon.',
      'Reserve a splash of starchy boiling water to emulsify the butter so it clings gracefully instead of pooling.',
    ],
    storageAndReheating: [
      'Uncooked ricotta gnocchi can be frozen in a single layer on a parchment sheet pan for 2 hours, then transferred to a freezer bag for up to 2 months. Boil directly from frozen, adding 1 extra minute.',
      'Cooked leftovers keep refrigerated for 2 days. Reheat in a buttered skillet over medium-low heat until lightly golden at the edges.',
    ],
    faqs: [
      {
        question: 'Why did my gnocchi fall apart in the water?',
        answer: 'A rapid rolling boil can knock delicate ricotta pillows apart. Keep the water at a steady, gentle simmer and make sure your ricotta was thoroughly drained before mixing.',
      },
      {
        question: 'Can I shape them on a gnocchi board or fork?',
        answer: 'You can, though soft ricotta gnocchi holds butter sauces wonderfully as simple hand-cut pillows without ridges.',
      },
    ],
    relatedSlugs: ['lemony-white-bean-tomato-skillet', 'whipped-ricotta-fig-sourdough-tartines', 'raspberry-almond-olive-oil-cake'],
  },
  {
    slug: 'whipped-ricotta-fig-sourdough-tartines',
    title: 'Whipped Ricotta, Caramelized Fig & Honey Sourdough Tartines',
    shortDescription:
      'Thick slices of crisp country sourdough layered with cloud-light lemon ricotta, pan-caramelized figs, ripe blackberries, fresh thyme, and flaky sea salt.',
    editorialIntro:
      'Some mornings call for something a little more considered than buttered toast, without spending an hour measuring batter. Five minutes in a food processor turns plain whole-milk ricotta into a bright, airy cream that cradles sweet blistered figs and tart blackberries. Finished with warm wildflower honey and a pinch of flaky sea salt, it sits happily somewhere between a slow weekend breakfast and a simple afternoon lunch.',
    image: IMAGES.ricottaToast,
    imageAlt:
      'Two toasted country sourdough tartines on speckled cream ceramic plates layered with whipped ricotta, caramelized fig halves, blackberries, honey drizzle, and fresh thyme next to an espresso cup',
    aspect: 'portrait',
    primaryCategory: 'breakfast',
    categories: ['breakfast'],
    dietaryTags: ['Vegetarian', '15 Minutes'],
    prepTimeMinutes: 10,
    cookTimeMinutes: 5,
    totalTimeMinutes: 15,
    servings: 2,
    difficulty: 'Easy',
    proteinGrams: 14,
    nutritionEstimate: {
      calories: 385,
      proteinGrams: 14,
      carbsGrams: 46,
      fatGrams: 16,
      fiberGrams: 5,
      note: 'Estimated per serving (1 generous tartine); not lab-verified.',
    },
    publishedDate: '2026-11-10',
    updatedDate: '2026-12-01',
    author: 'Mimette Editorial Kitchen',
    trending: true,
    keywords: ['whipped ricotta', 'fig toast', 'sourdough tartine', 'breakfast', 'brunch', 'honey'],
    ingredients: [
      { id: 'b1', amount: 2, unit: 'slices', name: 'thick-cut country sourdough bread', note: 'about 3/4-inch thick', group: 'Tartines' },
      { id: 'b2', amount: 0.75, unit: 'cup', name: 'whole-milk ricotta', group: 'Whipped Ricotta' },
      { id: 'b3', amount: 1, unit: 'tbsp', name: 'extra-virgin olive oil', note: 'plus more for toasting bread', group: 'Whipped Ricotta' },
      { id: 'b4', amount: 0.5, unit: 'tsp', name: 'finely grated lemon zest', group: 'Whipped Ricotta' },
      { id: 'b5', amount: 1, unit: 'pinch', name: 'kosher salt', group: 'Whipped Ricotta' },
      { id: 'b6', amount: 4, unit: '', name: 'fresh figs', note: 'halved lengthwise', group: 'Toppings' },
      { id: 'b7', amount: 1, unit: 'tsp', name: 'unsalted butter', group: 'Toppings' },
      { id: 'b8', amount: 0.5, unit: 'cup', name: 'fresh blackberries', group: 'Toppings' },
      { id: 'b9', amount: 1.5, unit: 'tbsp', name: 'wildflower honey', group: 'Toppings' },
      { id: 'b10', amount: 2, unit: 'sprigs', name: 'fresh thyme leaves', group: 'Toppings' },
      { id: 'b11', amount: null, unit: '', name: 'Flaky sea salt, for finishing', group: 'Toppings' },
    ],
    substitutions: [
      {
        ingredient: 'Fresh figs',
        alternative: 'Thinly sliced ripe pears, roasted plums, or peaches',
        note: 'Pan-sear pears or peaches in the same tiny dab of butter until golden at the edges.',
      },
      {
        ingredient: 'Whole-milk ricotta',
        alternative: 'Thick Greek yogurt strained briefly or whipped goat cheese',
        note: 'Goat cheese adds gentle tang that balances the honey generously.',
      },
      {
        ingredient: 'Honey',
        alternative: 'Pure maple syrup or date syrup',
        note: 'Date syrup adds subtle caramel depth beside fresh thyme.',
      },
    ],
    instructions: [
      {
        step: 1,
        title: 'Whip the ricotta until smooth',
        body: 'Combine the whole-milk ricotta, olive oil, lemon zest, and pinch of kosher salt in a small food processor (or whisk vigorously by hand in a deep bowl for 2 minutes). Blend until completely silky, pale, and airy.',
      },
      {
        step: 2,
        title: 'Toast the sourdough slices',
        body: 'Brush both sides of the sourdough lightly with olive oil. Toast in a skillet, toaster oven, or cast-iron griddle over medium heat until the crusts are crisp and golden while the centers still have a gentle chew.',
      },
      {
        step: 3,
        title: 'Caramelize the figs gently',
        body: 'In a small skillet over medium heat, melt the butter. Lay the halved figs cut-side down and cook untouched for 2 minutes until the natural sugars gloss and turn deep amber.',
        tip: 'Keep the heat moderate—figs brown swiftly once their sugar warms.',
      },
      {
        step: 4,
        title: 'Layer and finish',
        body: 'Swoosh generous ribbons of whipped ricotta onto the warm sourdough. Arrange the warm caramelized fig halves and fresh blackberries over top, drizzle with honey, scatter fresh thyme leaves, and finish with a light pinch of flaky sea salt. Serve right away.',
      },
    ],
    cookingTips: [
      'Even a tiny pinch of flaky salt wakes up the floral sweetness of the honey and keeps the tartine tasting balanced.',
      'To make ahead for a relaxed weekend brunch, whip the ricotta up to 2 days ahead and refrigerate in a sealed jar.',
    ],
    storageAndReheating: [
      'Assembled tartines are best eaten immediately while the toast is crisp. Store extra whipped ricotta chilled for up to 3 days and bring to cool room temperature before spreading.',
    ],
    faqs: [
      {
        question: 'Can I make whipped ricotta without a food processor?',
        answer: 'Yes. Press the ricotta through a fine-mesh sieve with the back of a spoon once, then whisk briskly with olive oil and lemon zest until light and smooth.',
      },
      {
        question: 'Is this breakfast filling enough for a weekday?',
        answer: 'Thick sourdough paired with 3/4 cup ricotta offers around 14g protein and steady energy. Add a soft-boiled egg on the side if you want an extra protein boost.',
      },
    ],
    relatedSlugs: ['raspberry-almond-olive-oil-cake', 'brown-butter-sage-ricotta-gnocchi', 'lemony-white-bean-tomato-skillet'],
  },
  {
    slug: 'raspberry-almond-olive-oil-cake',
    title: 'Rustic Raspberry Almond Olive Oil Cake',
    shortDescription:
      'A tender, softly fragrant one-bowl cake made with fruity olive oil, almond flour, fresh raspberries, and toasted sliced almonds—finished simply with powdered sugar.',
    editorialIntro:
      'There is something quietly generous about a rustic single-layer cake that asks for no frosting, no stand mixer, and no special occasion. Extra-virgin olive oil keeps the crumb remarkably moist for days, while finely ground almond flour brings a tender, nutty backbone that balances tart raspberries as they burst slightly in the oven. Serve it warm alongside softly whipped cream after dinner or sliced plain with morning coffee.',
    image: IMAGES.raspberryCake,
    imageAlt:
      'Rustic raspberry almond olive oil cake on a wooden board with one slice lifted onto a cream ceramic plate beside fresh raspberries and softly whipped cream',
    aspect: 'portrait',
    primaryCategory: 'desserts',
    categories: ['desserts'],
    dietaryTags: ['Vegetarian', 'Dairy-Free Cake Base'],
    prepTimeMinutes: 15,
    cookTimeMinutes: 42,
    totalTimeMinutes: 57,
    servings: 8,
    difficulty: 'Easy',
    nutritionEstimate: {
      calories: 320,
      proteinGrams: 7,
      carbsGrams: 34,
      fatGrams: 18,
      fiberGrams: 3,
      note: 'Estimated per slice (1/8 cake) without optional whipped cream topping; not lab-verified.',
    },
    publishedDate: '2026-09-22',
    updatedDate: '2026-11-18',
    author: 'Mimette Editorial Kitchen',
    keywords: ['olive oil cake', 'raspberry cake', 'almond cake', 'dessert', 'easy baking', 'one bowl cake'],
    equipmentNote: 'A 9-inch round springform pan lined with parchment makes lifting and slicing clean and effortless.',
    ingredients: [
      { id: 'd1', amount: 0.5, unit: 'cup', name: 'extra-virgin olive oil', note: 'mild and fruity, plus more for greasing', group: 'Cake Batter' },
      { id: 'd2', amount: 0.75, unit: 'cup', name: 'granulated sugar', group: 'Cake Batter' },
      { id: 'd3', amount: 2, unit: '', name: 'large eggs', note: 'at room temperature', group: 'Cake Batter' },
      { id: 'd4', amount: 0.5, unit: 'cup', name: 'plain whole-milk yogurt', note: 'or buttermilk', group: 'Cake Batter' },
      { id: 'd5', amount: 1, unit: 'tsp', name: 'pure vanilla extract', group: 'Cake Batter' },
      { id: 'd6', amount: 1, unit: 'tsp', name: 'finely grated lemon zest', group: 'Cake Batter' },
      { id: 'd7', amount: 1, unit: 'cup', name: 'all-purpose flour', group: 'Dry Ingredients' },
      { id: 'd8', amount: 0.75, unit: 'cup', name: 'blanched almond flour', group: 'Dry Ingredients' },
      { id: 'd9', amount: 1.5, unit: 'tsp', name: 'baking powder', group: 'Dry Ingredients' },
      { id: 'd10', amount: 0.5, unit: 'tsp', name: 'kosher salt', group: 'Dry Ingredients' },
      { id: 'd11', amount: 1.25, unit: 'cups', name: 'fresh raspberries', group: 'Topping' },
      { id: 'd12', amount: 0.33, unit: 'cup', name: 'sliced raw almonds', group: 'Topping' },
      { id: 'd13', amount: 1, unit: 'tbsp', name: 'powdered sugar', note: 'for dusting once cool', group: 'Topping' },
    ],
    substitutions: [
      {
        ingredient: 'Raspberries',
        alternative: 'Blackberries, halved sweet cherries, or sliced plums',
        note: 'If using frozen berries, fold them in straight from the freezer without thawing to prevent streaking.',
      },
      {
        ingredient: 'Whole-milk yogurt',
        alternative: 'Sour cream or unsweetened plant-based yogurt',
        note: 'Gives the same gentle acidity that activates tenderness in the crumb.',
      },
      {
        ingredient: 'Almond flour',
        alternative: 'Finely ground hazelnut meal or extra all-purpose flour',
        note: 'Almond flour gives a noticeably softer, moister crumb than all-purpose flour alone.',
      },
    ],
    instructions: [
      {
        step: 1,
        title: 'Prepare the pan and oven',
        body: 'Preheat the oven to 350°F (175°C). Grease a 9-inch round springform or cake pan lightly with olive oil and line the bottom with a round of parchment paper.',
      },
      {
        step: 2,
        title: 'Whisk the wet base',
        body: 'In a large bowl, whisk together the olive oil, granulated sugar, eggs, yogurt, vanilla extract, and lemon zest until glossy, pale, and smoothly emulsified (about 1 minute).',
      },
      {
        step: 3,
        title: 'Fold in dry ingredients',
        body: 'Sift or sprinkle the all-purpose flour, almond flour, baking powder, and salt directly over the bowl. Fold gently with a spatula just until no dry pockets remain. The batter will be thick and velvety.',
      },
      {
        step: 4,
        title: 'Scatter berries and sliced almonds',
        body: 'Scrape the batter into the prepared pan and smooth the top softly. Press about two-thirds of the fresh raspberries partway into the batter, then scatter the remaining berries and sliced almonds across the surface.',
        tip: 'Leave the berries dry after rinsing so they sit gently in the crumb instead of sinking all the way to the base.',
      },
      {
        step: 5,
        title: 'Bake until deeply golden',
        body: 'Bake for 40 to 45 minutes, until the top is golden brown, the almonds are toasted, and a wooden toothpick inserted near the center comes out clean or with a few moist crumbs.',
      },
      {
        step: 6,
        title: 'Cool and dust simply',
        body: 'Cool the cake in the pan on a wire rack for 15 minutes before releasing the rim. Dust lightly with powdered sugar once cooled and serve with a bowl of softly whipped cream and a few fresh raspberries.',
      },
    ],
    cookingTips: [
      'Choose a mild, bright extra-virgin olive oil rather than an aggressively peppery finishing oil so the raspberry and almond flavors stay balanced.',
      'This cake tastes even more cohesive the morning after baking as the olive oil and citrus oils settle into the crumb.',
    ],
    storageAndReheating: [
      'Keep wrapped loosely at cool room temperature under a cake dome or foil for up to 3 days.',
      'Individual slices freeze well wrapped in parchment and sealed in a freezer bag for up to 2 months.',
    ],
    faqs: [
      {
        question: 'Can I make this cake fully gluten-free?',
        answer: 'Substitute a 1:1 cup-for-cup gluten-free baking flour blend for the all-purpose flour while keeping the almond flour unchanged.',
      },
      {
        question: 'Why did my sliced almonds darken quickly?',
        answer: 'If your oven runs slightly warm, loosely tent a piece of foil over the top during the final 10 minutes of baking.',
      },
    ],
    relatedSlugs: ['whipped-ricotta-fig-sourdough-tartines', 'brown-butter-sage-ricotta-gnocchi', 'lemony-white-bean-tomato-skillet'],
  },
  {
    slug: 'lemony-white-bean-tomato-skillet',
    title: 'Lemony White Bean & Roasted Cherry Tomato Skillet',
    shortDescription:
      'Creamy cannellini beans simmered slowly with blistered cherry tomatoes, garlic, charred lemon wheels, fresh herbs, and warm crusty sourdough for scooping.',
    editorialIntro:
      'When you open the pantry at six o’clock wondering what dinner could possibly be, this modest skillet quietly saves the evening. Two cans of good cannellini beans simmer gently with crushed cherry tomatoes, slivers of garlic, and bright lemon slices until the broth thickens into a silky spoonable pool. Put the pan right in the center of the table alongside a crisp fennel salad and warm toasted bread.',
    image: IMAGES.dinnerTable,
    imageAlt:
      'Rustic oak dinner table by a sunlit window featuring a shallow skillet of lemony white beans with roasted cherry tomatoes, green fennel salad, crusty sourdough loaf, and flaky salt',
    aspect: 'landscape',
    primaryCategory: 'one-pan-meals',
    categories: ['one-pan-meals', 'quick-dinners'],
    dietaryTags: ['Vegan', 'Dairy-Free', '30 Minutes', 'High Fiber'],
    prepTimeMinutes: 8,
    cookTimeMinutes: 20,
    totalTimeMinutes: 28,
    servings: 4,
    difficulty: 'Easy',
    proteinGrams: 13,
    nutritionEstimate: {
      calories: 310,
      proteinGrams: 13,
      carbsGrams: 42,
      fatGrams: 11,
      fiberGrams: 11,
      note: 'Estimated per serving without sourdough bread; not lab-verified.',
    },
    publishedDate: '2026-12-03',
    updatedDate: '2026-12-19',
    author: 'Mimette Editorial Kitchen',
    quickDinner: true,
    keywords: ['white bean skillet', 'cannellini beans', 'one pan meal', 'quick dinner', 'vegan', 'cherry tomatoes', 'pantry dinner'],
    equipmentNote: 'A wide 10- to 12-inch shallow skillet lets the broth reduce evenly while the cherry tomatoes blister.',
    ingredients: [
      { id: 'w1', amount: 3, unit: 'tbsp', name: 'extra-virgin olive oil', note: 'plus extra for drizzling at the table', group: 'Skillet' },
      { id: 'w2', amount: 1.5, unit: 'cups', name: 'sweet cherry tomatoes', note: 'left whole', group: 'Skillet' },
      { id: 'w3', amount: 4, unit: 'cloves', name: 'garlic', note: 'thinly sliced', group: 'Skillet' },
      { id: 'w4', amount: 0.25, unit: 'tsp', name: 'red pepper flakes', group: 'Skillet' },
      { id: 'w5', amount: 2, unit: 'cans (15 oz)', name: 'cannellini beans', note: 'rinsed and drained', group: 'Skillet' },
      { id: 'w6', amount: 0.75, unit: 'cup', name: 'vegetable or chicken broth', group: 'Skillet' },
      { id: 'w7', amount: 1, unit: '', name: 'small lemon', note: 'thinly sliced into wheels (seeds removed)', group: 'Skillet' },
      { id: 'w8', amount: 0.75, unit: 'tsp', name: 'kosher salt', note: 'plus more to taste', group: 'Finishing' },
      { id: 'w9', amount: 0.5, unit: 'cup', name: 'fresh flat-leaf parsley', note: 'coarsely torn', group: 'Finishing' },
      { id: 'w10', amount: 0.5, unit: 'tsp', name: 'flaky sea salt', group: 'Finishing' },
    ],
    substitutions: [
      {
        ingredient: 'Cannellini beans',
        alternative: 'Great Northern beans, chickpeas, or butter beans',
        note: 'Large butter beans make the skillet feel extra lush and creamy.',
      },
      {
        ingredient: 'Fresh cherry tomatoes',
        alternative: '1 cup canned whole peeled tomatoes crushed by hand',
        note: 'Keep this option in mind during winter when fresh cherry tomatoes are pale.',
      },
      {
        ingredient: 'Parsley',
        alternative: 'Fresh basil, dill, or tender thyme',
        note: 'Tear delicate herbs right before bringing the skillet to the table so they stay vibrant.',
      },
    ],
    instructions: [
      {
        step: 1,
        title: 'Blister the cherry tomatoes',
        body: 'Heat the olive oil in a wide skillet over medium-high heat. Add the whole cherry tomatoes with a pinch of kosher salt and cook undisturbed for 4 to 5 minutes, shaking the pan occasionally, until their skins soften and lightly blister.',
      },
      {
        step: 2,
        title: 'Bloom garlic and chili flakes',
        body: 'Lower the heat to medium. Push the tomatoes slightly aside and add the sliced garlic and red pepper flakes, stirring for 1 minute until fragrant and pale golden without browning.',
      },
      {
        step: 3,
        title: 'Simmer the white beans',
        body: 'Tip in the drained cannellini beans, broth, remaining kosher salt, and thin lemon wheels. Use the back of a wooden spoon to gently crush a few spoonfuls of beans against the side of the skillet—this thickens the pan broth naturally.',
        tip: 'Keep the simmer gentle so the bean skins stay creamy and intact.',
      },
      {
        step: 4,
        title: 'Reduce and finish with herbs',
        body: 'Simmer uncovered for 8 to 10 minutes until the broth turns lightly creamy and the lemon wheels soften. Remove from the heat, scatter torn flat-leaf parsley generously over top, finish with flaky sea salt and a thread of good olive oil, and serve straight from the skillet.',
      },
    ],
    cookingTips: [
      'A crisp green salad with shaved fennel and lemon juice cuts right through the velvety warmth of the white beans.',
      'To turn this skillet into a higher-protein dinner, nestle four cracked eggs into the beans for the final 6 minutes or serve topped with seared salmon or grilled chicken.',
    ],
    storageAndReheating: [
      'Leftover white beans keep well refrigerated for up to 4 days and actually taste deeper the next day.',
      'Reheat gently on the stovetop with a small splash of water or broth to loosen the sauce back into a spoonable pool.',
    ],
    faqs: [
      {
        question: 'Won’t cooking lemon slices make the beans bitter?',
        answer: 'Simmering thinly sliced lemon gently for just 8 to 10 minutes keeps bitterness minimal while releasing aromatic zest oils. Remove the lemon wheels before storing leftovers so they do not turn bitter overnight.',
      },
      {
        question: 'Should I use salted or unsalted broth?',
        answer: 'Low-sodium broth lets you season accurately at the end, since canned beans vary slightly in salinity.',
      },
    ],
    relatedSlugs: ['crispy-lemon-herb-chicken-thighs', 'miso-ginger-salmon-rice-bowls', 'brown-butter-sage-ricotta-gnocchi'],
  },
  {
    slug: 'warm-farro-broccoli-chicken-bowl',
    title: 'Warm Farro, Roasted Broccoli & Seared Chicken Bowl',
    shortDescription:
      'Nutty farro paired with charred broccoli florets, golden herb-seared chicken breast, creamy feta, toasted almonds, and bright lemon vinaigrette.',
    editorialIntro:
      'Farro is one of the best weeknight grains for real life: it stays pleasantly chewy even after sitting in a lunch container overnight, and it catches lemon vinaigrette far better than delicate lettuce leaves. Paired with high-heat roasted broccoli, sliced golden chicken breast, salty feta, and toasted almonds, it makes a deeply satisfying bowl you can cook once and assemble effortlessly.',
    image: IMAGES.farroChickenBowl,
    imageAlt:
      'Speckled ceramic bowl of warm farro topped with charred broccoli, sliced golden seared herb chicken breast, crumbled feta, toasted almonds, and fresh herbs',
    aspect: 'portrait',
    primaryCategory: 'high-protein',
    categories: ['high-protein', 'quick-dinners'],
    dietaryTags: ['High Protein', '30 Minutes', 'Meal Prep Friendly'],
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    totalTimeMinutes: 30,
    servings: 2,
    difficulty: 'Easy',
    proteinGrams: 40,
    nutritionEstimate: {
      calories: 540,
      proteinGrams: 40,
      carbsGrams: 44,
      fatGrams: 22,
      fiberGrams: 7,
      note: 'Estimated per serving including dressing and feta; not lab-verified.',
    },
    publishedDate: '2026-12-06',
    updatedDate: '2026-12-20',
    author: 'Mimette Editorial Kitchen',
    quickDinner: true,
    keywords: ['farro bowl', 'chicken bowl', 'roasted broccoli', 'high protein', 'feta', 'grain bowl', 'quick dinner'],
    ingredients: [
      { id: 'f1', amount: 0.75, unit: 'cup', name: 'semi-pearled farro', note: 'rinsed', group: 'Bowl' },
      { id: 'f2', amount: 1, unit: 'lb', name: 'boneless skinless chicken breasts', note: 'halved horizontally into cutlets', group: 'Bowl' },
      { id: 'f3', amount: 3, unit: 'cups', name: 'broccoli florets', note: 'cut into bite-size pieces', group: 'Bowl' },
      { id: 'f4', amount: 0.33, unit: 'cup', name: 'crumbled feta cheese', group: 'Bowl' },
      { id: 'f5', amount: 2, unit: 'tbsp', name: 'toasted sliced almonds', group: 'Bowl' },
      { id: 'f6', amount: 2, unit: 'tbsp', name: 'chopped fresh herbs', note: 'mint, parsley, or dill', group: 'Bowl' },
      { id: 'f7', amount: 2.5, unit: 'tbsp', name: 'extra-virgin olive oil', group: 'Lemon Dressing' },
      { id: 'f8', amount: 1.5, unit: 'tbsp', name: 'fresh lemon juice', note: 'plus 1 tsp zest', group: 'Lemon Dressing' },
      { id: 'f9', amount: 0.5, unit: 'tsp', name: 'Dijon mustard', group: 'Lemon Dressing' },
      { id: 'f10', amount: 0.75, unit: 'tsp', name: 'kosher salt', note: 'divided, plus black pepper', group: 'Lemon Dressing' },
    ],
    substitutions: [
      {
        ingredient: 'Farro',
        alternative: 'Quinoa, brown rice, or barley',
        note: 'Quinoa cooks fastest and makes the entire bowl naturally gluten-free.',
      },
      {
        ingredient: 'Feta',
        alternative: 'Shaved Parmigiano-Reggiano or crumbled goat cheese',
        note: 'Keep a salty cheese in the mix to balance the nutty farro and charred broccoli.',
      },
    ],
    instructions: [
      {
        step: 1,
        title: 'Simmer the farro',
        body: 'Bring a saucepan of salted water to a steady simmer. Cook the rinsed farro until tender yet chewy, about 18 minutes for semi-pearled farro. Drain thoroughly.',
      },
      {
        step: 2,
        title: 'Roast the broccoli hot',
        body: 'Heat the oven to 425°F (220°C). Toss the broccoli florets with 1 tablespoon olive oil, salt, and pepper on a sheet pan and roast 15 to 18 minutes until crisp and deeply browned at the edges.',
      },
      {
        step: 3,
        title: 'Sear the chicken cutlets',
        body: 'Season the thin chicken cutlets with salt, pepper, and a drizzle of olive oil. Sear in a hot skillet over medium-high heat for 4 minutes per side until golden and cooked through to 165°F. Rest 4 minutes before slicing.',
      },
      {
        step: 4,
        title: 'Dress and assemble',
        body: 'Whisk the remaining olive oil, lemon juice, zest, and Dijon mustard. Toss half into the warm farro, divide between bowls, and layer on roasted broccoli, sliced chicken, feta, toasted almonds, and fresh herbs.',
      },
    ],
    cookingTips: [
      'Cutting thick chicken breasts horizontally into even cutlets ensures they sear golden outside without drying in the center.',
      'Dress farro while it is still warm so the grains soak up every drop of lemon and mustard.',
    ],
    storageAndReheating: [
      'Store assembled components in airtight containers for up to 4 days; keep sliced almonds separate until serving to preserve crunch.',
      'Enjoy gently warmed or cool straight from the fridge with an extra squeeze of lemon.',
    ],
    faqs: [
      {
        question: 'Can I make the farro ahead on Sunday?',
        answer: 'Yes. Cooked farro keeps cleanly for 5 days refrigerated and warms back up in 2 minutes with a splash of water.',
      },
    ],
    relatedSlugs: ['crispy-lemon-herb-chicken-thighs', 'miso-ginger-salmon-rice-bowls', 'sheet-pan-paprika-shrimp-chickpeas'],
  },
  {
    slug: 'sheet-pan-paprika-shrimp-chickpeas',
    title: 'Sheet-Pan Paprika Shrimp with Crispy Chickpeas & Peppers',
    shortDescription:
      'Smoky roasted shrimp nestled among golden crisped chickpeas, blistered bell peppers, charred lemon wedges, and a cool swirl of garlicky Greek yogurt.',
    editorialIntro:
      'One dark sheet pan and twenty-two minutes is all it takes to get this vibrant dinner onto the table. Giving canned chickpeas and sliced bell peppers a ten-minute head start lets them turn lightly blistered and crisp before the spiced shrimp slides in for a quick six-minute finish. Serve directly beside cool garlicky yogurt and charred lemon wedges.',
    image: IMAGES.shrimpSheetPan,
    imageAlt:
      'Dark sheet pan of smoky paprika shrimp with crispy roasted chickpeas, red and yellow bell pepper strips, charred lemon wedges, parsley, and swirled Greek yogurt',
    aspect: 'portrait',
    primaryCategory: 'one-pan-meals',
    categories: ['one-pan-meals', 'quick-dinners', 'high-protein'],
    dietaryTags: ['Gluten-Free', 'High Protein', '30 Minutes'],
    prepTimeMinutes: 8,
    cookTimeMinutes: 14,
    totalTimeMinutes: 22,
    servings: 3,
    difficulty: 'Easy',
    proteinGrams: 34,
    nutritionEstimate: {
      calories: 410,
      proteinGrams: 34,
      carbsGrams: 32,
      fatGrams: 16,
      fiberGrams: 8,
      note: 'Estimated per serving including two tablespoons of plain Greek yogurt; not lab-verified.',
    },
    publishedDate: '2026-12-09',
    updatedDate: '2026-12-21',
    author: 'Mimette Editorial Kitchen',
    quickDinner: true,
    keywords: ['sheet pan shrimp', 'paprika shrimp', 'crispy chickpeas', 'quick dinner', 'high protein', 'one pan'],
    ingredients: [
      { id: 'sh1', amount: 1, unit: 'lb', name: 'large raw shrimp', note: 'peeled and deveined, patted dry', group: 'Sheet Pan' },
      { id: 'sh2', amount: 1, unit: 'can (15 oz)', name: 'chickpeas', note: 'rinsed, drained, and dried well', group: 'Sheet Pan' },
      { id: 'sh3', amount: 2, unit: '', name: 'bell peppers', note: '1 red, 1 yellow, thinly sliced', group: 'Sheet Pan' },
      { id: 'sh4', amount: 2, unit: 'tbsp', name: 'extra-virgin olive oil', group: 'Sheet Pan' },
      { id: 'sh5', amount: 1.5, unit: 'tsp', name: 'smoked paprika', group: 'Sheet Pan' },
      { id: 'sh6', amount: 0.75, unit: 'tsp', name: 'ground cumin', group: 'Sheet Pan' },
      { id: 'sh7', amount: 0.75, unit: 'tsp', name: 'kosher salt', note: 'plus black pepper', group: 'Sheet Pan' },
      { id: 'sh8', amount: 1, unit: '', name: 'lemon', note: 'cut into wedges', group: 'Sheet Pan' },
      { id: 'sh9', amount: 0.5, unit: 'cup', name: 'plain Greek yogurt', note: 'swirled with a pinch of grated garlic', group: 'For Serving' },
      { id: 'sh10', amount: 0.25, unit: 'cup', name: 'fresh flat-leaf parsley', note: 'roughly chopped', group: 'For Serving' },
    ],
    substitutions: [
      {
        ingredient: 'Shrimp',
        alternative: 'Cubed firm white fish (cod or halibut)',
        note: 'Roast fish 8 to 10 minutes until it flakes cleanly.',
      },
      {
        ingredient: 'Greek yogurt',
        alternative: 'Tahini thinned with lemon juice and warm water',
        note: 'Keeps the sheet pan completely dairy-free.',
      },
    ],
    instructions: [
      {
        step: 1,
        title: 'Crisp chickpeas and peppers first',
        body: 'Preheat the oven to 425°F (220°C). Toss the well-dried chickpeas and sliced bell peppers on a large rimmed sheet pan with half the olive oil, half the smoked paprika, cumin, and salt. Roast for 10 minutes.',
      },
      {
        step: 2,
        title: 'Season the shrimp',
        body: 'While the vegetables start roasting, pat the shrimp thoroughly dry and toss in a bowl with the remaining olive oil, smoked paprika, and a pinch of salt and pepper.',
      },
      {
        step: 3,
        title: 'Roast shrimp until pink and curled',
        body: 'Pull the pan from the oven, tuck the seasoned shrimp and lemon wedges among the chickpeas and peppers, and roast 5 to 6 minutes more until the shrimp turn opaque pink and lightly browned at the tails.',
      },
      {
        step: 4,
        title: 'Finish with yogurt and herbs',
        body: 'Scatter chopped parsley across the sheet pan, squeeze roasted lemon over the shrimp, and serve right alongside a generous cool swirl of garlicky Greek yogurt.',
      },
    ],
    cookingTips: [
      'Take 30 seconds to blot chickpeas dry in a clean kitchen towel—moisture turns chickpeas soft instead of crisp.',
      'Pull shrimp promptly once curled into a loose C-shape so they stay snappy and sweet.',
    ],
    storageAndReheating: [
      'Best served immediately; leftover shrimp and chickpeas keep refrigerated for 2 days and taste great gently warmed or tossed cold over arugula.',
    ],
    faqs: [
      {
        question: 'Can I use frozen shrimp?',
        answer: 'Yes. Thaw completely in cold water, drain, and pat very dry with paper towels before tossing with oil and paprika.',
      },
    ],
    relatedSlugs: ['miso-ginger-salmon-rice-bowls', 'lemony-white-bean-tomato-skillet', 'warm-farro-broccoli-chicken-bowl'],
  },
  {
    slug: 'ricotta-herb-turkey-meatballs',
    title: 'Ricotta-Folded Herb Turkey Meatballs in Tomato Sauce',
    shortDescription:
      'Exceptionally tender ground turkey meatballs lightened with whole-milk ricotta and fresh herbs, simmered gently in rustic crushed tomato marinara.',
    editorialIntro:
      'Lean ground turkey has an unfair reputation for turning dry and tight in the pan. Folding half a cup of creamy whole-milk ricotta right into the meatball mixture changes everything: every bite stays impossibly soft, juicy, and flavorful, soaking up garlicky crushed tomato sauce right inside a single enameled braiser. Scoop them over pasta, polenta, or serve straight with toasted sourdough.',
    image: IMAGES.turkeyMeatballs,
    imageAlt:
      'Shallow enameled cast iron braiser of tender herb turkey meatballs in rich tomato marinara topped with basil and grated Parmigiano beside toasted sourdough',
    aspect: 'portrait',
    primaryCategory: 'high-protein',
    categories: ['high-protein', 'one-pan-meals'],
    dietaryTags: ['High Protein', 'Family Friendly'],
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
    totalTimeMinutes: 35,
    servings: 4,
    difficulty: 'Easy',
    proteinGrams: 37,
    nutritionEstimate: {
      calories: 430,
      proteinGrams: 37,
      carbsGrams: 18,
      fatGrams: 23,
      fiberGrams: 3,
      note: 'Estimated per serving (without sourdough bread or pasta); not lab-verified.',
    },
    publishedDate: '2026-12-14',
    updatedDate: '2026-12-23',
    author: 'Mimette Editorial Kitchen',
    keywords: ['turkey meatballs', 'ricotta meatballs', 'marinara', 'high protein', 'one pan dinner', 'comfort food'],
    ingredients: [
      { id: 'tm1', amount: 1, unit: 'lb', name: 'ground turkey (93% lean)', group: 'Meatballs' },
      { id: 'tm2', amount: 0.5, unit: 'cup', name: 'whole-milk ricotta cheese', group: 'Meatballs' },
      { id: 'tm3', amount: 0.33, unit: 'cup', name: 'panko or plain breadcrumbs', group: 'Meatballs' },
      { id: 'tm4', amount: 0.33, unit: 'cup', name: 'grated Parmigiano-Reggiano', note: 'plus extra for serving', group: 'Meatballs' },
      { id: 'tm5', amount: 1, unit: '', name: 'large egg', note: 'lightly beaten', group: 'Meatballs' },
      { id: 'tm6', amount: 2, unit: 'cloves', name: 'garlic', note: 'finely grated', group: 'Meatballs' },
      { id: 'tm7', amount: 0.25, unit: 'cup', name: 'chopped fresh parsley and basil', group: 'Meatballs' },
      { id: 'tm8', amount: 1, unit: 'tsp', name: 'kosher salt', note: 'plus black pepper', group: 'Meatballs' },
      { id: 'tm9', amount: 1, unit: 'can (28 oz)', name: 'crushed tomatoes', group: 'Tomato Sauce' },
      { id: 'tm10', amount: 1, unit: 'tbsp', name: 'extra-virgin olive oil', group: 'Tomato Sauce' },
    ],
    substitutions: [
      {
        ingredient: 'Ground turkey',
        alternative: 'Ground chicken or a mix of pork and beef',
        note: 'The ricotta keeps lean chicken just as tender as turkey.',
      },
      {
        ingredient: 'Breadcrumbs',
        alternative: 'Almond flour or gluten-free panko',
        note: 'Works seamlessly for a gluten-free skillet supper.',
      },
    ],
    instructions: [
      {
        step: 1,
        title: 'Mix softly without overworking',
        body: 'In a large bowl, gently fold together the ground turkey, ricotta, breadcrumbs, Parmigiano, beaten egg, grated garlic, chopped herbs, salt, and pepper just until evenly combined. Scoop into 14 to 16 golf-ball-sized meatballs.',
      },
      {
        step: 2,
        title: 'Brown lightly in olive oil',
        body: 'Warm the olive oil in a wide oven-safe skillet or braiser over medium heat. Brown the meatballs on two sides for 5 to 6 minutes total—they do not need to be cooked through yet.',
      },
      {
        step: 3,
        title: 'Simmer in rustic marinara',
        body: 'Pour the crushed tomatoes gently around the meatballs and season lightly with a pinch of salt. Lower heat, cover partway, and simmer for 14 to 16 minutes until the meatballs reach 165°F internally and the sauce thickens.',
      },
      {
        step: 4,
        title: 'Finish and serve warm',
        body: 'Scatter torn fresh basil, grated Parmigiano-Reggiano, and cracked black pepper across the braiser. Serve hot alongside crusty toasted sourdough or warm pasta.',
      },
    ],
    cookingTips: [
      'Wet your palms lightly with cool water while rolling so the ricotta-softened mixture never sticks.',
      'Simmering the browned meatballs directly in tomato sauce finishes them evenly while adding richness back into the marinara.',
    ],
    storageAndReheating: [
      'Refrigerate meatballs in sauce for up to 4 days, or freeze in a sealed container for up to 2 months.',
      'Reheat gently over low heat on the stovetop with a splash of water to loosen the sauce.',
    ],
    faqs: [
      {
        question: 'Can I bake the meatballs instead of browning in a skillet?',
        answer: 'Yes. Bake on a parchment-lined sheet at 400°F for 15 minutes, then tuck into simmering crushed tomatoes for 5 minutes to coat.',
      },
    ],
    relatedSlugs: ['crispy-lemon-herb-chicken-thighs', 'brown-butter-sage-ricotta-gnocchi', 'lemony-white-bean-tomato-skillet'],
  },
  {
    slug: 'baked-vanilla-berry-oatmeal-crisp',
    title: 'Baked Vanilla Berry Oatmeal Crisp',
    shortDescription:
      'Jammy blueberries and raspberries baked beneath a golden toasted rolled-oat, almond, and vanilla crisp—meant to be scooped warm with cold cream.',
    editorialIntro:
      'When you want breakfast to wait calmly for everyone instead of the other way around, a single dish of baked berry oatmeal quietly does the trick. Rolled oats toast gently with maple syrup, butter, and sliced almonds while the berries burst underneath into a fragrant jam. Serve it warm straight from the baking dish on slow weekends, or slice squares for easy weekday mornings.',
    image: IMAGES.bakedOatmeal,
    imageAlt:
      'Warm baked vanilla berry oatmeal crisp in a cream oval ceramic baking dish with golden toasted oats, blueberries, raspberries, and a pitcher of cream beside it',
    aspect: 'portrait',
    primaryCategory: 'breakfast',
    categories: ['breakfast'],
    dietaryTags: ['Vegetarian', 'Make-Ahead'],
    prepTimeMinutes: 10,
    cookTimeMinutes: 30,
    totalTimeMinutes: 40,
    servings: 6,
    difficulty: 'Easy',
    nutritionEstimate: {
      calories: 295,
      proteinGrams: 7,
      carbsGrams: 42,
      fatGrams: 11,
      fiberGrams: 6,
      note: 'Estimated per serving without optional cream pour; not lab-verified.',
    },
    publishedDate: '2026-12-16',
    updatedDate: '2026-12-26',
    author: 'Mimette Editorial Kitchen',
    keywords: ['baked oatmeal', 'berry crisp', 'breakfast', 'brunch', 'rolled oats', 'make ahead'],
    ingredients: [
      { id: 'o1', amount: 2.5, unit: 'cups', name: 'fresh or frozen mixed berries', note: 'blueberries and raspberries', group: 'Berry Base' },
      { id: 'o2', amount: 2, unit: 'tbsp', name: 'pure maple syrup', group: 'Berry Base' },
      { id: 'o3', amount: 1, unit: 'tsp', name: 'pure vanilla extract', group: 'Berry Base' },
      { id: 'o4', amount: 1, unit: 'tbsp', name: 'fresh lemon juice', group: 'Berry Base' },
      { id: 'o5', amount: 2, unit: 'cups', name: 'old-fashioned rolled oats', group: 'Oat Crisp' },
      { id: 'o6', amount: 0.33, unit: 'cup', name: 'sliced almonds', group: 'Oat Crisp' },
      { id: 'o7', amount: 3, unit: 'tbsp', name: 'unsalted butter', note: 'melted', group: 'Oat Crisp' },
      { id: 'o8', amount: 1.25, unit: 'cups', name: 'milk of choice', group: 'Oat Crisp' },
      { id: 'o9', amount: 1, unit: 'tsp', name: 'baking powder', group: 'Oat Crisp' },
      { id: 'o10', amount: 0.5, unit: 'tsp', name: 'kosher salt', group: 'Oat Crisp' },
    ],
    substitutions: [
      {
        ingredient: 'Mixed berries',
        alternative: 'Sliced peaches, diced apples with cinnamon, or blackberries',
        note: 'Frozen berries work straight from the freezer—add 4 extra minutes of baking time.',
      },
      {
        ingredient: 'Unsalted butter',
        alternative: 'Melted coconut oil',
        note: 'Pairs seamlessly with almond or oat milk for a dairy-free breakfast bake.',
      },
    ],
    instructions: [
      {
        step: 1,
        title: 'Heat oven and dress the berries',
        body: 'Preheat the oven to 375°F (190°C) and butter an oval 2-quart baking dish. Toss the berries with half the maple syrup, lemon juice, and half the vanilla, spreading them evenly over the base.',
      },
      {
        step: 2,
        title: 'Combine oats, milk, and almonds',
        body: 'In a bowl, stir together the rolled oats, baking powder, salt, sliced almonds, remaining maple syrup, remaining vanilla, melted butter, and milk.',
      },
      {
        step: 3,
        title: 'Layer and bake golden',
        body: 'Spoon the oat mixture evenly over the berries so juicy gaps peek around the edges. Bake 28 to 32 minutes until bubbling at the sides and crisp and golden across the top.',
      },
      {
        step: 4,
        title: 'Rest briefly before scooping',
        body: 'Let cool for 8 minutes so the berry juices settle gently. Spoon warm into bowls with a splash of cold cream, milk, or plain Greek yogurt.',
      },
    ],
    cookingTips: [
      'A tiny pinch of flaky salt scattered before serving lifts the warm vanilla and tart berries.',
      'Reheat individual squares with a tablespoon of milk so the oats turn custardy again.',
    ],
    storageAndReheating: [
      'Cover and refrigerate up to 4 days. Reheat in a 350°F oven for 10 minutes or microwave for 60 seconds.',
    ],
    faqs: [
      {
        question: 'Can I assemble it the night before?',
        answer: 'Yes. Cover tightly in the refrigerator overnight; add 5 extra minutes to the baking time since it starts chilled.',
      },
    ],
    relatedSlugs: ['whipped-ricotta-fig-sourdough-tartines', 'raspberry-almond-olive-oil-cake', 'pear-dark-chocolate-almond-galette'],
  },
  {
    slug: 'creamy-lemon-garlic-spaghetti',
    title: 'Creamy Lemon Garlic Spaghetti with Herbs & Parmigiano',
    shortDescription:
      'Silky spaghetti glossed in emulsified lemon butter, gently warmed garlic, starchy pasta water, fresh parsley, and plenty of finely grated Parmigiano.',
    editorialIntro:
      'No heavy cream is needed to make lemon spaghetti feel luxuriously silky. The quiet secret is saving a full cup of salty pasta cooking water and tossing it vigorously with cold unsalted butter, grated Parmigiano-Reggiano, and bright lemon juice just off the heat. Twenty minutes later, you have a luminous weeknight bowl that tastes unmistakably cared for.',
    image: IMAGES.lemonSpaghetti,
    imageAlt:
      'Shallow cream ceramic bowl of silky lemon garlic spaghetti topped with grated Parmigiano, chopped parsley and basil, cracked pepper, and a lemon zest curl',
    aspect: 'portrait',
    primaryCategory: 'pasta',
    categories: ['pasta', 'quick-dinners'],
    dietaryTags: ['Vegetarian', '30 Minutes', 'Pantry Dinner'],
    prepTimeMinutes: 5,
    cookTimeMinutes: 15,
    totalTimeMinutes: 20,
    servings: 3,
    difficulty: 'Easy',
    proteinGrams: 14,
    nutritionEstimate: {
      calories: 470,
      proteinGrams: 14,
      carbsGrams: 61,
      fatGrams: 19,
      fiberGrams: 3,
      note: 'Estimated per serving using bronze-die spaghetti and butter; not lab-verified.',
    },
    publishedDate: '2026-12-17',
    updatedDate: '2026-12-27',
    author: 'Mimette Editorial Kitchen',
    quickDinner: true,
    keywords: ['lemon spaghetti', 'garlic pasta', 'quick pasta', 'weeknight dinner', 'parmigiano', 'vegetarian'],
    ingredients: [
      { id: 'ls1', amount: 12, unit: 'oz', name: 'spaghetti', note: 'bronze-die preferred for extra starch', group: 'Pasta' },
      { id: 'ls2', amount: 4, unit: 'tbsp', name: 'unsalted butter', note: 'cut into small cold cubes', group: 'Sauce' },
      { id: 'ls3', amount: 1, unit: 'tbsp', name: 'extra-virgin olive oil', group: 'Sauce' },
      { id: 'ls4', amount: 3, unit: 'cloves', name: 'garlic', note: 'finely sliced', group: 'Sauce' },
      { id: 'ls5', amount: 1, unit: '', name: 'large lemon', note: 'finely zested and juiced', group: 'Sauce' },
      { id: 'ls6', amount: 0.75, unit: 'cup', name: 'finely grated Parmigiano-Reggiano', note: 'plus extra for serving', group: 'Sauce' },
      { id: 'ls7', amount: 0.25, unit: 'cup', name: 'fresh parsley and basil', note: 'finely chopped', group: 'Finishing' },
      { id: 'ls8', amount: 0.5, unit: 'tsp', name: 'freshly cracked black pepper', group: 'Finishing' },
      { id: 'ls9', amount: 0.25, unit: 'tsp', name: 'red pepper flakes', note: 'optional', group: 'Finishing' },
    ],
    substitutions: [
      {
        ingredient: 'Spaghetti',
        alternative: 'Linguine, fettuccine, or tagliatelle',
        note: 'Long ribbons hold onto the emulsified lemon sauce wonderfully.',
      },
      {
        ingredient: 'Parmigiano-Reggiano',
        alternative: 'Pecorino Romano (use slightly less salt in the pasta water)',
        note: 'Adds a slightly sharper, peppery finish.',
      },
    ],
    instructions: [
      {
        step: 1,
        title: 'Boil pasta in generously salted water',
        body: 'Cook the spaghetti in a large pot of well-salted water until just barely al dente. Scoop out and reserve 1 cup of starchy pasta cooking water before draining.',
      },
      {
        step: 2,
        title: 'Warm garlic gently in oil',
        body: 'In a wide skillet over medium-low heat, warm the olive oil and add sliced garlic and red pepper flakes. Cook gently for 2 minutes until fragrant and pale golden—never browned.',
      },
      {
        step: 3,
        title: 'Emulsify with butter, cheese, and lemon',
        body: 'Transfer drained spaghetti directly to the skillet with 1/2 cup reserved pasta water and lemon zest. Remove from high heat, scatter in the cold butter cubes and Parmigiano-Reggiano, and toss vigorously until glossy and creamy. Add lemon juice and extra splashes of pasta water as needed.',
      },
      {
        step: 4,
        title: 'Finish with fresh herbs and pepper',
        body: 'Fold in fresh parsley, basil, and generous freshly cracked black pepper. Twirl into warm shallow bowls and serve immediately.',
      },
    ],
    cookingTips: [
      'Lower the skillet off direct flame before adding Parmigiano so the cheese melts silkily instead of clumping.',
      'Serve alongside our Crispy Lemon-Herb Chicken Thighs or roasted asparagus for a fuller supper.',
    ],
    storageAndReheating: [
      'Fresh emulsified sauces are best eaten immediately. Reheat leftovers gently in a skillet with a splash of hot water to loosen the sheen.',
    ],
    faqs: [
      {
        question: 'Why did my lemon sauce look thin?',
        answer: 'Keep tossing vigorously over very low heat with extra grated Parmigiano—the starch from bronze-die pasta water binds butter and cheese into a glossy coat.',
      },
    ],
    relatedSlugs: ['brown-butter-sage-ricotta-gnocchi', 'lemony-white-bean-tomato-skillet', 'crispy-lemon-herb-chicken-thighs'],
  },
  {
    slug: 'pear-dark-chocolate-almond-galette',
    title: 'Rustic Pear & Dark Chocolate Almond Galette',
    shortDescription:
      'Flaky free-form butter pastry folded casually around bittersweet dark chocolate almond cream and thin fanned slices of ripe caramelized pear.',
    editorialIntro:
      'A galette asks for none of the fuss of a traditional pie dish: roll one chilled disc of butter pastry onto parchment paper, spread dark chocolate almond frangipane inside, fan thinly sliced pears across the center, and fold the edges gently inward. As it bakes, the pastry shatters softly under raw sugar while the pears soften into spiced silk over warm dark chocolate.',
    image: IMAGES.pearGalette,
    imageAlt:
      'Rustic pleated pear and dark chocolate almond galette on parchment over a wooden board with one slice lifted onto a cream dessert plate',
    aspect: 'portrait',
    primaryCategory: 'desserts',
    categories: ['desserts'],
    dietaryTags: ['Vegetarian', 'Weekend Baking'],
    prepTimeMinutes: 25,
    cookTimeMinutes: 35,
    totalTimeMinutes: 60,
    servings: 6,
    difficulty: 'Moderate',
    nutritionEstimate: {
      calories: 380,
      proteinGrams: 7,
      carbsGrams: 42,
      fatGrams: 22,
      fiberGrams: 4,
      note: 'Estimated per slice (1/6 galette); not lab-verified.',
    },
    publishedDate: '2026-12-18',
    updatedDate: '2026-12-28',
    author: 'Mimette Editorial Kitchen',
    keywords: ['pear galette', 'dark chocolate galette', 'almond pastry', 'dessert', 'weekend baking', 'rustic tart'],
    ingredients: [
      { id: 'pg1', amount: 1.25, unit: 'cups', name: 'all-purpose flour', group: 'Pastry Crust' },
      { id: 'pg2', amount: 8, unit: 'tbsp', name: 'cold unsalted butter', note: 'cubed', group: 'Pastry Crust' },
      { id: 'pg3', amount: 3, unit: 'tbsp', name: 'ice water', note: 'plus 1 tbsp if needed', group: 'Pastry Crust' },
      { id: 'pg4', amount: 0.5, unit: 'tsp', name: 'kosher salt', group: 'Pastry Crust' },
      { id: 'pg5', amount: 0.5, unit: 'cup', name: 'blanched almond flour', group: 'Filling' },
      { id: 'pg6', amount: 2.5, unit: 'oz', name: 'bittersweet dark chocolate (70%)', note: 'finely chopped', group: 'Filling' },
      { id: 'pg7', amount: 3, unit: 'tbsp', name: 'brown sugar', group: 'Filling' },
      { id: 'pg8', amount: 2, unit: '', name: 'ripe Bartlett or Bosc pears', note: 'cored and thinly sliced', group: 'Filling' },
      { id: 'pg9', amount: 1, unit: 'tbsp', name: 'coarse raw sugar', note: 'for dusting crust edge', group: 'Finishing' },
    ],
    substitutions: [
      {
        ingredient: 'Pears',
        alternative: 'Firm ripe apples (Honeycrisp or Braeburn) or halved plums',
        note: 'Slice firmly to avoid excess juice during baking.',
      },
      {
        ingredient: 'Homemade pastry',
        alternative: '1 sheet store-bought refrigerated pie crust',
        note: 'Cuts prep time down to 10 minutes on spontaneous evenings.',
      },
    ],
    instructions: [
      {
        step: 1,
        title: 'Mix and chill the butter dough',
        body: 'Pulse or rub the cold butter cubes into the flour and salt until pea-sized flakes remain. Drizzle in ice water and press gently into a disc. Wrap and chill 25 minutes.',
      },
      {
        step: 2,
        title: 'Roll and build the chocolate almond layer',
        body: 'Preheat oven to 400°F (200°C). Roll the chilled dough on parchment paper into a rough 12-inch circle. Scatter the almond flour, brown sugar, and chopped dark chocolate across the center, leaving a 2-inch bare border.',
      },
      {
        step: 3,
        title: 'Fan pears and fold casually',
        body: 'Arrange the thinly sliced pears in gentle overlapping fans over the chocolate. Fold the pastry border loosely over the fruit, pleating gently as you go. Brush edges lightly with water or milk and sprinkle with raw sugar.',
      },
      {
        step: 4,
        title: 'Bake deeply golden',
        body: 'Slide the parchment onto a sheet pan and bake 32 to 36 minutes until the pleated crust is deeply golden brown and the pears are tender. Cool 15 minutes before slicing.',
      },
    ],
    cookingTips: [
      'Firm-ripe pears hold their neat fanned slices cleanly without turning mushy in the oven.',
      'Scatter a spoonful of toasted sliced almonds across the dark chocolate before baking for delicate crunch.',
    ],
    storageAndReheating: [
      'Keep loosely covered at room temperature for up to 2 days; warm briefly in a 325°F oven for 8 minutes to revive the crisp crust.',
    ],
    faqs: [
      {
        question: 'Can I freeze the unbaked galette dough?',
        answer: 'Yes. Wrap the chilled pastry disc tightly and freeze up to 1 month; thaw overnight in the fridge before rolling.',
      },
    ],
    relatedSlugs: ['raspberry-almond-olive-oil-cake', 'baked-vanilla-berry-oatmeal-crisp', 'whipped-ricotta-fig-sourdough-tartines'],
  },
];

export function getRecipeBySlug(slug: string): Recipe | undefined {
  return RECIPES.find((r) => r.slug === slug);
}

export function getRecipesByCategory(categorySlug: string): Recipe[] {
  return RECIPES.filter((r) => r.categories.includes(categorySlug as Recipe['primaryCategory']));
}

export function getTrendingRecipes(): Recipe[] {
  return RECIPES.filter((r) => r.trending).slice(0, 4);
}

export function getQuickDinners(): Recipe[] {
  return RECIPES.filter((r) => r.quickDinner);
}

export function searchRecipes(query: string): Recipe[] {
  const q = query.trim().toLowerCase();
  if (!q) return RECIPES;
  return RECIPES.filter(
    (r) =>
      r.title.toLowerCase().includes(q) ||
      r.shortDescription.toLowerCase().includes(q) ||
      r.primaryCategory.toLowerCase().includes(q) ||
      r.categories.some((c) => c.replace('-', ' ').includes(q)) ||
      r.keywords.some((k) => k.toLowerCase().includes(q)) ||
      r.ingredients.some((ing) => ing.name.toLowerCase().includes(q))
  );
}

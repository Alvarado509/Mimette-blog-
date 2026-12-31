import { Article } from '../types/content';
import { IMAGES } from './categories';

export const ARTICLES: Article[] = [
  {
    slug: 'high-protein-dinners-youll-actually-look-forward-to',
    title: '15 High-Protein Dinners You’ll Actually Look Forward To',
    deck: 'Rich pan sauces, crisp edges, and real pantry ingredients—practical ways to build deeply satisfying weeknight dinners without eating another dry chicken breast.',
    category: 'High Protein',
    categorySlug: 'high-protein',
    author: 'Mimette Editorial Kitchen',
    publishedDate: '2026-12-10',
    updatedDate: '2026-12-22',
    readingTimeMinutes: 7,
    heroImage: IMAGES.dinnerTable,
    heroImageAlt:
      'Sunlit wooden kitchen table set with a warm skillet of lemony white beans, fresh fennel salad, and crusty sourdough bread',
    heroCaption: 'Real everyday dinner rarely needs a rigid formula—just good balance, bright acidity, and a table worth sitting down to.',
    featured: true,
    introParagraphs: [
      'Most high-protein dinner advice reads like a chore: steamed broccoli, unseasoned chicken, and sad meal-prep boxes waiting in the fridge. Cooking that way never lasts past Wednesday. When dinner genuinely tastes bright, comforting, and full of texture, hitting your protein goals simply happens along the way.',
      'The easiest shift is thinking in flavor anchors first—browned garlic, roasted citrus, white miso, crisp chicken skin, or briny olives—and pairing them with reliable whole-food proteins that cook cleanly in a single skillet or sheet pan.',
    ],
    sections: [
      {
        id: 'what-makes-protein-dinners-work',
        heading: 'Start with Flavor, Not Macros Alone',
        paragraphs: [
          'A generous protein-forward meal feels best when it carries fat for richness, acid for lift, and something crisp or fresh at the table. Bone-in chicken thighs hold far more moisture than lean breasts. Miso-glazed salmon develops deep umami in twelve minutes. Even a modest skillet of cannellini beans climbs quickly when paired with soft-boiled eggs, crisp fish, or Greek yogurt.',
        ],
        tip: {
          title: 'Kitchen Habit Worth Keeping',
          body: 'Keep one bright acid (fresh lemons, rice vinegar, or sherry vinegar) and one savory booster (white miso, capers, or grated Parmigiano-Reggiano) within arm’s reach of the stove.',
        },
      },
      {
        id: 'standout-skillets-and-bowls',
        heading: 'Our Favorite Weeknight Lineup',
        paragraphs: [
          'Every dish below is a complete, photographed Mimette recipe—ready to bookmark, scale, and cook directly from your kitchen.',
        ],
        listicleItems: [
          {
            number: '01',
            title: 'Crispy Lemon-Herb Chicken Thighs with Olives & Shallots',
            meta: '47 min · Approx. 38g protein',
            description: 'Seared cast-iron thighs braised gently with charred lemon halves, sweet shallots, and Castelvetrano olives for an unforgettable pan sauce.',
            linkedRecipeSlug: 'crispy-lemon-herb-chicken-thighs',
          },
          {
            number: '02',
            title: 'Miso-Ginger Salmon Rice Bowls with Jammy Egg',
            meta: '25 min · Approx. 36g protein',
            description: 'Caramelized miso salmon flaked over jasmine rice with shaved cucumber ribbons, scallions, and a softly boiled egg.',
            linkedRecipeSlug: 'miso-ginger-salmon-rice-bowls',
          },
          {
            number: '03',
            title: 'Lemony White Bean & Roasted Cherry Tomato Skillet',
            meta: '28 min · Plant-forward',
            description: 'Velvety cannellini beans simmered with blistered cherry tomatoes and lemon wheels—nestle eggs on top for an effortless protein boost.',
            linkedRecipeSlug: 'lemony-white-bean-tomato-skillet',
          },
          {
            number: '04',
            title: 'Warm Farro, Roasted Broccoli & Seared Chicken Bowl',
            meta: '30 min · Approx. 40g protein',
            description: 'Nutty farro holds up far better than delicate lettuce for next-day lunches. Dressed with bright lemon vinaigrette and crumbled feta.',
            linkedRecipeSlug: 'warm-farro-broccoli-chicken-bowl',
          },
          {
            number: '05',
            title: 'Sheet-Pan Paprika Shrimp with Crispy Chickpeas',
            meta: '22 min · Approx. 34g protein',
            description: 'Smoky roasted chickpeas crisp alongside sweet bell peppers before shrimp roasts in for a quick six-minute finish with cool yogurt.',
            linkedRecipeSlug: 'sheet-pan-paprika-shrimp-chickpeas',
          },
          {
            number: '06',
            title: 'Ricotta-Folded Herb Turkey Meatballs in Tomato Sauce',
            meta: '35 min · Approx. 37g protein',
            description: 'A generous scoop of whole-milk ricotta keeps lean ground turkey tender, juicy, and light inside a bubbling crushed tomato skillet.',
            linkedRecipeSlug: 'ricotta-herb-turkey-meatballs',
          },
        ],
      },
      {
        id: 'quick-pantry-improvisations',
        heading: 'Nine More Quick Weeknight Ideas to Improvise',
        paragraphs: [
          'Alongside the six full recipes above, these simple combinations are easy to throw together whenever you want dinner fast without following a strict recipe card:',
        ],
        listicleItems: [
          {
            number: '07',
            title: 'Seared Halibut with Warm Lentils & Dijon Vinaigrette',
            meta: '25 min · Pantry base',
            description: 'Earthy French green lentils cooked with a bay leaf catch the delicate sweetness of flaky white fish.',
          },
          {
            number: '08',
            title: 'Black Bean & Spiced Sweet Potato Skillet with Greek Yogurt',
            meta: '30 min · Vegetarian',
            description: 'Swirl cold salted Greek yogurt over warm cumin-roasted sweet potatoes and black beans for instant creaminess.',
          },
          {
            number: '09',
            title: 'Crispy Tofu & Ginger Greens over Jasmine Rice',
            meta: '25 min · Plant-based',
            description: 'Tear extra-firm tofu by hand for craggy edges that hold onto soy, ginger, and toasted sesame oil.',
          },
          {
            number: '10',
            title: 'Lemon-Dill Salmon Salad on Toasted Country Sourdough',
            meta: '15 min · No-cook assembly',
            description: 'Flake leftover baked salmon with Greek yogurt, celery, capers, and plenty of chopped fresh dill.',
          },
          {
            number: '11',
            title: 'Cottage Cheese & Fresh Basil Tomato Pasta',
            meta: '20 min · Quick pasta',
            description: 'Blend whole-milk cottage cheese with warm tomato sauce off the heat for a silky, lightly protein-boosted weeknight bowl.',
          },
          {
            number: '12',
            title: 'Braised White Beans with Kale & Seared Sausages',
            meta: '30 min · One skillet',
            description: 'Slice chicken sausage into coins and sear until browned before simmering directly with hearty greens and beans.',
          },
          {
            number: '13',
            title: 'Soft-Scrambled Eggs with Smoked Trout & Herbs on Toast',
            meta: '12 min · Breakfast for dinner',
            description: 'Keep gentle low heat for creamy curds and finish with cracked pepper and fresh chives.',
          },
          {
            number: '14',
            title: 'Roasted Cod with Cherry Tomatoes & Castelvetrano Olives',
            meta: '24 min · Sheet pan',
            description: 'Mild white fish absorbs sweet blistered tomato juices beautifully in less than fifteen minutes at 400°F.',
          },
          {
            number: '15',
            title: 'Red Lentil Coconut Dal with Toasted Garlic Oil',
            meta: '30 min · Make-ahead',
            description: 'Red lentils break down effortlessly into a velvety bowl—finish with sizzling garlic and lime juice right before eating.',
          },
        ],
      },
      {
        id: 'building-your-own-rhythm',
        heading: 'Make It Easy to Repeat',
        paragraphs: [
          'The secret to eating well on busy nights is not endless novelty; it is having six or eight trustworthy dinners you can make almost from memory. Pick two proteins, one grain or loaf of bread, and a sharp lemony green salad to sit beside whatever comes off the stove.',
        ],
      },
    ],
    relatedArticleSlugs: ['the-quiet-art-of-one-pan-cooking', 'weeknight-pantry-sauces-that-change-everything'],
    relatedRecipeSlugs: [
      'crispy-lemon-herb-chicken-thighs',
      'miso-ginger-salmon-rice-bowls',
      'warm-farro-broccoli-chicken-bowl',
    ],
  },
  {
    slug: 'weeknight-pantry-sauces-that-change-everything',
    title: 'Four Quiet Pantry Sauces That Transform Simple Dinners',
    deck: 'From nutty brown butter and sage to sweet white miso glaze, learn how small jars of flavor turn ordinary staples into thoughtful meals.',
    category: 'Pasta',
    categorySlug: 'pasta',
    author: 'Mimette Editorial Kitchen',
    publishedDate: '2026-11-24',
    updatedDate: '2026-12-06',
    readingTimeMinutes: 5,
    heroImage: IMAGES.ricottaGnocchi,
    heroImageAlt: 'Homemade ricotta gnocchi coated in nutty brown butter with crispy sage leaves and walnuts',
    heroCaption: 'Brown butter needs only five attentive minutes on the stove to smell deeply toasted and complex.',
    introParagraphs: [
      'When a weeknight meal falls flat, the ingredients themselves are rarely to blame. Almost always, the dish is simply missing a concentrated finishing sauce—something warm, glossy, and aromatic to tie the plate together.',
      'Fortunately, the best everyday sauces do not require simmering all afternoon. They rely on attentive timing and pantry jars you already keep around.',
    ],
    sections: [
      {
        id: 'brown-butter-sage',
        heading: '1. Nutty Brown Butter with Crisp Sage',
        paragraphs: [
          'Melting unsalted butter slowly over medium heat evaporates its water content and gently toasts the milk solids into fragrant golden flecks. Drop fresh sage leaves into the foaming butter for the final thirty seconds and they emerge papery and crisp.',
          'Pour it directly over pillowy homemade ricotta gnocchi, roasted squash, or even buttered white fish with a squeeze of lemon juice.',
        ],
        linkedRecipeSlug: 'brown-butter-sage-ricotta-gnocchi',
      },
      {
        id: 'miso-ginger-glaze',
        heading: '2. Five-Minute White Miso-Ginger Glaze',
        paragraphs: [
          'White (shiro) miso brings mellow sweetness and savory backbone all at once. Whisk two tablespoons with maple syrup, soy sauce, freshly grated ginger, and toasted sesame oil to brush onto salmon fillets, roasted carrots, or warm rice bowls.',
        ],
        image: IMAGES.misoSalmon,
        imageAlt: 'Miso-ginger baked salmon rice bowl with sesame seeds and cucumber',
        imageCaption: 'Under high oven heat, white miso gently blisters into a glossy savory glaze in barely twelve minutes.',
        linkedRecipeSlug: 'miso-ginger-salmon-rice-bowls',
      },
      {
        id: 'starchy-bean-broth',
        heading: '3. Crushed Bean & Roasted Tomato Pan Broth',
        paragraphs: [
          'Whenever you simmer canned beans with olive oil and garlic, press a dozen beans lightly against the skillet wall with a wooden spoon. Their natural starch dissolves cleanly into the liquid, turning thin broth into a velvety sauce without a drop of cream.',
        ],
        linkedRecipeSlug: 'lemony-white-bean-tomato-skillet',
      },
      {
        id: 'charred-lemon-jus',
        heading: '4. Charred Lemon & Olive Pan Jus',
        paragraphs: [
          'Halving a lemon and resting it cut-side down in rendered chicken fat softens sharp acidity into roasted brightness. Finish with smashed Castelvetrano olives and a splash of warm broth for an instant skillet sauce that asks for crusty bread.',
        ],
        linkedRecipeSlug: 'crispy-lemon-herb-chicken-thighs',
      },
    ],
    relatedArticleSlugs: ['the-quiet-art-of-one-pan-cooking', 'high-protein-dinners-youll-actually-look-forward-to'],
    relatedRecipeSlugs: [
      'brown-butter-sage-ricotta-gnocchi',
      'miso-ginger-salmon-rice-bowls',
      'lemony-white-bean-tomato-skillet',
    ],
  },
  {
    slug: 'slow-weekend-mornings-without-the-stress',
    title: 'Slow Weekend Mornings Without Spending Hours at the Stove',
    deck: 'Simple toasted sourdough, softly whipped ricotta, warm berries, and coffee rituals designed to let everyone stay seated at the table.',
    category: 'Breakfast',
    categorySlug: 'breakfast',
    author: 'Mimette Editorial Kitchen',
    publishedDate: '2026-11-12',
    updatedDate: '2026-11-29',
    readingTimeMinutes: 4,
    heroImage: IMAGES.ricottaToast,
    heroImageAlt: 'Morning table with sourdough tartines topped with whipped ricotta, figs, blackberries, and honey beside coffee',
    heroCaption: 'A calm morning breakfast relies more on contrast—warm toast, cool cream, and sweet fruit—than complicated steps.',
    introParagraphs: [
      'Weekend breakfasts have a curious habit of escalating into three separate pans, messy countertops, and someone still flipping pancakes while everyone else finishes their coffee. We prefer a quieter approach: set one generous plate in the middle of the table and keep the whole morning effortless.',
    ],
    sections: [
      {
        id: 'toast-as-a-meal',
        heading: 'Upgrade Good Bread Instead of Baking from Scratch',
        paragraphs: [
          'Thick-cut country sourdough toasted lightly in olive oil turns crisp outside while keeping a pleasant chew within. Top it with lemony whipped ricotta, warm pan-caramelized figs, blackberries, and flaky sea salt for a breakfast that feels deeply thoughtful in under fifteen minutes.',
        ],
        linkedRecipeSlug: 'whipped-ricotta-fig-sourdough-tartines',
      },
      {
        id: 'day-before-bake',
        heading: 'The Case for Baking One Simple Cake on Friday Evening',
        paragraphs: [
          'A rustic single-layer raspberry almond olive oil cake keeps wonderfully under a linen towel or dome on the counter. Slice it straight alongside espresso the next morning—no icing, no rushing, and a kitchen that still smells softly of lemon zest and toasted almonds.',
        ],
        image: IMAGES.raspberryCake,
        imageAlt: 'Slice of rustic raspberry almond olive oil cake with whipped cream and fresh berries',
        imageCaption: 'Olive oil cakes actually grow more tender and cohesive the day after baking.',
        linkedRecipeSlug: 'raspberry-almond-olive-oil-cake',
      },
    ],
    relatedArticleSlugs: ['weeknight-pantry-sauces-that-change-everything', 'high-protein-dinners-youll-actually-look-forward-to'],
    relatedRecipeSlugs: ['whipped-ricotta-fig-sourdough-tartines', 'raspberry-almond-olive-oil-cake'],
  },
  {
    slug: 'the-quiet-art-of-one-pan-cooking',
    title: 'The Quiet Art of One-Pan Cooking for Real Kitchens',
    deck: 'How heat management, dry surfaces, and patient resting turn a single cast-iron skillet into the most capable tool on your stovetop.',
    category: 'One-Pan Meals',
    categorySlug: 'one-pan-meals',
    author: 'Mimette Editorial Kitchen',
    publishedDate: '2026-10-19',
    updatedDate: '2026-12-03',
    readingTimeMinutes: 5,
    heroImage: IMAGES.chickenSkillet,
    heroImageAlt: 'One-pan cast iron chicken thighs with green olives, shallots, and charred lemon on an oak kitchen table',
    heroCaption: 'Layering aromatics directly into the rendering fat builds depth while leaving only one pan to wash.',
    introParagraphs: [
      'A truly good one-pan recipe is never just tossing everything in together and hoping for the best. It is about sequence: browning what wants crispness first, letting sweet aromatics soften in the fond left behind, and finishing everything gently with acid and fresh herbs.',
    ],
    sections: [
      {
        id: 'respect-crowding',
        heading: 'Give Ingredients Room to Brown',
        paragraphs: [
          'Moisture trapped between tightly packed chicken thighs or cherry tomatoes forces ingredients to steam instead of caramelize. A wide 12-inch skillet costs no more cleanup time than a cramped one, yet it changes the entire texture of dinner.',
        ],
        tip: {
          title: 'Two-Step Test',
          body: 'Before adding broth or tomatoes, pause once the meat or shallots have golden color and listen: a gentle sizzle means you are building fond worth deglazing.',
        },
      },
      {
        id: 'finish-bright',
        heading: 'Bring the Pan Straight to the Table',
        paragraphs: [
          'Both our lemon-herb chicken thighs and our ricotta turkey meatballs look right at home placed on a folded kitchen towel in the center of the table. Serve alongside a crisp green salad and bread to soak up the warm juices.',
        ],
        image: IMAGES.turkeyMeatballs,
        imageAlt: 'Tender herb turkey meatballs simmering in tomato sauce inside a shallow cast iron braiser',
        imageCaption: 'Serving directly from the braiser keeps everything warm while encouraging relaxed family-style sharing.',
        linkedRecipeSlug: 'ricotta-herb-turkey-meatballs',
      },
    ],
    relatedArticleSlugs: ['high-protein-dinners-youll-actually-look-forward-to', 'weeknight-pantry-sauces-that-change-everything'],
    relatedRecipeSlugs: [
      'crispy-lemon-herb-chicken-thighs',
      'ricotta-herb-turkey-meatballs',
      'sheet-pan-paprika-shrimp-chickpeas',
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getFeaturedArticle(): Article {
  return ARTICLES.find((a) => a.featured) ?? ARTICLES[0];
}

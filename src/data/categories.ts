import { Category } from '../types/content';

export const IMAGES = {
  chickenSkillet: '/src/assets/images/hero_lemon_herb_chicken_1798733277302.webp',
  ricottaGnocchi: '/src/assets/images/pasta_brown_butter_gnocchi_1798733278163.webp',
  ricottaToast: '/src/assets/images/breakfast_ricotta_toast_1798733280010.webp',
  misoSalmon: '/src/assets/images/quick_dinner_miso_salmon_1798733279029.webp',
  raspberryCake: '/src/assets/images/dessert_raspberry_cake_1798733279712.webp',
  dinnerTable: '/src/assets/images/editorial_dinner_table_1798733279171.webp',
  shrimpSheetPan: '/src/assets/images/shrimp_chickpea_sheetpan_1798746725450.webp',
  turkeyMeatballs: '/src/assets/images/turkey_meatballs_marinara_1798746725255.webp',
  farroChickenBowl: '/src/assets/images/farro_chicken_bowl_1798746725132.webp',
  bakedOatmeal: '/src/assets/images/breakfast_baked_oatmeal_1798747606209.webp',
  lemonSpaghetti: '/src/assets/images/pasta_lemon_spaghetti_1798747607564.webp',
  pearGalette: '/src/assets/images/dessert_pear_galette_1798747605738.webp',
} as const;

export const CATEGORIES: Category[] = [
  {
    slug: 'high-protein',
    name: 'High Protein',
    shortTitle: 'High Protein',
    description: 'Satisfying, protein-rich meals built with real whole ingredients, balanced fats, and bright seasonal flavors.',
    editorialLead:
      'Everyday dishes designed to keep you comfortably full without relying on chalky shortcuts or complicated prep.',
    image: IMAGES.chickenSkillet,
    imageAlt: 'Cast iron skillet of crispy lemon-herb chicken thighs with roasted shallots and green olives',
    featuredRecipeSlug: 'crispy-lemon-herb-chicken-thighs',
  },
  {
    slug: 'quick-dinners',
    name: 'Quick Dinners',
    shortTitle: 'Quick Dinners',
    description: 'Thoughtful weeknight meals that go from pantry and cutting board to the table in thirty minutes or less.',
    editorialLead:
      'Smart heat, concentrated flavor builders like miso and lemon zest, and minimal cleanup for busy Tuesday evenings.',
    image: IMAGES.misoSalmon,
    imageAlt: 'Miso-ginger baked salmon bowl over jasmine rice with jammy soft-boiled egg and cucumber ribbons',
    featuredRecipeSlug: 'miso-ginger-salmon-rice-bowls',
  },
  {
    slug: 'breakfast',
    name: 'Breakfast',
    shortTitle: 'Breakfast',
    description: 'Slow weekend mornings and reliable weekday starts with toasted sourdough, creamy dairy, and fresh fruit.',
    editorialLead:
      'Unfussy breakfast ideas that feel generous without keeping you tied to the stove before coffee.',
    image: IMAGES.ricottaToast,
    imageAlt: 'Toasted country sourdough slices topped with whipped ricotta, caramelized figs, blackberries, and honey',
    featuredRecipeSlug: 'whipped-ricotta-fig-sourdough-tartines',
  },
  {
    slug: 'pasta',
    name: 'Pasta',
    shortTitle: 'Pasta',
    description: 'Comforting bowls of homemade gnocchi, silky pan sauces, and herb-forward pasta dinners worth sitting down for.',
    editorialLead:
      'Technique-driven yet approachable pasta dishes built around butter, good cheese, toasted nuts, and bright herbs.',
    image: IMAGES.ricottaGnocchi,
    imageAlt: 'Shallow speckled bowl of brown butter sage ricotta gnocchi with toasted walnuts and shaved Parmigiano',
    featuredRecipeSlug: 'brown-butter-sage-ricotta-gnocchi',
  },
  {
    slug: 'desserts',
    name: 'Desserts',
    shortTitle: 'Desserts',
    description: 'Rustic single-layer cakes, lightly sweetened fruit bakes, and everyday treats made to share with coffee.',
    editorialLead:
      'Homestyle desserts where olive oil, ripe berries, and toasted almonds do the quiet heavy lifting.',
    image: IMAGES.raspberryCake,
    imageAlt: 'Slice of rustic raspberry almond olive oil cake dusted with powdered sugar on a ceramic plate with whipped cream',
    featuredRecipeSlug: 'raspberry-almond-olive-oil-cake',
  },
  {
    slug: 'one-pan-meals',
    name: 'One-Pan Meals',
    shortTitle: 'One-Pan Meals',
    description: 'Low-cleanup skillet dinners and sheet-pan favorites where every layer of flavor stays right in the pan.',
    editorialLead:
      'Less washing up, richer pan sauces, and simple roasting routines made for real home kitchens.',
    image: IMAGES.dinnerTable,
    imageAlt: 'Sunlit oak kitchen table with a skillet of lemony white beans and roasted tomatoes beside sourdough and green salad',
    featuredRecipeSlug: 'lemony-white-bean-tomato-skillet',
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

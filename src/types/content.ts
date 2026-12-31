export type CategorySlug =
  | 'high-protein'
  | 'quick-dinners'
  | 'breakfast'
  | 'pasta'
  | 'desserts'
  | 'one-pan-meals';

export interface Category {
  slug: CategorySlug;
  name: string;
  shortTitle: string;
  description: string;
  editorialLead: string;
  image: string;
  imageAlt: string;
  featuredRecipeSlug: string;
}

export interface IngredientItem {
  id: string;
  amount: number | null;
  unit: string;
  name: string;
  note?: string;
  group?: string;
}

export interface SubstitutionItem {
  ingredient: string;
  alternative: string;
  note: string;
}

export interface InstructionStep {
  step: number;
  title: string;
  body: string;
  tip?: string;
}

export interface RecipeFAQ {
  question: string;
  answer: string;
}

export interface NutritionEstimate {
  calories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  fiberGrams: number;
  note: string;
}

export interface Recipe {
  slug: string;
  title: string;
  shortDescription: string;
  editorialIntro: string;
  image: string;
  imageAlt: string;
  aspect: 'portrait' | 'landscape';
  primaryCategory: CategorySlug;
  categories: CategorySlug[];
  dietaryTags: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  totalTimeMinutes: number;
  servings: number;
  difficulty: 'Easy' | 'Moderate';
  proteinGrams?: number;
  nutritionEstimate?: NutritionEstimate;
  publishedDate: string;
  updatedDate: string;
  author: string;
  trending?: boolean;
  quickDinner?: boolean;
  keywords: string[];
  ingredients: IngredientItem[];
  substitutions: SubstitutionItem[];
  instructions: InstructionStep[];
  cookingTips: string[];
  storageAndReheating: string[];
  faqs: RecipeFAQ[];
  relatedSlugs: string[];
  equipmentNote?: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  tip?: {
    title: string;
    body: string;
  };
  linkedRecipeSlug?: string;
  listicleItems?: {
    number: string;
    title: string;
    meta?: string;
    description: string;
    linkedRecipeSlug?: string;
  }[];
}

export interface Article {
  slug: string;
  title: string;
  deck: string;
  category: string;
  categorySlug: CategorySlug;
  author: string;
  publishedDate: string;
  updatedDate: string;
  readingTimeMinutes: number;
  heroImage: string;
  heroImageAlt: string;
  heroCaption: string;
  introParagraphs: string[];
  featured?: boolean;
  sections: ArticleSection[];
  relatedArticleSlugs: string[];
  relatedRecipeSlugs: string[];
}

export interface MealPlanDay {
  day: string;
  recipeSlug?: string;
  mealTitle: string;
  categoryLabel: string;
  timeLabel: string;
  proteinLabel?: string;
  note: string;
}

export interface MealPlan {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  focusLabel: string;
  servingsLabel: string;
  prepStrategy: string;
  heroImage: string;
  heroImageAlt: string;
  days: MealPlanDay[];
  pantryEssentials: string[];
}

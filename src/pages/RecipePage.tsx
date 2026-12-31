import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  ChefHat,
  Copy,
  Minus,
  Plus,
  Printer,
  Share2,
  X,
} from 'lucide-react';
import { getRecipeBySlug, RECIPES } from '../data/recipes';
import { getCategoryBySlug } from '../data/categories';
import { useSavedRecipesContext } from '../components/SavedRecipesContext';
import { RecipeCard } from '../components/RecipeCard';
import { SafeImage } from '../components/SafeImage';
import { NewsletterSection } from '../components/NewsletterSection';
import {
  buildPinterestShareUrl,
  formatDate,
  formatIngredientQuantity,
  UnitSystem,
} from '../utils/formatQuantity';
import { useSeo } from '../utils/seo';

export function RecipePage() {
  const { slug } = useParams<{ slug: string }>();
  const recipe = slug ? getRecipeBySlug(slug) : undefined;
  const { isSaved, toggleSave } = useSavedRecipesContext();

  const [servings, setServings] = useState<number>(recipe?.servings ?? 4);
  const [unitSystem, setUnitSystem] = useState<UnitSystem>('us');
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [cookModeOpen, setCookModeOpen] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [prevSlug, setPrevSlug] = useState<string | undefined>(slug);

  if (prevSlug !== slug) {
    setPrevSlug(slug);
    setServings(recipe?.servings ?? 4);
    setCheckedIds({});
    setCookModeOpen(false);
    setActiveStepIndex(0);
    setCopied(false);
  }

  // Keep phone screen awake while Cook Mode is open when supported
  useEffect(() => {
    if (!cookModeOpen) return;
    let sentinel: { release: () => Promise<void> } | null = null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const nav = navigator as Navigator & {
      wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
    };
    if (nav.wakeLock) {
      nav.wakeLock
        .request('screen')
        .then((s) => {
          sentinel = s;
        })
        .catch(() => {
          // Wake lock is optional and may be blocked in some browsers
        });
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCookModeOpen(false);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      if (sentinel) {
        sentinel.release().catch(() => {});
      }
    };
  }, [cookModeOpen]);

  const scale = recipe ? servings / recipe.servings : 1;
  const saved = recipe ? isSaved(recipe.slug) : false;
  const primaryCategory = recipe ? getCategoryBySlug(recipe.primaryCategory) : undefined;

  const groupedIngredients = useMemo(() => {
    if (!recipe) return [];
    const groups: Array<{ label: string; items: typeof recipe.ingredients }> = [];
    for (const item of recipe.ingredients) {
      const label = item.group ?? 'Ingredients';
      const existing = groups.find((g) => g.label === label);
      if (existing) {
        existing.items.push(item);
      } else {
        groups.push({ label, items: [item] });
      }
    }
    return groups;
  }, [recipe]);

  const relatedRecipes = useMemo(() => {
    if (!recipe) return [];
    return recipe.relatedSlugs
      .map((s) => RECIPES.find((r) => r.slug === s))
      .filter((r): r is NonNullable<typeof r> => Boolean(r));
  }, [recipe]);

  const jsonLd = useMemo(() => {
    if (!recipe) return undefined;
    const origin = window.location.origin;
    const recipeUrl = `${origin}/recipes/${recipe.slug}`;
    const recipeSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Recipe',
      name: recipe.title,
      description: recipe.shortDescription,
      image: [`${origin}${recipe.image}`],
      author: { '@type': 'Organization', name: recipe.author },
      datePublished: recipe.publishedDate,
      dateModified: recipe.updatedDate,
      prepTime: `PT${recipe.prepTimeMinutes}M`,
      cookTime: `PT${recipe.cookTimeMinutes}M`,
      totalTime: `PT${recipe.totalTimeMinutes}M`,
      recipeYield: `${recipe.servings} servings`,
      recipeCategory: primaryCategory?.name ?? recipe.primaryCategory,
      keywords: recipe.keywords.join(', '),
      recipeIngredient: recipe.ingredients.map((i) =>
        [i.amount ?? '', i.unit, i.name].filter(Boolean).join(' ').trim()
      ),
      recipeInstructions: recipe.instructions.map((s) => ({
        '@type': 'HowToStep',
        name: s.title,
        text: s.body,
      })),
    };
    if (recipe.nutritionEstimate) {
      recipeSchema.nutrition = {
        '@type': 'NutritionInformation',
        calories: `${recipe.nutritionEstimate.calories} calories`,
        proteinContent: `${recipe.nutritionEstimate.proteinGrams} g`,
        carbohydrateContent: `${recipe.nutritionEstimate.carbsGrams} g`,
        fatContent: `${recipe.nutritionEstimate.fatGrams} g`,
        fiberContent: `${recipe.nutritionEstimate.fiberGrams} g`,
      };
    }

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: 'Recipes', item: `${origin}/recipes` },
        {
          '@type': 'ListItem',
          position: 3,
          name: primaryCategory?.name ?? recipe.primaryCategory,
          item: `${origin}/category/${recipe.primaryCategory}`,
        },
        { '@type': 'ListItem', position: 4, name: recipe.title, item: recipeUrl },
      ],
    };

    return [recipeSchema, breadcrumbSchema];
  }, [recipe, primaryCategory]);

  useSeo({
    title: recipe ? `${recipe.title} — Mimette` : 'Recipe Not Found — Mimette',
    description: recipe?.shortDescription ?? 'Explore everyday recipes on Mimette.',
    type: 'article',
    image: recipe?.image,
    jsonLd,
  });

  if (!recipe) {
    return (
      <main className="max-w-[760px] mx-auto px-4 sm:px-6 py-24 text-center">
        <h1 className="font-serif text-[2.2rem] text-[#302824] mb-4">Recipe not found</h1>
        <p className="text-[15px] text-[#776D66] mb-8">
          That recipe may have moved. Browse the full Mimette recipe index instead.
        </p>
        <Link
          to="/recipes"
          className="inline-flex px-6 py-3 bg-[#B83A50] text-white text-[14px] font-medium rounded-[6px] hover:bg-[#792B3D] transition-colors"
        >
          View all recipes
        </Link>
      </main>
    );
  }

  const toggleIngredient = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleJump = () => {
    const el = document.getElementById('recipe-card');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyLink = async () => {
    const url = `${window.location.origin}/recipes/${recipe.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const pinterestUrl = buildPinterestShareUrl({
    url: `${window.location.origin}/recipes/${recipe.slug}`,
    mediaUrl: `${window.location.origin}${recipe.image}`,
    description: `${recipe.title} — ${recipe.shortDescription}`,
  });

  const currentStep = recipe.instructions[activeStepIndex] ?? recipe.instructions[0];

  const cookModeModal =
    cookModeOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="no-print fixed inset-0 z-[120] bg-[#FFFCF8] flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Cook mode"
          >
            <div className="px-4 sm:px-8 h-16 border-b border-[#EAE3DC] flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#792B3D]">
                  Cook Mode · Step {currentStep.step} of {recipe.instructions.length}
                </p>
                <p className="font-serif text-[1rem] text-[#302824] truncate">{recipe.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setCookModeOpen(false)}
                aria-label="Exit cook mode"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium border border-[#EAE3DC] rounded-[6px] text-[#302824] hover:border-[#302824] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
                Exit
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 sm:px-10 py-10 sm:py-16 flex flex-col justify-center max-w-[760px] mx-auto w-full">
              <span className="font-serif text-[2.2rem] text-[#B83A50] leading-none mb-3 tabular-nums">
                {currentStep.step < 10 ? `0${currentStep.step}` : currentStep.step}
              </span>
              <h2 className="font-serif text-[clamp(1.75rem,3.6vw,2.6rem)] leading-[1.15] text-[#302824] mb-5">
                {currentStep.title}
              </h2>
              <p className="text-[1.18rem] sm:text-[1.32rem] leading-[1.7] text-[#302824]/92 mb-6">
                {currentStep.body}
              </p>
              {currentStep.tip && (
                <div className="bg-[#F8E3DA]/55 border border-[#EAE3DC] rounded-[10px] p-5 text-[15px] leading-relaxed text-[#302824]">
                  <strong className="text-[#792B3D] font-medium">Kitchen tip:</strong>{' '}
                  {currentStep.tip}
                </div>
              )}
            </div>

            <div className="px-4 sm:px-8 py-4 border-t border-[#EAE3DC] bg-white flex items-center justify-between gap-4 shrink-0">
              <button
                type="button"
                disabled={activeStepIndex === 0}
                onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium border border-[#EAE3DC] rounded-[6px] text-[#302824] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </button>

              <span className="text-[13px] text-[#776D66] tabular-nums hidden sm:inline">
                {activeStepIndex + 1} / {recipe.instructions.length}
              </span>

              {activeStepIndex < recipe.instructions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setActiveStepIndex((i) => Math.min(recipe.instructions.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium bg-[#B83A50] text-white hover:bg-[#792B3D] rounded-[6px] cursor-pointer"
                >
                  Next step
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setCookModeOpen(false)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium bg-[#687650] text-white rounded-[6px] cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  Finish cooking
                </button>
              )}
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <main>
      <article className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16">
        <div className="no-print max-w-[780px]">
          <nav
            aria-label="Breadcrumb"
            className="text-[12px] text-[#776D66] mb-5 flex flex-wrap items-center gap-x-2"
          >
            <Link to="/" className="hover:text-[#302824]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/recipes" className="hover:text-[#302824]">
              Recipes
            </Link>
            <span aria-hidden="true">/</span>
            <Link to={`/category/${recipe.primaryCategory}`} className="hover:text-[#302824]">
              {primaryCategory?.name ?? recipe.primaryCategory}
            </Link>
          </nav>

          <div className="flex flex-wrap items-center gap-x-2 text-[12px] text-[#776D66] mb-3">
            <span className="font-medium tracking-[0.06em] uppercase text-[#792B3D]">
              {primaryCategory?.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>Updated {formatDate(recipe.updatedDate)}</span>
            <span aria-hidden="true">·</span>
            <span>{recipe.author}</span>
          </div>

          <h1 className="font-serif text-[clamp(2.15rem,4.2vw,3.35rem)] font-medium leading-[1.09] tracking-[-0.02em] text-[#302824] mb-4">
            {recipe.title}
          </h1>

          <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[#776D66] mb-7">
            {recipe.shortDescription}
          </p>

          {/* Action Bar */}
          <div className="flex flex-wrap items-center gap-2.5 mb-10">
            <button
              type="button"
              onClick={handleJump}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium bg-[#B83A50] text-white hover:bg-[#792B3D] transition-colors rounded-[6px] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowDown className="w-3.5 h-3.5" />
              Jump to Recipe
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveStepIndex(0);
                setCookModeOpen(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border border-[#302824] bg-[#302824] text-white hover:bg-[#493D37] transition-colors rounded-[6px] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChefHat className="w-3.5 h-3.5" />
              Cook Mode
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border border-[#EAE3DC] bg-white text-[#302824] hover:border-[#302824] transition-colors rounded-[6px] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
            <button
              type="button"
              onClick={() => toggleSave(recipe.slug)}
              aria-pressed={saved}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border rounded-[6px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                saved
                  ? 'border-[#B83A50] bg-[#F8E3DA]/60 text-[#792B3D]'
                  : 'border-[#EAE3DC] bg-white text-[#302824] hover:border-[#B83A50]'
              }`}
            >
              <Bookmark
                className="w-3.5 h-3.5"
                fill={saved ? '#B83A50' : 'none'}
                stroke={saved ? '#B83A50' : 'currentColor'}
              />
              {saved ? 'Saved' : 'Save'}
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border border-[#EAE3DC] bg-white text-[#302824] hover:border-[#302824] transition-colors rounded-[6px] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#687650]" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Link copied' : 'Copy link'}
            </button>
            <a
              href={pinterestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border border-[#EAE3DC] bg-white text-[#302824] hover:border-[#792B3D] hover:text-[#792B3D] transition-colors rounded-[6px] whitespace-nowrap shrink-0"
            >
              <Share2 className="w-3.5 h-3.5" />
              Pinterest
            </a>
          </div>
        </div>

        {/* Hero Photograph + Key Specs */}
        <div className="no-print grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-14">
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#EAE3DC] rounded-[12px] p-2.5 sm:p-3 shadow-[0_12px_30px_-24px_rgba(48,40,36,0.28)]">
              <div className="overflow-hidden rounded-[8px] bg-[#EAE3DC]/40">
                <SafeImage
                  src={recipe.image}
                  alt={recipe.imageAlt}
                  loading="eager"
                  fetchPriority="high"
                  fallbackTitle={recipe.title}
                  className={`w-full ${
                    recipe.aspect === 'portrait' ? 'aspect-[3/4] max-h-[640px]' : 'aspect-[4/3]'
                  } object-cover`}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <dl className="grid grid-cols-2 gap-y-5 gap-x-6 border-y border-[#EAE3DC] py-6">
              <div>
                <dt className="text-[12px] text-[#776D66] mb-0.5">Prep time</dt>
                <dd className="font-serif text-[1.25rem] text-[#302824] tabular-nums">
                  {recipe.prepTimeMinutes} min
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[#776D66] mb-0.5">Cook time</dt>
                <dd className="font-serif text-[1.25rem] text-[#302824] tabular-nums">
                  {recipe.cookTimeMinutes} min
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[#776D66] mb-0.5">Total time</dt>
                <dd className="font-serif text-[1.25rem] text-[#792B3D] tabular-nums">
                  {recipe.totalTimeMinutes} min
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[#776D66] mb-0.5">Yield</dt>
                <dd className="font-serif text-[1.25rem] text-[#302824] tabular-nums">
                  {recipe.servings} servings
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[#776D66] mb-0.5">Difficulty</dt>
                <dd className="text-[14px] font-medium text-[#302824]">{recipe.difficulty}</dd>
              </div>
              <div>
                <dt className="text-[12px] text-[#776D66] mb-0.5">Dietary notes</dt>
                <dd className="text-[13px] text-[#302824]">{recipe.dietaryTags.join(' · ')}</dd>
              </div>
            </dl>

            <div className="space-y-4">
              <p className="text-[16px] leading-[1.8] text-[#302824] editorial-dropcap">
                {recipe.editorialIntro}
              </p>
              {recipe.equipmentNote && (
                <p className="text-[14px] leading-[1.65] text-[#776D66] border-t border-[#EAE3DC] pt-4">
                  <strong className="font-medium text-[#302824]">Equipment note:</strong>{' '}
                  {recipe.equipmentNote}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Dedicated Editorial Notes Before Card */}
        <div className="no-print max-w-[760px] space-y-12 mb-16">
          <section>
            <h2 className="font-serif text-[1.65rem] leading-tight text-[#302824] mb-4">
              Ingredient substitutions
            </h2>
            <div className="divide-y divide-[#EAE3DC] border-y border-[#EAE3DC]">
              {recipe.substitutions.map((sub) => (
                <div
                  key={sub.ingredient}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                >
                  <div className="sm:col-span-4 text-[14px] font-medium text-[#302824]">
                    {sub.ingredient}
                  </div>
                  <div className="sm:col-span-8 text-[14px] leading-relaxed text-[#776D66]">
                    <span className="text-[#302824]">{sub.alternative}.</span> {sub.note}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-serif text-[1.65rem] leading-tight text-[#302824] mb-4">
              Helpful cooking tips
            </h2>
            <ul className="space-y-3 text-[15px] leading-[1.7] text-[#302824]">
              {recipe.cookingTips.map((tip, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="text-[#B83A50] font-serif tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Interactive & Printable Recipe Card */}
        <section
          id="recipe-card"
          aria-label="Printable recipe card"
          className="print-only-card scroll-mt-24 bg-white border border-[#EAE3DC] rounded-[12px] p-6 sm:p-10 lg:p-12 shadow-[0_14px_34px_-26px_rgba(48,40,36,0.28)]"
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-[#EAE3DC]">
            <div className="max-w-[58ch]">
              <p className="text-[11.5px] tracking-[0.14em] uppercase text-[#792B3D] mb-2">
                Mimette Recipe Card
              </p>
              <h2 className="font-serif text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.14] text-[#302824] mb-3">
                {recipe.title}
              </h2>
              <p className="text-[14px] leading-[1.65] text-[#776D66]">{recipe.shortDescription}</p>
            </div>
            <div className="no-print flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium border border-[#302824] text-[#302824] hover:bg-[#302824] hover:text-white transition-colors rounded-[6px] cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print
              </button>
              <button
                type="button"
                onClick={() => toggleSave(recipe.slug)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium rounded-[6px] transition-colors cursor-pointer ${
                  saved
                    ? 'bg-[#B83A50] text-white'
                    : 'bg-[#F8E3DA] text-[#792B3D] hover:bg-[#B83A50] hover:text-white'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} />
                {saved ? 'Saved' : 'Save'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-b border-[#EAE3DC] text-[13px]">
            <div>
              <span className="block text-[#776D66]">Prep</span>
              <span className="font-medium text-[#302824] tabular-nums">
                {recipe.prepTimeMinutes} min
              </span>
            </div>
            <div>
              <span className="block text-[#776D66]">Cook</span>
              <span className="font-medium text-[#302824] tabular-nums">
                {recipe.cookTimeMinutes} min
              </span>
            </div>
            <div>
              <span className="block text-[#776D66]">Total</span>
              <span className="font-medium text-[#302824] tabular-nums">
                {recipe.totalTimeMinutes} min
              </span>
            </div>
            <div>
              <span className="block text-[#776D66]">Servings</span>
              <span className="font-medium text-[#302824] tabular-nums">{servings}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-8">
            {/* Ingredients Column with Serving Scaler, US/Metric Toggle & Checkboxes */}
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="font-serif text-[1.45rem] text-[#302824]">Ingredients</h3>
                <div className="no-print flex items-center gap-1.5 border border-[#EAE3DC] rounded-[6px] px-2 py-1 bg-[#FFFCF8]">
                  <button
                    type="button"
                    onClick={() => setServings((s) => Math.max(1, s - 1))}
                    aria-label="Decrease servings"
                    className="w-7 h-7 flex items-center justify-center text-[#302824] hover:text-[#B83A50] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[12px] font-medium tabular-nums px-1.5 text-[#302824]">
                    {servings} serv
                  </span>
                  <button
                    type="button"
                    onClick={() => setServings((s) => Math.min(16, s + 1))}
                    aria-label="Increase servings"
                    className="w-7 h-7 flex items-center justify-center text-[#302824] hover:text-[#B83A50] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-6 text-[12px]">
                <div className="flex items-center gap-1.5">
                  <span className="text-[#776D66] mr-1">Scale:</span>
                  {[0.5, 1, 2].map((mult) => {
                    const targetServings = Math.max(1, Math.round(recipe.servings * mult));
                    const active = servings === targetServings;
                    return (
                      <button
                        key={mult}
                        type="button"
                        onClick={() => setServings(targetServings)}
                        className={`px-2.5 py-1 rounded-[5px] border transition-colors cursor-pointer tabular-nums ${
                          active
                            ? 'border-[#302824] bg-[#302824] text-white'
                            : 'border-[#EAE3DC] text-[#302824] hover:border-[#302824]'
                        }`}
                      >
                        {mult}x
                      </button>
                    );
                  })}
                </div>

                <div
                  className="inline-flex items-center p-0.5 rounded-[6px] bg-[#F8E3DA]/55 border border-[#EAE3DC]"
                  role="group"
                  aria-label="Measurement units"
                >
                  <button
                    type="button"
                    onClick={() => setUnitSystem('us')}
                    className={`px-2.5 py-1 rounded-[4px] font-medium transition-colors cursor-pointer ${
                      unitSystem === 'us'
                        ? 'bg-white text-[#302824] shadow-sm'
                        : 'text-[#776D66] hover:text-[#302824]'
                    }`}
                  >
                    US
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnitSystem('metric')}
                    className={`px-2.5 py-1 rounded-[4px] font-medium transition-colors cursor-pointer ${
                      unitSystem === 'metric'
                        ? 'bg-white text-[#302824] shadow-sm'
                        : 'text-[#776D66] hover:text-[#302824]'
                    }`}
                  >
                    Metric
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                {groupedIngredients.map((group) => (
                  <div key={group.label}>
                    {groupedIngredients.length > 1 && (
                      <h4 className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#792B3D] mb-3">
                        {group.label}
                      </h4>
                    )}
                    <ul className="space-y-2.5">
                      {group.items.map((item) => {
                        const checked = Boolean(checkedIds[item.id]);
                        const { amountText, unitText } = formatIngredientQuantity(
                          item.amount,
                          item.unit,
                          scale,
                          unitSystem
                        );
                        return (
                          <li key={item.id}>
                            <label className="flex items-start gap-3 cursor-pointer select-none text-[14px] leading-[1.55]">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleIngredient(item.id)}
                                className="sr-only"
                              />
                              <span
                                aria-hidden="true"
                                className={`mt-0.5 w-4 h-4 rounded-[3px] border flex items-center justify-center shrink-0 transition-colors ${
                                  checked
                                    ? 'bg-[#687650] border-[#687650] text-white'
                                    : 'border-[#C9BEB4] bg-white'
                                }`}
                              >
                                {checked && <Check className="w-3 h-3" strokeWidth={2.5} />}
                              </span>
                              <span
                                className={
                                  checked ? 'line-through text-[#776D66]' : 'text-[#302824]'
                                }
                              >
                                {amountText && (
                                  <strong className="font-semibold tabular-nums">
                                    {amountText}
                                    {unitText ? ` ${unitText}` : ''}{' '}
                                  </strong>
                                )}
                                {item.name}
                                {item.note && (
                                  <span className="text-[#776D66]">, {item.note}</span>
                                )}
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
              {unitSystem === 'metric' && (
                <p className="mt-4 text-[11.5px] text-[#776D66]">
                  Metric equivalents are approximate kitchen conversions for cups, tablespoons, teaspoons, and ounces.
                </p>
              )}
            </div>

            {/* Instructions Column */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h3 className="font-serif text-[1.45rem] text-[#302824]">Instructions</h3>
                <button
                  type="button"
                  onClick={() => {
                    setActiveStepIndex(0);
                    setCookModeOpen(true);
                  }}
                  className="no-print inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#792B3D] hover:text-[#B83A50] cursor-pointer"
                >
                  <ChefHat className="w-3.5 h-3.5" />
                  Open Cook Mode
                </button>
              </div>
              <ol className="space-y-6">
                {recipe.instructions.map((step) => (
                  <li key={step.step} className="grid grid-cols-[auto_1fr] gap-4">
                    <span className="font-serif text-[1.25rem] leading-none text-[#B83A50] tabular-nums pt-0.5">
                      {step.step}.
                    </span>
                    <div>
                      <h4 className="font-sans text-[15px] font-semibold text-[#302824] mb-1">
                        {step.title}
                      </h4>
                      <p className="text-[15px] leading-[1.7] text-[#302824]/90">{step.body}</p>
                      {step.tip && (
                        <p className="mt-2 text-[13px] leading-relaxed text-[#687650]">
                          <strong className="font-medium">Tip:</strong> {step.tip}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>

              {recipe.nutritionEstimate && (
                <div className="mt-10 pt-6 border-t border-[#EAE3DC]">
                  <h4 className="text-[13px] font-semibold text-[#302824] mb-3">
                    Nutrition estimate (per serving)
                  </h4>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 text-[13px] tabular-nums mb-2">
                    <div>
                      <span className="block text-[#776D66]">Calories</span>
                      <span className="font-medium text-[#302824]">
                        ~{recipe.nutritionEstimate.calories}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[#776D66]">Protein</span>
                      <span className="font-medium text-[#302824]">
                        ~{recipe.nutritionEstimate.proteinGrams}g
                      </span>
                    </div>
                    <div>
                      <span className="block text-[#776D66]">Carbs</span>
                      <span className="font-medium text-[#302824]">
                        ~{recipe.nutritionEstimate.carbsGrams}g
                      </span>
                    </div>
                    <div>
                      <span className="block text-[#776D66]">Fat</span>
                      <span className="font-medium text-[#302824]">
                        ~{recipe.nutritionEstimate.fatGrams}g
                      </span>
                    </div>
                    <div>
                      <span className="block text-[#776D66]">Fiber</span>
                      <span className="font-medium text-[#302824]">
                        ~{recipe.nutritionEstimate.fiberGrams}g
                      </span>
                    </div>
                  </div>
                  <p className="text-[12px] text-[#776D66] leading-relaxed">
                    {recipe.nutritionEstimate.note}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Storage & FAQs */}
        <div className="no-print max-w-[760px] mt-16 space-y-14">
          <section>
            <h2 className="font-serif text-[1.65rem] text-[#302824] mb-4">
              Storage &amp; reheating
            </h2>
            <ul className="space-y-2.5 text-[15px] leading-[1.7] text-[#302824]">
              {recipe.storageAndReheating.map((line, i) => (
                <li
                  key={i}
                  className="pl-4 relative before:content-[''] before:w-1.5 before:h-1.5 before:bg-[#687650] before:rounded-full before:absolute before:left-0 before:top-[0.72rem]"
                >
                  {line}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-[1.65rem] text-[#302824] mb-5">
              Frequently asked questions
            </h2>
            <div className="divide-y divide-[#EAE3DC] border-y border-[#EAE3DC]">
              {recipe.faqs.map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="list-none flex items-center justify-between gap-4 font-serif text-[1.15rem] text-[#302824] cursor-pointer">
                    <span>{faq.question}</span>
                    <span className="text-[#B83A50] text-[1.2rem] shrink-0 group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#776D66]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        {/* Related Recipes */}
        {relatedRecipes.length > 0 && (
          <section className="no-print mt-20 pt-14 border-t border-[#EAE3DC]">
            <h2 className="font-serif text-[1.85rem] text-[#302824] mb-8">
              You may also enjoy
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
              {relatedRecipes.map((rel) => (
                <RecipeCard key={rel.slug} recipe={rel} aspectClass="aspect-[3/4]" />
              ))}
            </div>
          </section>
        )}
      </article>

      <div className="no-print">
        <NewsletterSection source={`recipe-${recipe.slug}`} />
      </div>

      {cookModeModal}
    </main>
  );
}

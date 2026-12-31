import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { getRecipeBySlug, getRecipesByCategory } from '../data/recipes';
import { RecipeCard } from '../components/RecipeCard';
import { SafeImage } from '../components/SafeImage';
import { NewsletterSection } from '../components/NewsletterSection';
import { useSeo } from '../utils/seo';

type SortOption = 'featured' | 'quickest' | 'protein' | 'newest';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? getCategoryBySlug(slug) : undefined;
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [quickOnly, setQuickOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(6);

  const recipes = useMemo(() => {
    if (!category) return [];
    let list = getRecipesByCategory(category.slug);
    if (quickOnly) {
      list = list.filter((r) => r.totalTimeMinutes <= 30);
    }
    if (sortBy === 'quickest') {
      list = [...list].sort((a, b) => a.totalTimeMinutes - b.totalTimeMinutes);
    } else if (sortBy === 'protein') {
      list = [...list].sort((a, b) => (b.proteinGrams ?? 0) - (a.proteinGrams ?? 0));
    } else if (sortBy === 'newest') {
      list = [...list].sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
    }
    return list;
  }, [category, sortBy, quickOnly]);

  const featuredRecipe = category ? getRecipeBySlug(category.featuredRecipeSlug) : undefined;

  useSeo({
    title: category ? `${category.name} Recipes — Mimette` : 'Category Not Found — Mimette',
    description: category?.description ?? 'Explore Mimette recipe categories.',
    image: category?.image,
    jsonLd: category
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Recipes', item: `${window.location.origin}/recipes` },
            {
              '@type': 'ListItem',
              position: 3,
              name: category.name,
              item: `${window.location.origin}/category/${category.slug}`,
            },
          ],
        }
      : undefined,
  });

  if (!category) {
    return (
      <main className="max-w-[760px] mx-auto px-4 sm:px-6 py-24 text-center">
        <h1 className="font-serif text-[2.2rem] text-[#302824] mb-4">Category not found</h1>
        <p className="text-[15px] text-[#776D66] mb-8">
          Browse our main recipe archive to find what you are looking for.
        </p>
        <Link
          to="/recipes"
          className="inline-flex items-center px-6 py-3 bg-[#B83A50] text-white text-[14px] font-medium rounded-sm hover:bg-[#792B3D] transition-colors"
        >
          Browse all recipes
        </Link>
      </main>
    );
  }

  return (
    <main>
      <section className="border-b border-[#EAE3DC] bg-[#FFFCF8] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-[12px] text-[#776D66] mb-4">
            <Link to="/" className="hover:text-[#302824]">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/recipes" className="hover:text-[#302824]">Recipes</Link>
            <span className="mx-2">/</span>
            <span className="text-[#302824]">{category.name}</span>
          </nav>

          <h1 className="font-serif text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.08] tracking-[-0.02em] text-[#302824] mb-4">
            {category.name}
          </h1>
          <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[#776D66] max-w-[60ch]">
            {category.description} {category.editorialLead}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                to={`/category/${c.slug}`}
                className={`px-3.5 py-1.5 text-[13px] rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                  c.slug === category.slug
                    ? 'bg-[#302824] text-white font-medium'
                    : 'bg-[#F8E3DA]/45 text-[#302824] hover:bg-[#F8E3DA]'
                }`}
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {featuredRecipe && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 border-b border-[#EAE3DC]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <Link
                to={`/recipes/${featuredRecipe.slug}`}
                className="group block overflow-hidden rounded-sm bg-[#EAE3DC]/40"
              >
                <SafeImage
                  src={featuredRecipe.image}
                  alt={featuredRecipe.imageAlt}
                  loading="eager"
                  fallbackTitle={featuredRecipe.title}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </Link>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[12px] font-medium text-[#792B3D] mb-2">
                Featured in {category.name}
              </p>
              <h2 className="font-serif text-[clamp(1.75rem,2.8vw,2.4rem)] leading-[1.15] text-[#302824] mb-3.5">
                <Link
                  to={`/recipes/${featuredRecipe.slug}`}
                  className="hover:text-[#792B3D] transition-colors"
                >
                  {featuredRecipe.title}
                </Link>
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#776D66] mb-4 max-w-[54ch]">
                {featuredRecipe.shortDescription}
              </p>
              <div className="flex flex-wrap items-center gap-x-2 text-[13px] text-[#776D66] mb-6 tabular-nums">
                <span>{featuredRecipe.totalTimeMinutes} min total</span>
                <span aria-hidden="true">·</span>
                <span>Serves {featuredRecipe.servings}</span>
                {featuredRecipe.proteinGrams && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#687650]">~{featuredRecipe.proteinGrams}g protein</span>
                  </>
                )}
              </div>
              <Link
                to={`/recipes/${featuredRecipe.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#B83A50] text-white text-[13px] font-medium rounded-sm hover:bg-[#792B3D] transition-colors"
              >
                Cook this recipe
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#EAE3DC]">
          <p className="text-[13px] text-[#776D66] tabular-nums">
            {recipes.length} {recipes.length === 1 ? 'recipe' : 'recipes'} in {category.name}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setQuickOnly((prev) => !prev)}
              className={`px-3 py-2 text-[13px] border rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                quickOnly
                  ? 'border-[#687650] bg-[#687650] text-white'
                  : 'border-[#EAE3DC] text-[#302824] hover:border-[#687650]'
              }`}
            >
              30 min or less
            </button>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort recipes"
              className="bg-white border border-[#EAE3DC] px-3 py-2 text-[13px] text-[#302824] rounded-sm focus:border-[#B83A50] focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="quickest">Quickest first</option>
              <option value="protein">Highest protein</option>
            </select>
          </div>
        </div>

        {recipes.length === 0 ? (
          <div className="py-12 text-center border border-[#EAE3DC] rounded-sm">
            <p className="text-[15px] text-[#776D66] mb-4">
              No recipes in this category match the 30-minute filter yet.
            </p>
            <button
              type="button"
              onClick={() => setQuickOnly(false)}
              className="px-4 py-2 text-[13px] font-medium bg-[#B83A50] text-white rounded-sm cursor-pointer"
            >
              Show all in {category.name}
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
              {recipes.slice(0, visibleCount).map((recipe) => (
                <RecipeCard key={recipe.slug} recipe={recipe} showDescription />
              ))}
            </div>
            {visibleCount < recipes.length && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 6)}
                  className="px-6 py-3 border border-[#302824] text-[14px] font-medium rounded-sm cursor-pointer"
                >
                  Load more
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <NewsletterSection source={`category-${category.slug}`} />
    </main>
  );
}

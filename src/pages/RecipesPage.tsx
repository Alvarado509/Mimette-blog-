import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { RECIPES } from '../data/recipes';
import { RecipeCard } from '../components/RecipeCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { useSeo } from '../utils/seo';

type SortOption = 'featured' | 'quickest' | 'protein' | 'newest';

export function RecipesPage() {
  useSeo({
    title: 'All Recipes — Mimette',
    description:
      'Browse the complete Mimette recipe index including high-protein dinners, 30-minute weeknight meals, pasta, breakfasts, one-pan skillets, and desserts.',
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [maxTime, setMaxTime] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [visibleCount, setVisibleCount] = useState<number>(6);

  const filteredRecipes = useMemo(() => {
    let list = [...RECIPES];
    if (selectedCategory !== 'all') {
      list = list.filter((r) => r.categories.includes(selectedCategory as typeof r.primaryCategory));
    }
    if (maxTime !== null) {
      list = list.filter((r) => r.totalTimeMinutes <= maxTime);
    }
    if (sortBy === 'quickest') {
      list.sort((a, b) => a.totalTimeMinutes - b.totalTimeMinutes);
    } else if (sortBy === 'protein') {
      list.sort((a, b) => (b.proteinGrams ?? 0) - (a.proteinGrams ?? 0));
    } else if (sortBy === 'newest') {
      list.sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
    }
    return list;
  }, [selectedCategory, maxTime, sortBy]);

  const shownRecipes = filteredRecipes.slice(0, visibleCount);

  return (
    <main>
      <section className="border-b border-[#EAE3DC] bg-[#FFFCF8] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-[12px] text-[#776D66] mb-4">
            <Link to="/" className="hover:text-[#302824]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[#302824]">Recipes</span>
          </nav>
          <h1 className="font-serif text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.08] tracking-[-0.02em] text-[#302824] mb-4">
            The Recipe Index
          </h1>
          <p className="text-[16px] leading-[1.7] text-[#776D66] max-w-[58ch]">
            Every recipe published in the Mimette kitchen—tested for everyday timing, honest ingredients, and clear step-by-step instructions.
          </p>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 mb-10 border-b border-[#EAE3DC]">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setVisibleCount(6);
              }}
              className={`px-3.5 py-2 text-[13px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#302824] text-white'
                  : 'bg-[#F8E3DA]/55 text-[#302824] hover:bg-[#F8E3DA]'
              }`}
            >
              All ({RECIPES.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.slug);
                  setVisibleCount(6);
                }}
                className={`px-3.5 py-2 text-[13px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.slug
                    ? 'bg-[#302824] text-white'
                    : 'bg-[#F8E3DA]/45 text-[#302824] hover:bg-[#F8E3DA]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setMaxTime((prev) => (prev === 30 ? null : 30))}
              className={`px-3 py-2 text-[13px] border rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                maxTime === 30
                  ? 'border-[#687650] bg-[#687650] text-white'
                  : 'border-[#EAE3DC] text-[#302824] hover:border-[#687650]'
              }`}
            >
              30 min or less
            </button>

            <label className="flex items-center gap-2 text-[13px] text-[#776D66]">
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-white border border-[#EAE3DC] px-3 py-2 text-[13px] text-[#302824] rounded-sm focus:border-[#B83A50] focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="quickest">Quickest first</option>
                <option value="protein">Highest protein</option>
              </select>
            </label>
          </div>
        </div>

        {shownRecipes.length === 0 ? (
          <div className="py-16 text-center border border-[#EAE3DC] rounded-sm">
            <p className="font-serif text-[1.4rem] text-[#302824] mb-2">
              No recipes match those filters
            </p>
            <p className="text-[14px] text-[#776D66] mb-5">
              Try clearing the 30-minute filter or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setMaxTime(null);
              }}
              className="px-5 py-2.5 text-[13px] font-medium bg-[#B83A50] text-white rounded-sm hover:bg-[#792B3D] transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <>
            <p className="text-[13px] text-[#776D66] mb-6 tabular-nums">
              Showing {shownRecipes.length} of {filteredRecipes.length} recipes
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
              {shownRecipes.map((recipe) => (
                <RecipeCard key={recipe.slug} recipe={recipe} showDescription />
              ))}
            </div>

            {visibleCount < filteredRecipes.length && (
              <div className="mt-12 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 6)}
                  className="px-6 py-3 text-[14px] font-medium border border-[#302824] text-[#302824] hover:bg-[#302824] hover:text-white transition-colors rounded-sm cursor-pointer"
                >
                  Load more recipes
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <NewsletterSection source="recipes-index" />
    </main>
  );
}

import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { searchRecipes } from '../data/recipes';
import { ARTICLES } from '../data/articles';
import { RecipeCard } from '../components/RecipeCard';
import { ArticleCard } from '../components/ArticleCard';
import { useSeo } from '../utils/seo';

const SUGGESTED_TERMS = ['lemon', 'salmon', 'ricotta', 'chicken', 'one pan', 'raspberry'];

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [inputValue, setInputValue] = useState(initialQuery);

  const query = searchParams.get('q') ?? '';

  useSeo({
    title: query ? `Search results for "${query}" — Mimette` : 'Search Recipes & Articles — Mimette',
    description: 'Search Mimette recipes by title, ingredient, or category, and explore related kitchen guides.',
  });

  const matchingRecipes = useMemo(() => searchRecipes(query), [query]);
  const matchingArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.deck.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed) {
      setSearchParams({ q: trimmed });
    } else {
      setSearchParams({});
    }
  };

  const applySuggestion = (term: string) => {
    setInputValue(term);
    setSearchParams({ q: term });
  };

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-[740px] mb-12">
        <nav aria-label="Breadcrumb" className="text-[12px] text-[#776D66] mb-4">
          <Link to="/" className="hover:text-[#302824]">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-[#302824]">Search</span>
        </nav>

        <h1 className="font-serif text-[clamp(2.1rem,4vw,3.1rem)] leading-[1.1] tracking-[-0.02em] text-[#302824] mb-5">
          Search Mimette
        </h1>

        <form onSubmit={handleSubmit} className="flex items-center gap-3 mb-4" role="search">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-[#776D66] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Search recipes, ingredients, or categories..."
              className="w-full bg-white border border-[#EAE3DC] pl-10 pr-10 py-3 text-[15px] text-[#302824] placeholder:text-[#776D66] rounded-sm focus:border-[#B83A50] focus:outline-none"
            />
            {inputValue && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setInputValue('');
                  setSearchParams({});
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#776D66] hover:text-[#302824] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-[#B83A50] text-white text-[14px] font-medium rounded-sm hover:bg-[#792B3D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Search
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#776D66]">
          <span>Popular ingredients:</span>
          {SUGGESTED_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => applySuggestion(term)}
              className="text-[#792B3D] underline underline-offset-4 decoration-[#EAE3DC] hover:decoration-[#B83A50] cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      <section className="mb-14">
        <div className="flex items-baseline justify-between gap-4 pb-4 mb-8 border-b border-[#EAE3DC]">
          <h2 className="font-serif text-[1.6rem] text-[#302824]">
            {query ? `Recipes matching “${query}”` : 'All recipes'}
          </h2>
          <span className="text-[13px] text-[#776D66] tabular-nums">
            {matchingRecipes.length} {matchingRecipes.length === 1 ? 'result' : 'results'}
          </span>
        </div>

        {matchingRecipes.length === 0 ? (
          <div className="py-12 text-center border border-[#EAE3DC] bg-white rounded-sm">
            <p className="font-serif text-[1.35rem] text-[#302824] mb-2">
              No recipes found for “{query}”
            </p>
            <p className="text-[14px] text-[#776D66] mb-5">
              Try searching for a staple ingredient like lemon, salmon, olives, ricotta, or thyme.
            </p>
            <button
              type="button"
              onClick={() => {
                setInputValue('');
                setSearchParams({});
              }}
              className="px-5 py-2.5 text-[13px] font-medium bg-[#302824] text-white rounded-sm cursor-pointer"
            >
              View all recipes
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
            {matchingRecipes.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} showDescription />
            ))}
          </div>
        )}
      </section>

      {matchingArticles.length > 0 && (
        <section className="pt-10 border-t border-[#EAE3DC]">
          <h2 className="font-serif text-[1.6rem] text-[#302824] mb-8">
            Related articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {matchingArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

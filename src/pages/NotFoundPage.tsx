import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { getTrendingRecipes } from '../data/recipes';
import { RecipeCard } from '../components/RecipeCard';
import { useSeo } from '../utils/seo';

export function NotFoundPage() {
  useSeo({
    title: 'Page Not Found — Mimette',
    description: 'We could not find that page on Mimette. Search recipes or browse popular dishes instead.',
  });

  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const suggestions = getTrendingRecipes().slice(0, 3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  };

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="max-w-[640px] mx-auto text-center mb-16">
        <p className="text-[12px] font-medium tracking-[0.14em] uppercase text-[#792B3D] mb-3">
          Error 404
        </p>
        <h1 className="font-serif text-[clamp(2.2rem,4.5vw,3.4rem)] leading-[1.08] text-[#302824] mb-4">
          This recipe seems to be off the table.
        </h1>
        <p className="text-[16px] leading-[1.7] text-[#776D66] mb-8">
          The page you tried to reach could not be found. Search by ingredient below or browse a category instead.
        </p>

        <form
          onSubmit={handleSubmit}
          role="search"
          className="max-w-[460px] mx-auto flex gap-2 bg-white border border-[#DFD5CA] rounded-[8px] p-1.5 mb-6 focus-within:border-[#B83A50]"
        >
          <div className="relative flex-1 flex items-center">
            <Search className="w-4 h-4 text-[#776D66] ml-3 shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search recipes or ingredients..."
              className="w-full bg-transparent px-2.5 py-2 text-[14px] text-[#302824] placeholder:text-[#776D66] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2 text-[13px] font-medium bg-[#B83A50] text-white hover:bg-[#792B3D] transition-colors rounded-[6px] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Search
          </button>
        </form>

        <div className="flex flex-wrap justify-center gap-2 text-[13px]">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className="px-3.5 py-1.5 rounded-[6px] border border-[#EAE3DC] bg-white text-[#302824] hover:border-[#B83A50] hover:text-[#792B3D] transition-colors"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      <section className="pt-12 border-t border-[#EAE3DC]">
        <h2 className="font-serif text-[1.75rem] text-[#302824] text-center mb-8">
          Popular from the kitchen
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
          {suggestions.map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} />
          ))}
        </div>
      </section>
    </main>
  );
}

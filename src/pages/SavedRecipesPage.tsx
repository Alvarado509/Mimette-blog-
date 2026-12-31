import { Link } from 'react-router-dom';
import { RECIPES } from '../data/recipes';
import { useSavedRecipesContext } from '../components/SavedRecipesContext';
import { RecipeCard } from '../components/RecipeCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { useSeo } from '../utils/seo';

export function SavedRecipesPage() {
  useSeo({
    title: 'Saved Recipes — Mimette',
    description: 'Your locally saved Mimette recipe collection, ready whenever you step into the kitchen.',
  });

  const { savedSlugs, clearSaved } = useSavedRecipesContext();
  const savedRecipes = savedSlugs
    .map((slug) => RECIPES.find((r) => r.slug === slug))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <main>
      <section className="border-b border-[#EAE3DC] bg-[#FFFCF8] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <nav aria-label="Breadcrumb" className="text-[12px] text-[#776D66] mb-4">
              <Link to="/" className="hover:text-[#302824]">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-[#302824]">Saved Recipes</span>
            </nav>
            <h1 className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] leading-[1.08] tracking-[-0.02em] text-[#302824] mb-3">
              Saved Recipes
            </h1>
            <p className="text-[15px] leading-[1.7] text-[#776D66] max-w-[54ch]">
              Stored privately in your browser using local storage—no account required.
            </p>
          </div>

          {savedRecipes.length > 0 && (
            <button
              type="button"
              onClick={clearSaved}
              className="text-[13px] font-medium text-[#792B3D] underline underline-offset-4 decoration-[#EAE3DC] hover:decoration-[#B83A50] self-start sm:self-end cursor-pointer"
            >
              Clear all saved
            </button>
          )}
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {savedRecipes.length === 0 ? (
          <div className="max-w-[540px] mx-auto text-center py-14 border border-[#EAE3DC] bg-white px-6 rounded-sm">
            <h2 className="font-serif text-[1.6rem] text-[#302824] mb-2.5">
              Your recipe box is empty
            </h2>
            <p className="text-[15px] leading-relaxed text-[#776D66] mb-7">
              Tap the bookmark icon on any recipe card or recipe page to keep it close for weeknight cooking.
            </p>
            <Link
              to="/recipes"
              className="inline-flex px-6 py-3 bg-[#B83A50] text-white text-[14px] font-medium rounded-sm hover:bg-[#792B3D] transition-colors"
            >
              Browse recipes
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
            {savedRecipes.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} showDescription />
            ))}
          </div>
        )}
      </section>

      <NewsletterSection source="saved-page" />
    </main>
  );
}

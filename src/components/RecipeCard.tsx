import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Clock } from 'lucide-react';
import { Recipe } from '../types/content';
import { getCategoryBySlug } from '../data/categories';
import { useSavedRecipesContext } from './SavedRecipesContext';
import { SafeImage } from './SafeImage';

interface RecipeCardProps {
  recipe: Recipe;
  showDescription?: boolean;
  aspectClass?: string;
}

export function RecipeCard({
  recipe,
  showDescription = false,
  aspectClass = 'aspect-[3/4]',
}: RecipeCardProps) {
  const { isSaved, toggleSave } = useSavedRecipesContext();
  const saved = isSaved(recipe.slug);
  const category = getCategoryBySlug(recipe.primaryCategory);

  return (
    <article className="group h-full flex flex-col bg-white border border-[#EAE3DC] rounded-[10px] p-2.5 sm:p-3 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#D9CCC0] hover:shadow-[0_16px_34px_-20px_rgba(48,40,36,0.32)]">
      <div className="relative overflow-hidden rounded-[6px] bg-[#EAE3DC]/40">
        <Link to={`/recipes/${recipe.slug}`} className="block">
          <SafeImage
            src={recipe.image}
            alt={recipe.imageAlt}
            fallbackTitle={recipe.title}
            className={`w-full ${aspectClass} object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
          />
        </Link>

        {/* Soft scrim solely behind bookmark affordance for legibility */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#302824]/25 to-transparent"
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={() => toggleSave(recipe.slug)}
          aria-label={saved ? `Remove ${recipe.title} from saved recipes` : `Save ${recipe.title}`}
          aria-pressed={saved}
          className={`absolute top-2.5 right-2.5 w-9 h-9 flex items-center justify-center rounded-full backdrop-blur-[2px] shadow-sm transition-colors cursor-pointer ${
            saved
              ? 'bg-[#B83A50] text-white hover:bg-[#792B3D]'
              : 'bg-[#FFFCF8]/95 text-[#302824] hover:text-[#B83A50]'
          }`}
        >
          <Bookmark
            className="w-4 h-4"
            strokeWidth={1.8}
            fill={saved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <div className="flex-1 flex flex-col pt-4 pb-1 px-1">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <Link
            to={`/category/${recipe.primaryCategory}`}
            className="text-[11px] font-medium tracking-[0.09em] uppercase text-[#792B3D] hover:text-[#B83A50] transition-colors truncate"
          >
            {category?.name ?? recipe.primaryCategory}
          </Link>
          {recipe.proteinGrams && recipe.categories.includes('high-protein') && (
            <span className="text-[11px] font-medium tabular-nums text-[#687650] whitespace-nowrap shrink-0">
              ~{recipe.proteinGrams}g protein
            </span>
          )}
        </div>

        <h3 className="font-serif text-[1.2rem] sm:text-[1.25rem] leading-[1.28] tracking-[-0.012em] text-[#302824] group-hover:text-[#B83A50] transition-colors">
          <Link to={`/recipes/${recipe.slug}`}>{recipe.title}</Link>
        </h3>

        {showDescription && (
          <p className="mt-2 text-[14px] leading-[1.62] text-[#776D66] line-clamp-2">
            {recipe.shortDescription}
          </p>
        )}

        <div className="mt-auto pt-4">
          <div className="pt-3 border-t border-[#EAE3DC]/80 flex items-center justify-between gap-3 text-[12px] text-[#776D66]">
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#776D66]/80" strokeWidth={1.7} />
              {recipe.totalTimeMinutes} min
            </span>
            <Link
              to={`/recipes/${recipe.slug}`}
              className="inline-flex items-center gap-1 font-medium text-[#302824] group-hover:text-[#B83A50] transition-colors whitespace-nowrap shrink-0"
            >
              View recipe
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

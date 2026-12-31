import { Link } from 'react-router-dom';
import { ArrowRight, Printer } from 'lucide-react';
import { RECIPES } from '../data/recipes';
import { SafeImage } from '../components/SafeImage';
import { CookbookMockup } from '../components/CookbookMockup';
import { useSeo } from '../utils/seo';

export function KitchenGuidePage() {
  useSeo({
    title: 'Everyday Plates — Printable Kitchen Guide — Mimette',
    description:
      'Browse and print the Mimette Everyday Plates starter booklet featuring our favorite weeknight dinners, pantry sauces, and simple weekend bakes.',
  });

  const featured = RECIPES.slice(0, 6);

  return (
    <main className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Breadcrumb" className="text-[12px] text-[#776D66]">
          <Link to="/" className="hover:text-[#302824]">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-[#302824]">Kitchen Guide</span>
        </nav>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-medium bg-[#B83A50] text-white hover:bg-[#792B3D] transition-colors rounded-[6px] cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          Print or Save as PDF
        </button>
      </div>

      {/* Printable Booklet Cover */}
      <section className="print-only-card bg-[#F8E3DA]/45 border border-[#EAE3DC] rounded-[14px] p-8 sm:p-12 mb-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-5">
          <CookbookMockup />
        </div>
        <div className="md:col-span-7">
          <p className="text-[11.5px] font-medium tracking-[0.16em] uppercase text-[#792B3D] mb-2">
            Mimette Starter Booklet
          </p>
          <h1 className="font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] text-[#302824] mb-4">
            Everyday <span className="italic text-[#792B3D]">Plates</span>
          </h1>
          <p className="text-[15.5px] leading-[1.7] text-[#302824]/85 mb-5">
            Our calm printable edition gathering six flagship weeknight recipes, reliable flavor builders, and simple pantry substitutions. Use your browser’s <strong>Print → Save as PDF</strong> option to keep an offline copy on your tablet or in your kitchen binder.
          </p>
          <p className="text-[13px] text-[#776D66]">
            Tip: For individual scaled ingredient lists with checkboxes, open any recipe card below.
          </p>
        </div>
      </section>

      {/* Pantry Anchor Cheat Sheet */}
      <section className="bg-white border border-[#EAE3DC] rounded-[12px] p-6 sm:p-9 mb-12">
        <h2 className="font-serif text-[1.65rem] text-[#302824] mb-2">
          Five Pantry Flavor Anchors
        </h2>
        <p className="text-[14.5px] text-[#776D66] mb-6">
          Keep these close to the stove to elevate almost any weeknight skillet or grain bowl.
        </p>
        <div className="divide-y divide-[#EAE3DC] text-[14.5px]">
          <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
            <span className="sm:col-span-4 font-medium text-[#302824]">White (shiro) miso</span>
            <span className="sm:col-span-8 text-[#776D66]">Whisk with maple syrup, soy sauce, and ginger for a 12-minute salmon or vegetable glaze.</span>
          </div>
          <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
            <span className="sm:col-span-4 font-medium text-[#302824]">Fresh lemons &amp; zest</span>
            <span className="sm:col-span-8 text-[#776D66]">Roast halved lemons cut-side down to mellow sharpness into savory pan jus.</span>
          </div>
          <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
            <span className="sm:col-span-4 font-medium text-[#302824]">Browned unsalted butter</span>
            <span className="sm:col-span-8 text-[#776D66]">Melt slowly until milk solids smell nutty, then crisp fresh sage leaves right inside.</span>
          </div>
          <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
            <span className="sm:col-span-4 font-medium text-[#302824]">Castelvetrano olives</span>
            <span className="sm:col-span-8 text-[#776D66]">Mild, buttery brine that balances rich chicken thighs, fish, and tomato broths.</span>
          </div>
          <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
            <span className="sm:col-span-4 font-medium text-[#302824]">Whole-milk ricotta</span>
            <span className="sm:col-span-8 text-[#776D66]">Fold into turkey meatballs for tenderness, blend for tartines, or turn into 20-minute gnocchi.</span>
          </div>
        </div>
      </section>

      {/* Flagship Recipes Directory */}
      <section>
        <h2 className="font-serif text-[1.75rem] text-[#302824] mb-6">
          Included Recipes
        </h2>
        <div className="space-y-4">
          {featured.map((recipe, idx) => (
            <div
              key={recipe.slug}
              className="bg-white border border-[#EAE3DC] rounded-[10px] p-4 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
            >
              <SafeImage
                src={recipe.image}
                alt={recipe.imageAlt}
                className="w-full sm:w-24 aspect-[4/3] sm:aspect-[3/4] object-cover rounded-[6px] shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-[11.5px] font-medium tracking-[0.08em] uppercase text-[#792B3D] mb-1 tabular-nums">
                  0{idx + 1} · {recipe.totalTimeMinutes} min · Serves {recipe.servings}
                </p>
                <h3 className="font-serif text-[1.25rem] text-[#302824] mb-1.5">
                  {recipe.title}
                </h3>
                <p className="text-[14px] text-[#776D66] leading-relaxed mb-2">
                  {recipe.shortDescription}
                </p>
                <p className="text-[12.5px] text-[#302824]/80">
                  <strong>Key ingredients:</strong>{' '}
                  {recipe.ingredients.slice(0, 5).map((i) => i.name).join(', ')}
                </p>
              </div>
              <Link
                to={`/recipes/${recipe.slug}`}
                className="no-print inline-flex items-center gap-1.5 text-[13px] font-medium text-[#B83A50] hover:text-[#792B3D] whitespace-nowrap shrink-0"
              >
                Full card
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

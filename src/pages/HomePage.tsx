import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, IMAGES } from '../data/categories';
import { getQuickDinners, getRecipeBySlug, getTrendingRecipes } from '../data/recipes';
import { ARTICLES, getFeaturedArticle } from '../data/articles';
import { RecipeCard } from '../components/RecipeCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { SafeImage } from '../components/SafeImage';
import { formatDate } from '../utils/formatQuantity';
import { useSeo } from '../utils/seo';

export function HomePage() {
  useSeo({
    title: 'Mimette — Good Food, Real Life & Everyday Recipes',
    description:
      'Discover approachable everyday recipes, high-protein weeknight dinners, seasonal baking, and thoughtful meal plans at Mimette.',
    image: IMAGES.chickenSkillet,
  });

  const heroRecipe = getRecipeBySlug('crispy-lemon-herb-chicken-thighs')!;
  const trendingRecipes = getTrendingRecipes();
  const featuredArticle = getFeaturedArticle();
  const latestArticles = ARTICLES.filter((a) => a.slug !== featuredArticle.slug);
  const quickDinners = getQuickDinners().slice(0, 3);
  const heroMiniPicks = [
    getRecipeBySlug('whipped-ricotta-fig-sourdough-tartines'),
    getRecipeBySlug('brown-butter-sage-ricotta-gnocchi'),
    getRecipeBySlug('raspberry-almond-olive-oil-cake'),
  ].filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <main>
      {/* Warm Editorial Blog Masthead Intro */}
      <section className="border-b border-[#EAE3DC] bg-[#FFFCF8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-1 lg:py-4">
              <div>
                <p className="text-[12px] font-medium tracking-[0.16em] uppercase text-[#792B3D] mb-4">
                  Everyday Kitchen Journal
                </p>
                <h1 className="font-serif text-[clamp(2.65rem,5.2vw,4.3rem)] font-medium leading-[1.04] tracking-[-0.025em] text-[#302824] mb-5 max-w-[13ch]">
                  Good food. <span className="italic text-[#792B3D]">Real life.</span> Every day.
                </h1>
                <p className="text-[16px] sm:text-[17px] leading-[1.72] text-[#776D66] max-w-[44ch] mb-8">
                  Approachable weeknight dinners, slow weekend breakfasts, and simple pantry recipes photographed right in the kitchen.
                </p>
                <div className="flex flex-wrap items-center gap-5 mb-10">
                  <Link
                    to="/recipes"
                    className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium bg-[#B83A50] text-white hover:bg-[#792B3D] transition-colors rounded-sm whitespace-nowrap shrink-0"
                  >
                    Explore Recipes
                    <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
                  </Link>
                  <Link
                    to={`/articles/${featuredArticle.slug}`}
                    className="text-[14px] font-medium text-[#302824] underline underline-offset-4 decoration-[#EAE3DC] hover:decoration-[#B83A50] hover:text-[#792B3D] transition-colors whitespace-nowrap shrink-0"
                  >
                    Read latest guide
                  </Link>
                </div>
              </div>

              {/* Charming mini blog strip right inside hero */}
              <div className="pt-6 border-t border-[#EAE3DC]">
                <p className="text-[12px] text-[#776D66] mb-3.5">
                  Fresh from the journal this week
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {heroMiniPicks.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/recipes/${item.slug}`}
                      className="group flex items-center gap-3 min-w-0"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        fallbackTitle={item.title}
                        className="w-12 h-14 rounded-sm object-cover shrink-0 border border-[#EAE3DC]"
                      />
                      <span className="font-serif text-[0.95rem] leading-snug text-[#302824] group-hover:text-[#B83A50] transition-colors line-clamp-2">
                        {item.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full bg-[#F8E3DA]/55 p-3 sm:p-4 rounded-md border border-[#EAE3DC]">
                <Link
                  to={`/recipes/${heroRecipe.slug}`}
                  className="group block overflow-hidden rounded-sm bg-[#EAE3DC]/40 h-full"
                >
                  <SafeImage
                    src={heroRecipe.image}
                    alt={heroRecipe.imageAlt}
                    loading="eager"
                    fetchPriority="high"
                    fallbackTitle={heroRecipe.title}
                    className="w-full aspect-[4/4.6] lg:aspect-auto lg:h-full max-h-[560px] object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                  />
                </Link>
                <div className="pt-3 px-1 flex items-baseline justify-between gap-4 text-[13px]">
                  <Link
                    to={`/recipes/${heroRecipe.slug}`}
                    className="font-serif text-[1.05rem] text-[#302824] hover:text-[#B83A50] transition-colors truncate"
                  >
                    {heroRecipe.title}
                  </Link>
                  <span className="text-[12px] text-[#776D66] tabular-nums whitespace-nowrap shrink-0">
                    {heroRecipe.totalTimeMinutes} min
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Circular Food-Blog Category Strip */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 border-b border-[#EAE3DC]">
        <div className="text-center max-w-[520px] mx-auto mb-10">
          <p className="text-[12px] font-medium tracking-[0.12em] uppercase text-[#792B3D] mb-1.5">
            Find your craving
          </p>
          <h2 className="font-serif text-[clamp(1.7rem,2.6vw,2.2rem)] leading-tight text-[#302824]">
            Browse by category
          </h2>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-7 sm:gap-x-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              to={`/category/${category.slug}`}
              className="group flex flex-col items-center text-center"
            >
              <div className="w-[88px] h-[88px] sm:w-[116px] sm:h-[116px] rounded-full overflow-hidden border-2 border-[#EAE3DC] group-hover:border-[#B83A50] transition-colors p-0.5 bg-white mb-3">
                <SafeImage
                  src={category.image}
                  alt={category.imageAlt}
                  fallbackTitle={category.name}
                  className="w-full h-full object-cover rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
              </div>
              <span className="font-serif text-[0.98rem] sm:text-[1.06rem] text-[#302824] group-hover:text-[#B83A50] transition-colors leading-snug">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Recipes */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[12px] font-medium text-[#792B3D] mb-1">Most cooked this season</p>
            <h2 className="font-serif text-[clamp(1.75rem,2.6vw,2.35rem)] leading-tight tracking-[-0.015em] text-[#302824]">
              Reader favorites
            </h2>
          </div>
          <Link
            to="/recipes"
            className="text-[13px] font-medium text-[#792B3D] hover:text-[#B83A50] transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
          >
            See all recipes
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {trendingRecipes.map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} />
          ))}
        </div>
      </section>

      {/* Warm Peach-Tinted Featured Story Band */}
      <section className="bg-[#F8E3DA]/45 border-y border-[#EAE3DC] py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <div className="bg-white p-2.5 sm:p-3.5 rounded-md border border-[#EAE3DC] shadow-[0_12px_30px_-20px_rgba(48,40,36,0.3)]">
                <Link
                  to={`/articles/${featuredArticle.slug}`}
                  className="group block overflow-hidden rounded-sm bg-[#EAE3DC]/40"
                >
                  <SafeImage
                    src={featuredArticle.heroImage}
                    alt={featuredArticle.heroImageAlt}
                    fallbackTitle={featuredArticle.title}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                  />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-x-2 text-[12px] text-[#776D66] mb-3">
                <span className="font-medium text-[#792B3D]">Featured Story</span>
                <span aria-hidden="true">·</span>
                <span>{featuredArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{featuredArticle.readingTimeMinutes} min read</span>
              </div>
              <h2 className="font-serif text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.12] tracking-[-0.02em] text-[#302824] mb-4">
                <Link
                  to={`/articles/${featuredArticle.slug}`}
                  className="hover:text-[#792B3D] transition-colors"
                >
                  {featuredArticle.title}
                </Link>
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-[1.72] text-[#302824]/80 mb-7">
                {featuredArticle.deck}
              </p>
              <Link
                to={`/articles/${featuredArticle.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium bg-[#302824] text-white hover:bg-[#B83A50] transition-colors rounded-sm"
              >
                Read the Article
                <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Authentic Classic Blog Layout: Latest Articles Stream + Cozy Sidebar */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22 border-b border-[#EAE3DC]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Main Blog Stream */}
          <div className="lg:col-span-8">
            <div className="flex items-end justify-between gap-4 pb-5 mb-10 border-b border-[#EAE3DC]">
              <div>
                <p className="text-[12px] text-[#776D66] mb-1">Essays, technique &amp; pantry notes</p>
                <h2 className="font-serif text-[clamp(1.75rem,2.6vw,2.25rem)] leading-tight text-[#302824]">
                  Latest from Mimette
                </h2>
              </div>
              <Link
                to="/articles"
                className="text-[13px] font-medium text-[#792B3D] hover:text-[#B83A50] transition-colors whitespace-nowrap shrink-0"
              >
                All articles
              </Link>
            </div>

            <div className="space-y-6">
              {latestArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group bg-white border border-[#EAE3DC] rounded-[10px] p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center transition-all duration-300 hover:border-[#D9CCC0] hover:shadow-[0_14px_30px_-20px_rgba(48,40,36,0.28)]"
                >
                  <Link
                    to={`/articles/${article.slug}`}
                    className="sm:col-span-5 block overflow-hidden rounded-[6px] bg-[#EAE3DC]/40"
                  >
                    <SafeImage
                      src={article.heroImage}
                      alt={article.heroImageAlt}
                      fallbackTitle={article.title}
                      className="w-full aspect-[4/3] object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="sm:col-span-7 px-1">
                    <div className="flex flex-wrap items-center gap-x-2 text-[11.5px] text-[#776D66] mb-2">
                      <span className="font-medium tracking-[0.06em] uppercase text-[#792B3D]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatDate(article.publishedDate)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readingTimeMinutes} min read</span>
                    </div>
                    <h3 className="font-serif text-[1.35rem] sm:text-[1.48rem] leading-[1.22] tracking-[-0.015em] text-[#302824] group-hover:text-[#B83A50] transition-colors mb-2">
                      <Link to={`/articles/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="text-[14px] leading-[1.62] text-[#776D66] mb-3 line-clamp-2">
                      {article.deck}
                    </p>
                    <Link
                      to={`/articles/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#792B3D] hover:text-[#B83A50] transition-colors"
                    >
                      Continue reading
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right Blog Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-white border border-[#EAE3DC] rounded-[12px] p-6 text-center shadow-[0_12px_28px_-24px_rgba(48,40,36,0.28)]">
              <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 border-2 border-[#F8E3DA]">
                <SafeImage
                  src={IMAGES.ricottaToast}
                  alt="Morning sourdough tartines with whipped ricotta and espresso at Mimette"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif text-[1.35rem] text-[#302824] mb-2">
                Welcome to Mimette
              </h3>
              <p className="text-[14px] leading-[1.68] text-[#776D66] mb-4">
                An independent cooking journal dedicated to warm weeknight dinners, simple pantry sauces, and unfussy seasonal baking meant for real tables.
              </p>
              <Link
                to="/about"
                className="text-[13px] font-medium text-[#B83A50] hover:text-[#792B3D] underline underline-offset-4 decoration-[#B83A50]/40"
              >
                About our kitchen
              </Link>
            </div>

            <div className="border-t border-[#EAE3DC] pt-7">
              <h3 className="font-serif text-[1.25rem] text-[#302824] mb-4">
                Cook by meal plan
              </h3>
              <div className="space-y-3 text-[14px]">
                <Link
                  to="/meal-plans?plan=high-protein-weeknight-plan"
                  className="flex items-center justify-between py-2 border-b border-[#EAE3DC]/80 text-[#302824] hover:text-[#B83A50] transition-colors"
                >
                  <span>High-Protein Weeknight Plan</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#776D66]" />
                </Link>
                <Link
                  to="/meal-plans?plan=thirty-minute-weeknight-plan"
                  className="flex items-center justify-between py-2 border-b border-[#EAE3DC]/80 text-[#302824] hover:text-[#B83A50] transition-colors"
                >
                  <span>Quick 30-Minute Dinners</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#776D66]" />
                </Link>
                <Link
                  to="/meal-plans?plan=budget-friendly-pantry-plan"
                  className="flex items-center justify-between py-2 border-b border-[#EAE3DC]/80 text-[#302824] hover:text-[#B83A50] transition-colors"
                >
                  <span>Budget Pantry Weekend Table</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#776D66]" />
                </Link>
              </div>
            </div>

            <div className="border-t border-[#EAE3DC] pt-7">
              <h3 className="font-serif text-[1.25rem] text-[#302824] mb-4">
                Kitchen table notes
              </h3>
              <p className="font-serif italic text-[1.15rem] leading-[1.55] text-[#792B3D]">
                “Good weeknight cooking isn’t about perfection—it’s about warm pan juices, a squeeze of fresh lemon, and sitting down together.”
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Quick and Easy Dinners */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[12px] font-medium text-[#687650] mb-1">
              Ready in 30 minutes or less
            </p>
            <h2 className="font-serif text-[clamp(1.75rem,2.6vw,2.25rem)] leading-tight tracking-[-0.015em] text-[#302824]">
              Quick and easy dinners
            </h2>
          </div>
          <Link
            to="/category/quick-dinners"
            className="text-[13px] font-medium text-[#792B3D] hover:text-[#B83A50] transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
          >
            See all quick dinners
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {quickDinners.map((recipe) => (
            <RecipeCard
              key={recipe.slug}
              recipe={recipe}
              showDescription
              aspectClass="aspect-[4/3]"
            />
          ))}
        </div>
      </section>

      {/* Free Ebook Newsletter Acquisition */}
      <NewsletterSection id="free-ebook" source="home-ebook" />

      {/* Warm Closing Philosophy */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
        <div className="max-w-[700px] mx-auto text-center">
          <p className="text-[12px] tracking-[0.14em] uppercase text-[#776D66] mb-3">
            About Mimette
          </p>
          <h2 className="font-serif text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.18] tracking-[-0.015em] text-[#302824] mb-5">
            Making everyday cooking simpler, calmer, and genuinely worth sitting down for.
          </h2>
          <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#776D66] mb-7">
            Straightforward recipes built around real grocery lists and home-kitchen timing. No complicated flourishes, no artificial shortcuts—just clear instructions and honest food meant to be cooked again next week.
          </p>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#792B3D] hover:text-[#B83A50] underline underline-offset-4 decoration-[#EAE3DC] hover:decoration-[#B83A50] transition-colors"
          >
            Read our cooking philosophy
            <ArrowRight className="w-4 h-4" strokeWidth={1.7} />
          </Link>
        </div>
      </section>
    </main>
  );
}

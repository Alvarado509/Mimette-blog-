import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronDown, Share2 } from 'lucide-react';
import { ARTICLES, getArticleBySlug } from '../data/articles';
import { getRecipeBySlug, getTrendingRecipes } from '../data/recipes';
import { CATEGORIES } from '../data/categories';
import { NewsletterSection } from '../components/NewsletterSection';
import { SafeImage } from '../components/SafeImage';
import { ArticleCard } from '../components/ArticleCard';
import { buildPinterestShareUrl, formatDate } from '../utils/formatQuantity';
import { useSeo } from '../utils/seo';

export function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;
  const [tocOpen, setTocOpen] = useState(true);

  const popularRecipes = useMemo(() => getTrendingRecipes().slice(0, 4), []);

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    const mapped = article.relatedArticleSlugs
      .map((s) => ARTICLES.find((a) => a.slug === s))
      .filter((a): a is NonNullable<typeof a> => Boolean(a));
    if (mapped.length > 0) return mapped;
    return ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);
  }, [article]);

  const readNextArticle = relatedArticles[0];
  const moreRelatedArticles = relatedArticles.slice(1);

  const jsonLd = useMemo(() => {
    if (!article) return undefined;
    const origin = window.location.origin;
    const url = `${origin}/articles/${article.slug}`;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.deck,
        image: [`${origin}${article.heroImage}`],
        author: { '@type': 'Organization', name: article.author },
        publisher: { '@type': 'Organization', name: 'Mimette' },
        datePublished: article.publishedDate,
        dateModified: article.updatedDate,
        mainEntityOfPage: url,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Articles', item: `${origin}/articles` },
          { '@type': 'ListItem', position: 3, name: article.title, item: url },
        ],
      },
    ];
  }, [article]);

  useSeo({
    title: article ? `${article.title} — Mimette` : 'Article Not Found — Mimette',
    description: article?.deck ?? 'Read editorial cooking guides on Mimette.',
    type: 'article',
    image: article?.heroImage,
    jsonLd,
  });

  if (!article) {
    return (
      <main className="max-w-[760px] mx-auto px-4 sm:px-6 py-24 text-center">
        <h1 className="font-serif text-[2.2rem] text-[#302824] mb-4">Article not found</h1>
        <p className="text-[15px] text-[#776D66] mb-8">
          Explore our latest editorial stories and kitchen guides.
        </p>
        <Link
          to="/articles"
          className="inline-flex px-6 py-3 bg-[#B83A50] text-white text-[14px] font-medium rounded-sm hover:bg-[#792B3D] transition-colors"
        >
          Browse all articles
        </Link>
      </main>
    );
  }

  const pinterestUrl = buildPinterestShareUrl({
    url: `${window.location.origin}/articles/${article.slug}`,
    mediaUrl: `${window.location.origin}${article.heroImage}`,
    description: `${article.title} — ${article.deck}`,
  });

  return (
    <main>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-20">
        {/* Header block */}
        <header className="max-w-[780px] mb-10">
          <nav
            aria-label="Breadcrumb"
            className="text-[12px] text-[#776D66] mb-5 flex flex-wrap items-center gap-x-2"
          >
            <Link to="/" className="hover:text-[#302824]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/articles" className="hover:text-[#302824]">
              Articles
            </Link>
            <span aria-hidden="true">/</span>
            <Link to={`/category/${article.categorySlug}`} className="hover:text-[#302824]">
              {article.category}
            </Link>
          </nav>

          <p className="text-[12px] font-medium tracking-[0.08em] uppercase text-[#792B3D] mb-2.5">
            {article.category}
          </p>

          <h1 className="font-serif text-[clamp(2.2rem,4.4vw,3.4rem)] font-medium leading-[1.09] tracking-[-0.02em] text-[#302824] mb-4">
            {article.title}
          </h1>

          <p className="text-[17px] sm:text-[18px] leading-[1.65] text-[#776D66] mb-6">
            {article.deck}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#EAE3DC]">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#776D66]">
              <span className="font-medium text-[#302824]">{article.author}</span>
              <span aria-hidden="true">·</span>
              <span>Published {formatDate(article.publishedDate)}</span>
              <span aria-hidden="true">·</span>
              <span>Updated {formatDate(article.updatedDate)}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readingTimeMinutes} min read</span>
            </div>

            <a
              href={pinterestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium border border-[#EAE3DC] bg-white text-[#302824] hover:border-[#B83A50] hover:text-[#792B3D] transition-colors rounded-sm whitespace-nowrap shrink-0"
            >
              <Share2 className="w-3.5 h-3.5" />
              Save to Pinterest
            </a>
          </div>
        </header>

        {/* Main reading layout with calm, promo-free desktop sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <article className="lg:col-span-8 max-w-[740px]">
            <figure className="mb-10">
              <div className="overflow-hidden rounded-[10px] bg-[#EAE3DC]/40 border border-[#EAE3DC] p-2 bg-white">
                <SafeImage
                  src={article.heroImage}
                  alt={article.heroImageAlt}
                  loading="eager"
                  fetchPriority="high"
                  fallbackTitle={article.title}
                  className="w-full aspect-[4/3] object-cover rounded-[6px]"
                />
              </div>
              <figcaption className="mt-2.5 text-[13px] italic font-serif text-[#776D66]">
                {article.heroCaption}
              </figcaption>
            </figure>

            {/* Collapsible Table of Contents */}
            <div className="mb-10 border border-[#EAE3DC] bg-white rounded-[10px]">
              <button
                type="button"
                onClick={() => setTocOpen((prev) => !prev)}
                aria-expanded={tocOpen}
                className="w-full px-5 py-3.5 flex items-center justify-between text-[13px] font-semibold text-[#302824] cursor-pointer"
              >
                <span>In this guide</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#776D66] transition-transform ${
                    tocOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {tocOpen && (
                <nav
                  aria-label="Table of contents"
                  className="px-5 pb-4 border-t border-[#EAE3DC] pt-3"
                >
                  <ol className="space-y-2 text-[14px]">
                    {article.sections.map((section, idx) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="text-[#776D66] hover:text-[#B83A50] transition-colors flex gap-2.5"
                        >
                          <span className="tabular-nums text-[#792B3D]">0{idx + 1}.</span>
                          <span>{section.heading}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
            </div>

            {/* Intro paragraphs */}
            <div className="article-prose">
              {article.introParagraphs.map((para, i) => (
                <p key={i} className={i === 0 ? 'editorial-dropcap' : ''}>
                  {para}
                </p>
              ))}
            </div>

            {/* Structured Article Sections */}
            <div className="article-prose">
              {article.sections.map((section) => {
                const linkedRecipe = section.linkedRecipeSlug
                  ? getRecipeBySlug(section.linkedRecipeSlug)
                  : undefined;

                const hasPhotoLineup = Boolean(
                  section.listicleItems?.some((item) => Boolean(item.linkedRecipeSlug))
                );

                return (
                  <section key={section.id} id={section.id} className="scroll-mt-28">
                    <h2>{section.heading}</h2>

                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}

                    {section.image && (
                      <figure className="my-8">
                        <div className="overflow-hidden rounded-[10px] bg-white border border-[#EAE3DC] p-2">
                          <SafeImage
                            src={section.image}
                            alt={section.imageAlt ?? section.heading}
                            fallbackTitle={section.heading}
                            className="w-full aspect-[4/3] object-cover rounded-[6px]"
                          />
                        </div>
                        {section.imageCaption && (
                          <figcaption className="mt-2.5 text-[13px] italic font-serif text-[#776D66]">
                            {section.imageCaption}
                          </figcaption>
                        )}
                      </figure>
                    )}

                    {section.tip && (
                      <div className="my-8 border border-[#EAE3DC] bg-white p-6 rounded-[10px]">
                        <p className="text-[11px] font-semibold tracking-[0.09em] uppercase text-[#687650] mb-1.5">
                          {section.tip.title}
                        </p>
                        <p className="!mb-0 !text-[15px] !leading-[1.7] text-[#302824]">
                          {section.tip.body}
                        </p>
                      </div>
                    )}

                    {section.listicleItems && hasPhotoLineup && (
                      <div className="my-8 space-y-4">
                        {section.listicleItems.map((item) => {
                          const itemRecipe = item.linkedRecipeSlug
                            ? getRecipeBySlug(item.linkedRecipeSlug)
                            : undefined;

                          return (
                            <div
                              key={item.number}
                              className="group bg-white border border-[#EAE3DC] rounded-[10px] p-3.5 sm:p-4 flex flex-col sm:flex-row gap-4 sm:gap-5 items-start sm:items-center transition-all duration-300 hover:border-[#D9CCC0] hover:shadow-[0_12px_28px_-22px_rgba(48,40,36,0.3)]"
                            >
                              {itemRecipe && (
                                <Link
                                  to={`/recipes/${itemRecipe.slug}`}
                                  className="shrink-0 w-full sm:w-28 overflow-hidden rounded-[6px] bg-[#EAE3DC]/40"
                                >
                                  <SafeImage
                                    src={itemRecipe.image}
                                    alt={itemRecipe.imageAlt}
                                    fallbackTitle={itemRecipe.title}
                                    className="w-full sm:w-28 aspect-[4/3] sm:aspect-[3/4] object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                                  />
                                </Link>
                              )}

                              <div className="flex-1 min-w-0">
                                <div className="flex items-baseline gap-2.5 mb-1">
                                  <span className="font-serif text-[1.1rem] leading-none text-[#B83A50] tabular-nums shrink-0">
                                    {item.number}.
                                  </span>
                                  <h3 className="!mt-0 !mb-0 !text-[1.2rem] leading-snug text-[#302824]">
                                    {itemRecipe ? (
                                      <Link
                                        to={`/recipes/${itemRecipe.slug}`}
                                        className="hover:text-[#B83A50] transition-colors"
                                      >
                                        {item.title}
                                      </Link>
                                    ) : (
                                      item.title
                                    )}
                                  </h3>
                                </div>
                                {item.meta && (
                                  <p className="!text-[12px] !mb-1.5 text-[#776D66] tabular-nums">
                                    {item.meta}
                                  </p>
                                )}
                                <p className="!text-[14.5px] !leading-[1.6] !mb-2.5 text-[#302824]/90">
                                  {item.description}
                                </p>
                                {itemRecipe && (
                                  <Link
                                    to={`/recipes/${itemRecipe.slug}`}
                                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#792B3D] hover:text-[#B83A50] transition-colors"
                                  >
                                    View full recipe
                                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                                  </Link>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {section.listicleItems && !hasPhotoLineup && (
                      <div className="my-8 divide-y divide-[#EAE3DC] border-y border-[#EAE3DC]">
                        {section.listicleItems.map((item) => (
                          <div key={item.number} className="py-5 grid grid-cols-[auto_1fr] gap-4">
                            <span className="font-serif text-[1.25rem] leading-none text-[#792B3D] tabular-nums pt-0.5">
                              {item.number}
                            </span>
                            <div>
                              <h3 className="!mt-0 !mb-1 !text-[1.15rem] leading-snug text-[#302824]">
                                {item.title}
                              </h3>
                              {item.meta && (
                                <p className="!text-[12px] !mb-1.5 text-[#776D66] tabular-nums">
                                  {item.meta}
                                </p>
                              )}
                              <p className="!text-[15px] !leading-[1.65] !mb-0 text-[#302824]/88">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {linkedRecipe && (
                      <div className="my-8 bg-white border border-[#EAE3DC] rounded-[10px] p-3.5 sm:p-4 shadow-[0_12px_28px_-22px_rgba(48,40,36,0.28)] flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                        <Link
                          to={`/recipes/${linkedRecipe.slug}`}
                          className="shrink-0 w-full sm:w-28 overflow-hidden rounded-[6px] bg-[#EAE3DC]/40"
                        >
                          <SafeImage
                            src={linkedRecipe.image}
                            alt={linkedRecipe.imageAlt}
                            fallbackTitle={linkedRecipe.title}
                            className="w-full sm:w-28 aspect-[4/3] sm:aspect-[3/4] object-cover"
                          />
                        </Link>
                        <div className="flex-1 min-w-0 px-1">
                          <p className="text-[11px] font-medium tracking-[0.09em] uppercase text-[#792B3D] mb-1 tabular-nums">
                            Complete Recipe · {linkedRecipe.totalTimeMinutes} min
                          </p>
                          <h4 className="font-serif text-[1.22rem] leading-snug text-[#302824] mb-2">
                            {linkedRecipe.title}
                          </h4>
                          <Link
                            to={`/recipes/${linkedRecipe.slug}`}
                            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#B83A50] hover:text-[#792B3D] transition-colors"
                          >
                            View full recipe
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </section>
                );
              })}
            </div>

            {/* Prominent "Read Next" Suggestion directly at the end of the article */}
            {readNextArticle && (
              <section
                aria-label="Recommended next article"
                className="mt-14 pt-10 border-t border-[#EAE3DC]"
              >
                <p className="text-[11.5px] font-medium tracking-[0.14em] uppercase text-[#792B3D] mb-4">
                  Read Next · Similar Style
                </p>
                <Link
                  to={`/articles/${readNextArticle.slug}`}
                  className="group bg-[#F8E3DA]/45 border border-[#EAE3DC] rounded-[12px] p-4 sm:p-5 flex flex-col sm:flex-row gap-5 sm:gap-6 items-start sm:items-center transition-all duration-300 hover:bg-[#F8E3DA]/70 hover:border-[#D9CCC0]"
                >
                  <div className="shrink-0 w-full sm:w-44 overflow-hidden rounded-[8px] bg-[#EAE3DC]/40">
                    <SafeImage
                      src={readNextArticle.heroImage}
                      alt={readNextArticle.heroImageAlt}
                      fallbackTitle={readNextArticle.title}
                      className="w-full sm:w-44 aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] text-[#776D66] mb-1.5">
                      <span className="font-medium text-[#792B3D]">
                        {readNextArticle.category}
                      </span>{' '}
                      · {readNextArticle.readingTimeMinutes} min read
                    </p>
                    <h3 className="font-serif text-[1.45rem] leading-[1.2] text-[#302824] group-hover:text-[#B83A50] transition-colors mb-2">
                      {readNextArticle.title}
                    </h3>
                    <p className="text-[14px] leading-[1.6] text-[#776D66] line-clamp-2 mb-3">
                      {readNextArticle.deck}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#B83A50] group-hover:text-[#792B3D]">
                      Continue to next article
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </section>
            )}
          </article>

          {/* Calm Editorial Sidebar (no duplicate ebook ad!) */}
          <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            <div className="bg-white border border-[#EAE3DC] rounded-[12px] p-6">
              <h3 className="font-serif text-[1.28rem] text-[#302824] mb-5">
                Popular recipes
              </h3>
              <div className="space-y-4">
                {popularRecipes.map((rec) => (
                  <Link
                    key={rec.slug}
                    to={`/recipes/${rec.slug}`}
                    className="group flex gap-3.5 items-center"
                  >
                    <SafeImage
                      src={rec.image}
                      alt={rec.imageAlt}
                      fallbackTitle={rec.title}
                      className="w-16 h-18 object-cover rounded-[6px] shrink-0 bg-[#EAE3DC]/40 border border-[#EAE3DC]/60"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#776D66] tabular-nums mb-0.5">
                        {rec.totalTimeMinutes} min
                      </p>
                      <h4 className="font-serif text-[0.98rem] leading-snug text-[#302824] group-hover:text-[#B83A50] transition-colors line-clamp-2">
                        {rec.title}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#EAE3DC] rounded-[12px] p-6">
              <h3 className="font-serif text-[1.28rem] text-[#302824] mb-4">
                Browse by category
              </h3>
              <div className="space-y-2.5">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    className="flex items-center gap-3 py-1.5 group"
                  >
                    <SafeImage
                      src={cat.image}
                      alt={cat.imageAlt}
                      className="w-9 h-9 rounded-full object-cover border border-[#EAE3DC] shrink-0"
                    />
                    <span className="text-[14px] text-[#302824] group-hover:text-[#B83A50] transition-colors">
                      {cat.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Additional related articles */}
        {moreRelatedArticles.length > 0 && (
          <section className="mt-20 pt-14 border-t border-[#EAE3DC]">
            <h2 className="font-serif text-[1.85rem] text-[#302824] mb-8">
              More stories you might enjoy
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {moreRelatedArticles.map((rel) => (
                <ArticleCard key={rel.slug} article={rel} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Single calm ebook card at the bottom of the article */}
      <NewsletterSection id="article-end-newsletter" source={`article-end-${article.slug}`} />
    </main>
  );
}

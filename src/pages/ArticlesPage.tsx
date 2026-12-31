import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ARTICLES, getFeaturedArticle } from '../data/articles';
import { ArticleCard } from '../components/ArticleCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { SafeImage } from '../components/SafeImage';
import { formatDate } from '../utils/formatQuantity';
import { useSeo } from '../utils/seo';

export function ArticlesPage() {
  useSeo({
    title: 'Articles & Kitchen Guides — Mimette',
    description:
      'Long-form editorial cooking guides, high-protein dinner ideas, pantry sauce techniques, and thoughtful kitchen essays from Mimette.',
  });

  const featured = getFeaturedArticle();
  const rest = ARTICLES.filter((a) => a.slug !== featured.slug);

  return (
    <main>
      <section className="border-b border-[#EAE3DC] bg-[#FFFCF8] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-[12px] text-[#776D66] mb-4">
            <Link to="/" className="hover:text-[#302824]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[#302824]">Articles</span>
          </nav>
          <h1 className="font-serif text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.08] tracking-[-0.02em] text-[#302824] mb-4">
            Editorial Guides &amp; Stories
          </h1>
          <p className="text-[16px] leading-[1.7] text-[#776D66] max-w-[58ch]">
            Practical cooking essays, pantry roundups, and everyday techniques written for curious home cooks.
          </p>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 border-b border-[#EAE3DC]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <Link
              to={`/articles/${featured.slug}`}
              className="group block overflow-hidden rounded-sm bg-[#EAE3DC]/40"
            >
              <SafeImage
                src={featured.heroImage}
                alt={featured.heroImageAlt}
                loading="eager"
                fallbackTitle={featured.title}
                className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </Link>
          </div>
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-x-2 text-[12px] text-[#776D66] mb-2.5">
              <span className="font-medium text-[#792B3D]">{featured.category}</span>
              <span aria-hidden="true">·</span>
              <span>{formatDate(featured.publishedDate)}</span>
              <span aria-hidden="true">·</span>
              <span>{featured.readingTimeMinutes} min read</span>
            </div>
            <h2 className="font-serif text-[clamp(1.8rem,2.8vw,2.4rem)] leading-[1.14] text-[#302824] mb-4">
              <Link to={`/articles/${featured.slug}`} className="hover:text-[#792B3D] transition-colors">
                {featured.title}
              </Link>
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#776D66] mb-6">{featured.deck}</p>
            <Link
              to={`/articles/${featured.slug}`}
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#B83A50] hover:text-[#792B3D] underline underline-offset-4 decoration-[#B83A50]/45"
            >
              Read the guide
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
          {rest.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <NewsletterSection source="articles-index" />
    </main>
  );
}

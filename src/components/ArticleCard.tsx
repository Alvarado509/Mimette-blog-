import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Article } from '../types/content';
import { formatDate } from '../utils/formatQuantity';
import { SafeImage } from './SafeImage';

interface ArticleCardProps {
  article: Article;
  aspectClass?: string;
}

export function ArticleCard({ article, aspectClass = 'aspect-[4/3]' }: ArticleCardProps) {
  return (
    <article className="group h-full flex flex-col bg-white border border-[#EAE3DC] rounded-[10px] p-2.5 sm:p-3 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#D9CCC0] hover:shadow-[0_14px_30px_-20px_rgba(48,40,36,0.28)]">
      <Link
        to={`/articles/${article.slug}`}
        className="block overflow-hidden rounded-[6px] bg-[#EAE3DC]/40"
      >
        <SafeImage
          src={article.heroImage}
          alt={article.heroImageAlt}
          fallbackTitle={article.title}
          className={`w-full ${aspectClass} object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]`}
        />
      </Link>

      <div className="flex-1 flex flex-col pt-4 pb-1 px-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#776D66] mb-2">
          <Link
            to={`/category/${article.categorySlug}`}
            className="font-medium tracking-[0.08em] uppercase text-[#792B3D] hover:text-[#B83A50] transition-colors"
          >
            {article.category}
          </Link>
          <span aria-hidden="true">·</span>
          <span>{article.readingTimeMinutes} min read</span>
        </div>

        <h3 className="font-serif text-[1.28rem] sm:text-[1.36rem] leading-[1.24] tracking-[-0.015em] text-[#302824] group-hover:text-[#B83A50] transition-colors mb-2">
          <Link to={`/articles/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="text-[14px] leading-[1.62] text-[#776D66] line-clamp-3">
          {article.deck}
        </p>

        <div className="mt-auto pt-4">
          <div className="pt-3 border-t border-[#EAE3DC]/80 flex items-center justify-between gap-2 text-[12px] text-[#776D66]">
            <span>{formatDate(article.publishedDate)}</span>
            <Link
              to={`/articles/${article.slug}`}
              className="inline-flex items-center gap-1 font-medium text-[#302824] group-hover:text-[#B83A50] transition-colors"
            >
              Read article
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

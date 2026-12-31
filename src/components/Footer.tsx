import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BrandWordmark } from './BrandWordmark';
import { CATEGORIES, IMAGES } from '../data/categories';
import { buildPinterestShareUrl } from '../utils/formatQuantity';

export function Footer() {
  const shareUrl =
    typeof window !== 'undefined' ? `${window.location.origin}/` : '/';
  const shareMedia =
    typeof window !== 'undefined'
      ? `${window.location.origin}${IMAGES.chickenSkillet}`
      : IMAGES.chickenSkillet;

  const pinterestUrl = buildPinterestShareUrl({
    url: shareUrl,
    mediaUrl: shareMedia,
    description: 'Mimette — Good food, real life, and approachable everyday recipes.',
  });

  return (
    <footer className="no-print border-t border-[#EAE3DC] bg-[#FFFCF8] pt-16 pb-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#EAE3DC]">
          <div className="md:col-span-4">
            <Link to="/" className="inline-block mb-4">
              <BrandWordmark className="text-[1.9rem]" />
            </Link>
            <p className="text-[14px] leading-[1.7] text-[#776D66] max-w-[36ch] mb-6">
              An independent digital food publication dedicated to good food, real life, and approachable everyday cooking.
            </p>
            <div className="flex flex-wrap items-center gap-5 text-[13px] font-medium text-[#302824]">
              <a
                href={pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#B83A50] transition-colors underline underline-offset-4 decoration-[#EAE3DC] hover:decoration-[#B83A50]"
              >
                Pin on Pinterest
              </a>
              <Link
                to="/search"
                className="hover:text-[#B83A50] transition-colors underline underline-offset-4 decoration-[#EAE3DC] hover:decoration-[#B83A50]"
              >
                Search Recipes
              </Link>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-sans text-[13px] font-semibold text-[#302824] mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#776D66]">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="hover:text-[#B83A50] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-sans text-[13px] font-semibold text-[#302824] mb-4">
              Publication
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#776D66]">
              <li>
                <Link to="/recipes" className="hover:text-[#B83A50] transition-colors">
                  All Recipes
                </Link>
              </li>
              <li>
                <Link to="/articles" className="hover:text-[#B83A50] transition-colors">
                  Articles
                </Link>
              </li>
              <li>
                <Link to="/meal-plans" className="hover:text-[#B83A50] transition-colors">
                  Meal Plans
                </Link>
              </li>
              <li>
                <Link to="/saved" className="hover:text-[#B83A50] transition-colors">
                  Saved Recipes
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#B83A50] transition-colors">
                  About Mimette
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="bg-white border border-[#EAE3DC] rounded-[12px] p-6">
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#792B3D] mb-1.5">
                Offline Booklet
              </p>
              <h3 className="font-serif text-[1.3rem] text-[#302824] mb-2">
                Everyday Plates Guide
              </h3>
              <p className="text-[13.5px] leading-relaxed text-[#776D66] mb-4">
                Read or print our calm starter collection of weeknight recipes and pantry flavor anchors—no signup required.
              </p>
              <Link
                to="/guide"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#B83A50] hover:text-[#792B3D] transition-colors"
              >
                Open printable guide
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#776D66]">
          <p>© {new Date().getFullYear()} Mimette. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy" className="hover:text-[#302824] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#302824] transition-colors">
              Terms of Use
            </Link>
            <Link to="/contact" className="hover:text-[#302824] transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

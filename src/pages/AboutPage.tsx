import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/categories';
import { SafeImage } from '../components/SafeImage';
import { NewsletterSection } from '../components/NewsletterSection';
import { useSeo } from '../utils/seo';

export function AboutPage() {
  useSeo({
    title: 'About Mimette — Our Cooking Philosophy',
    description:
      'Learn about Mimette, an independent food publication focused on making everyday cooking simpler, more enjoyable, and more delicious.',
    image: IMAGES.dinnerTable,
  });

  return (
    <main>
      <section className="border-b border-[#EAE3DC] bg-[#FFFCF8] py-12 sm:py-16">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-[12px] text-[#776D66] mb-5">
            <Link to="/" className="hover:text-[#302824]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[#302824]">About</span>
          </nav>
          <p className="text-[12px] tracking-[0.14em] uppercase text-[#792B3D] mb-3">
            About Mimette
          </p>
          <h1 className="font-serif text-[clamp(2.3rem,4.5vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-[#302824] max-w-[18ch] mb-5">
            Making everyday cooking simpler, more enjoyable, and more delicious.
          </h1>
          <p className="text-[17px] leading-[1.7] text-[#776D66] max-w-[60ch]">
            Mimette is an independent digital food publication written for real kitchens, ordinary grocery stores, and the dinners that fill up an actual week.
          </p>
        </div>
      </section>

      <section className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-16">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-sm bg-[#EAE3DC]/40">
              <SafeImage
                src={IMAGES.dinnerTable}
                alt="Warm wooden table near a sunlit window with homemade white bean skillet, fresh fennel salad, and crusty bread"
                loading="eager"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-5 article-prose">
            <p className="editorial-dropcap">
              Most nights do not need a towering layer cake or twelve tiny prep bowls. They need something warm, well-seasoned, and realistic to finish before everyone gets too hungry. That quiet belief guides every recipe, essay, and weekly meal collection we publish.
            </p>
            <p>
              We focus on clear structure: ingredients you can recognize without hunting down specialty shops, honest prep and cooking times, straightforward substitutions, and practical notes for storing leftovers so good food stretches gracefully into tomorrow.
            </p>
          </div>
        </div>

        <div className="border-t border-[#EAE3DC] pt-14 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <p className="font-serif text-[1.4rem] text-[#B83A50] mb-2">01.</p>
            <h2 className="font-serif text-[1.35rem] text-[#302824] mb-2.5">
              Approachable by design
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#776D66]">
              Every recipe is written to read smoothly on your phone while standing at the stove, or printed cleanly onto a single page for your kitchen binder.
            </p>
          </div>
          <div>
            <p className="font-serif text-[1.4rem] text-[#B83A50] mb-2">02.</p>
            <h2 className="font-serif text-[1.35rem] text-[#302824] mb-2.5">
              Flavor before fuss
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#776D66]">
              Browned butter, roasted citrus, white miso, and fresh herbs carry far more impact than complicated techniques. We lean on calm fundamentals that pay off every single time.
            </p>
          </div>
          <div>
            <p className="font-serif text-[1.4rem] text-[#B83A50] mb-2">03.</p>
            <h2 className="font-serif text-[1.35rem] text-[#302824] mb-2.5">
              Honest transparency
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#776D66]">
              We do not publish inflated ratings, fabricated reviews, or exaggerated claims. When nutrition figures appear, they are clearly labeled as estimates based on standard ingredient weights.
            </p>
          </div>
        </div>

        <div className="mt-16 pt-12 border-t border-[#EAE3DC] flex flex-wrap items-center gap-6">
          <Link
            to="/recipes"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#B83A50] text-white text-[14px] font-medium rounded-sm hover:bg-[#792B3D] transition-colors"
          >
            Explore the recipe index
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/meal-plans"
            className="text-[14px] font-medium text-[#302824] underline underline-offset-4 decoration-[#EAE3DC] hover:decoration-[#B83A50]"
          >
            View weekly meal plans
          </Link>
        </div>
      </section>

      <NewsletterSection source="about-page" />
    </main>
  );
}

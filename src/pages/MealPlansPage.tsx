import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, Printer } from 'lucide-react';
import { MEAL_PLANS } from '../data/mealPlans';
import { getRecipeBySlug } from '../data/recipes';
import { SafeImage } from '../components/SafeImage';
import { NewsletterSection } from '../components/NewsletterSection';
import { useSeo } from '../utils/seo';

export function MealPlansPage() {
  useSeo({
    title: 'Weekly Meal Plans — Mimette',
    description:
      'Calm, practical weekly meal plans from Mimette including high-protein dinners, quick 30-minute weeknight menus, and budget-friendly pantry plans.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const requestedSlug = searchParams.get('plan');
  const initialSlug = MEAL_PLANS.some((p) => p.slug === requestedSlug)
    ? requestedSlug!
    : MEAL_PLANS[0].slug;

  const [activeSlug, setActiveSlug] = useState(initialSlug);
  const [checkedPantry, setCheckedPantry] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (requestedSlug && MEAL_PLANS.some((p) => p.slug === requestedSlug)) {
      setActiveSlug(requestedSlug);
    }
  }, [requestedSlug]);

  const handleSelectPlan = (slug: string) => {
    setActiveSlug(slug);
    setSearchParams({ plan: slug });
  };

  const plan = MEAL_PLANS.find((p) => p.slug === activeSlug) ?? MEAL_PLANS[0];

  const togglePantry = (key: string) => {
    setCheckedPantry((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <main>
      <section className="no-print border-b border-[#EAE3DC] bg-[#FFFCF8] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-[12px] text-[#776D66] mb-4">
            <Link to="/" className="hover:text-[#302824]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[#302824]">Meal Plans</span>
          </nav>
          <h1 className="font-serif text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.08] tracking-[-0.02em] text-[#302824] mb-4">
            Weekly Meal Plans
          </h1>
          <p className="text-[16px] leading-[1.7] text-[#776D66] max-w-[58ch]">
            Simple editorial meal collections that pair overlapping grocery lists with dependable recipes so weeknights stay effortless.
          </p>

          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Select a meal plan">
            {MEAL_PLANS.map((item) => (
              <button
                key={item.slug}
                type="button"
                role="tab"
                aria-selected={item.slug === activeSlug}
                onClick={() => handleSelectPlan(item.slug)}
                className={`px-4 py-2.5 text-[13px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  item.slug === activeSlug
                    ? 'bg-[#302824] text-white'
                    : 'bg-[#F8E3DA]/55 text-[#302824] hover:bg-[#F8E3DA]'
                }`}
              >
                {item.focusLabel}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-14 border-b border-[#EAE3DC]">
          <div className="lg:col-span-6">
            <p className="text-[12px] font-medium text-[#792B3D] mb-2">
              {plan.focusLabel} · {plan.servingsLabel}
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.12] text-[#302824] mb-4">
              {plan.title}
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#776D66] mb-5">{plan.description}</p>
            <p className="text-[14px] leading-[1.65] text-[#302824] border-t border-[#EAE3DC] pt-4 mb-6">
              <strong className="font-medium">Prep rhythm:</strong> {plan.prepStrategy}
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border border-[#EAE3DC] bg-white text-[#302824] hover:border-[#302824] transition-colors rounded-sm cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print this meal plan
            </button>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-sm bg-[#EAE3DC]/40">
              <SafeImage
                src={plan.heroImage}
                alt={plan.heroImageAlt}
                loading="eager"
                fallbackTitle={plan.title}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-14">
          <div className="lg:col-span-8">
            <h3 className="font-serif text-[1.6rem] text-[#302824] mb-6">
              Weeknight schedule
            </h3>
            <div className="divide-y divide-[#EAE3DC] border-y border-[#EAE3DC]">
              {plan.days.map((entry) => {
                const linked = entry.recipeSlug ? getRecipeBySlug(entry.recipeSlug) : undefined;
                return (
                  <div
                    key={entry.day}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
                  >
                    <div className="sm:col-span-3">
                      <p className="font-serif text-[1.15rem] text-[#792B3D]">{entry.day}</p>
                      <p className="text-[12px] text-[#776D66] tabular-nums">
                        {entry.timeLabel}
                        {entry.proteinLabel ? ` · ${entry.proteinLabel}` : ''}
                      </p>
                    </div>
                    <div className="sm:col-span-6">
                      <p className="text-[12px] text-[#687650] font-medium mb-0.5">
                        {entry.categoryLabel}
                      </p>
                      <h4 className="font-serif text-[1.25rem] leading-snug text-[#302824] mb-1">
                        {linked ? (
                          <Link
                            to={`/recipes/${linked.slug}`}
                            className="hover:text-[#B83A50] transition-colors"
                          >
                            {entry.mealTitle}
                          </Link>
                        ) : (
                          entry.mealTitle
                        )}
                      </h4>
                      <p className="text-[14px] leading-relaxed text-[#776D66]">{entry.note}</p>
                    </div>
                    <div className="sm:col-span-3 sm:text-right">
                      {linked && (
                        <Link
                          to={`/recipes/${linked.slug}`}
                          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#B83A50] hover:text-[#792B3D]"
                        >
                          Open recipe
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-[#EAE3DC] bg-white p-6 rounded-sm">
              <h3 className="font-serif text-[1.35rem] text-[#302824] mb-1.5">
                Key grocery notes
              </h3>
              <p className="text-[13px] text-[#776D66] mb-5">
                Check items off as you build your list.
              </p>
              <ul className="space-y-3">
                {plan.pantryEssentials.map((item) => {
                  const key = `${plan.slug}-${item}`;
                  const checked = Boolean(checkedPantry[key]);
                  return (
                    <li key={key}>
                      <label className="flex items-start gap-3 cursor-pointer text-[14px] leading-snug">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => togglePantry(key)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 w-4 h-4 rounded-[2px] border flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? 'bg-[#687650] border-[#687650] text-white'
                              : 'border-[#C9BEB4] bg-white'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" strokeWidth={2.5} />}
                        </span>
                        <span className={checked ? 'line-through text-[#776D66]' : 'text-[#302824]'}>
                          {item}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <div className="no-print">
        <NewsletterSection source="meal-plans" />
      </div>
    </main>
  );
}

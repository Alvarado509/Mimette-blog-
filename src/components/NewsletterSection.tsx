import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Lock, Mail } from 'lucide-react';
import { CookbookMockup } from './CookbookMockup';

interface NewsletterSectionProps {
  variant?: 'full' | 'inline' | 'sidebar' | 'footer';
  source: string;
  id?: string;
}

const NEWSLETTER_ENDPOINT = import.meta.env.VITE_NEWSLETTER_ENDPOINT as string | undefined;

const EBOOK_HIGHLIGHTS = [
  '15 quick skillet & one-pan dinners for busy weeknights',
  'Simple five-minute pantry sauces and smart swaps',
  'Cleanly formatted PDF ready to save or print',
];

export function NewsletterSection({ variant = 'full', source, id }: NewsletterSectionProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'not-configured' | 'submitted' | 'error'
  >('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    if (!NEWSLETTER_ENDPOINT) {
      setStatus('not-configured');
      setFeedback(
        'Email collection is not connected to a mailing provider yet. Set VITE_NEWSLETTER_ENDPOINT to enable live signups.'
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch(NEWSLETTER_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed, source }),
      });
      if (!response.ok) {
        throw new Error('Request failed');
      }
      setStatus('submitted');
      setEmail('');
      setFeedback('Thank you for joining. Check your inbox for the download link.');
    } catch {
      setStatus('error');
      setFeedback('Could not reach the mailing service right now. Please try again shortly.');
    }
  };

  const renderFeedback = (align: 'left' | 'center' = 'left') => {
    if (!feedback) return null;
    const isSuccess = status === 'submitted';
    return (
      <div
        role="status"
        className={`mt-3 rounded-[6px] border px-3.5 py-2.5 text-[12.5px] leading-relaxed ${
          isSuccess
            ? 'border-[#687650]/35 bg-[#687650]/8 text-[#465134]'
            : 'border-[#B83A50]/25 bg-[#F8E3DA]/55 text-[#792B3D]'
        } ${align === 'center' ? 'text-center' : 'text-left'}`}
      >
        {feedback}
      </div>
    );
  };

  if (variant === 'footer') {
    return (
      <div>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col sm:flex-row gap-2 bg-white border border-[#EAE3DC] rounded-[8px] p-1.5 shadow-[0_6px_20px_-16px_rgba(48,40,36,0.28)] focus-within:border-[#B83A50] transition-colors"
        >
          <label htmlFor={`newsletter-${source}`} className="sr-only">
            Email address
          </label>
          <div className="relative flex-1 min-w-0 flex items-center">
            <Mail className="w-4 h-4 text-[#776D66] ml-2.5 shrink-0" strokeWidth={1.7} />
            <input
              id={`newsletter-${source}`}
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder="you@example.com"
              className="w-full min-w-0 bg-transparent px-2.5 py-2 text-[14px] text-[#302824] placeholder:text-[#776D66]/80 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="px-4 py-2 text-[13px] font-medium bg-[#B83A50] text-white hover:bg-[#792B3D] transition-colors rounded-[5px] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70"
          >
            {status === 'submitting' ? 'Sending...' : 'Subscribe'}
          </button>
        </form>
        {renderFeedback('left')}
      </div>
    );
  }

  if (variant === 'sidebar') {
    return (
      <div className="bg-white border border-[#EAE3DC] rounded-[12px] p-6 shadow-[0_14px_32px_-24px_rgba(48,40,36,0.3)]">
        <div className="bg-[#F8E3DA]/55 rounded-[8px] pt-5 pb-3 px-4 mb-5 border border-[#EAE3DC]/80">
          <CookbookMockup size="compact" />
        </div>

        <div className="text-center">
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#792B3D] mb-1.5">
            Free Cookbook
          </p>
          <h3 className="font-serif text-[1.35rem] leading-[1.22] text-[#302824] mb-2">
            Everyday Plates
          </h3>
          <p className="text-[13.5px] leading-[1.6] text-[#776D66] mb-5">
            24 calm weeknight dinners and pantry sauces, sent straight to your inbox.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-2.5" noValidate>
          <label htmlFor={`newsletter-${source}`} className="sr-only">
            Email address
          </label>
          <div className="relative flex items-center bg-[#FFFCF8] border border-[#EAE3DC] rounded-[6px] focus-within:border-[#B83A50] transition-colors">
            <Mail className="w-4 h-4 text-[#776D66] ml-3 shrink-0" strokeWidth={1.7} />
            <input
              id={`newsletter-${source}`}
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder="you@example.com"
              className="w-full bg-transparent px-2.5 py-2.5 text-[14px] text-[#302824] placeholder:text-[#776D66]/80 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full px-4 py-2.5 text-[13.5px] font-medium bg-[#B83A50] text-white hover:bg-[#792B3D] transition-colors rounded-[6px] cursor-pointer disabled:opacity-70"
          >
            {status === 'submitting' ? 'Sending...' : 'Send the Free Guide'}
          </button>
        </form>

        {renderFeedback('center')}

        <p className="mt-3.5 flex items-center justify-center gap-1.5 text-[11.5px] text-[#776D66]">
          <Lock className="w-3 h-3 shrink-0" strokeWidth={1.8} />
          No spam · Unsubscribe anytime
        </p>
      </div>
    );
  }

  if (variant === 'inline') {
    return (
      <div className="my-12 bg-white border border-[#EAE3DC] rounded-[12px] p-6 sm:p-8 shadow-[0_14px_34px_-24px_rgba(48,40,36,0.28)]">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-7 items-center">
          <div className="sm:col-span-4 bg-[#F8E3DA]/50 rounded-[8px] pt-5 pb-3 px-4 border border-[#EAE3DC]/80">
            <CookbookMockup size="compact" />
          </div>

          <div className="sm:col-span-8">
            <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#792B3D] mb-1.5">
              Free Digital Cookbook
            </p>
            <h3 className="font-serif text-[1.55rem] leading-[1.18] text-[#302824] mb-2">
              Bring home 24 calm weeknight dinners
            </h3>
            <p className="!text-[14.5px] !leading-[1.65] text-[#776D66] !mb-4">
              Our printable starter guide gathers favorite skillet meals, five-minute sauces, and easy ingredient swaps in one clean PDF.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col sm:flex-row gap-2 bg-[#FFFCF8] border border-[#EAE3DC] rounded-[8px] p-1.5 focus-within:border-[#B83A50] transition-colors"
            >
              <label htmlFor={`newsletter-${source}`} className="sr-only">
                Email address
              </label>
              <div className="relative flex-1 min-w-0 flex items-center">
                <Mail className="w-4 h-4 text-[#776D66] ml-2.5 shrink-0" strokeWidth={1.7} />
                <input
                  id={`newsletter-${source}`}
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter your email address"
                  className="w-full min-w-0 bg-transparent px-2.5 py-2 text-[14px] text-[#302824] placeholder:text-[#776D66]/80 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="px-5 py-2.5 text-[13px] font-medium bg-[#B83A50] text-white hover:bg-[#792B3D] transition-colors rounded-[5px] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70"
              >
                {status === 'submitting' ? 'Sending...' : 'Get the Ebook'}
              </button>
            </form>

            {renderFeedback('left')}

            <p className="mt-3 flex items-center gap-1.5 !text-[12px] !mb-0 text-[#776D66]">
              <Lock className="w-3 h-3 shrink-0" strokeWidth={1.8} />
              One thoughtful email each week. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      id={id}
      className="bg-[#F8E3DA]/65 border-y border-[#EAE3DC] py-16 sm:py-22 px-4 sm:px-6 lg:px-8"
      aria-labelledby="newsletter-heading"
    >
      <div className="max-w-[1040px] mx-auto bg-[#FFFCF8] border border-[#EAE3DC] rounded-[14px] p-6 sm:p-10 lg:p-14 shadow-[0_20px_50px_-30px_rgba(48,40,36,0.32)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Cookbook preview column */}
          <div className="md:col-span-5">
            <div className="bg-[#F8E3DA]/50 border border-[#EAE3DC]/80 rounded-[10px] pt-8 pb-5 px-6">
              <CookbookMockup />
            </div>
          </div>

          {/* Copy + email form column */}
          <div className="md:col-span-7">
            <p className="text-[11.5px] font-medium tracking-[0.16em] uppercase text-[#792B3D] mb-2.5">
              Free Digital Cookbook
            </p>

            <h2
              id="newsletter-heading"
              className="font-serif text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.1] tracking-[-0.02em] text-[#302824] mb-3.5"
            >
              Everyday Plates: <span className="italic text-[#792B3D]">24 recipes</span> worth cooking on repeat
            </h2>

            <p className="text-[15px] sm:text-[16px] leading-[1.68] text-[#776D66] mb-6 max-w-[52ch]">
              Join the Mimette reading list and receive our thoughtfully designed kitchen guide alongside a calm weekly note.
            </p>

            <ul className="space-y-2.5 mb-7 text-[14px] text-[#302824]">
              {EBOOK_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 leading-snug">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 w-4 h-4 rounded-full bg-[#687650]/12 text-[#687650] flex items-center justify-center shrink-0"
                  >
                    <Check className="w-3 h-3" strokeWidth={2.5} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="max-w-[500px] flex flex-col sm:flex-row gap-2 bg-white border border-[#DFD5CA] rounded-[8px] p-1.5 shadow-[0_6px_20px_-14px_rgba(48,40,36,0.22)] focus-within:border-[#B83A50] transition-colors"
            >
              <label htmlFor={`newsletter-${source}`} className="sr-only">
                Email address
              </label>
              <div className="relative flex-1 min-w-0 flex items-center">
                <Mail className="w-4 h-4 text-[#776D66] ml-3 shrink-0" strokeWidth={1.7} />
                <input
                  id={`newsletter-${source}`}
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter your email address"
                  className="w-full min-w-0 bg-transparent px-3 py-2.5 text-[15px] text-[#302824] placeholder:text-[#776D66]/80 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="px-6 py-2.5 text-[14px] font-medium bg-[#B83A50] text-white hover:bg-[#792B3D] transition-colors rounded-[6px] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70"
              >
                {status === 'submitting' ? 'Sending...' : 'Send the Free Guide'}
              </button>
            </form>

            <div className="max-w-[500px]">{renderFeedback('left')}</div>

            <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-[#776D66]">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} />
                We respect your inbox. Unsubscribe anytime.
              </span>
              <a
                href="/guide"
                className="font-medium text-[#792B3D] underline underline-offset-4 decoration-[#EAE3DC] hover:decoration-[#B83A50]"
              >
                Or open printable guide now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSeo } from '../utils/seo';

interface LegalPageProps {
  mode: 'privacy' | 'terms' | 'contact';
}

export function LegalPage({ mode }: LegalPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');

  const meta = {
    privacy: {
      title: 'Privacy Policy — Mimette',
      heading: 'Privacy Policy',
      description: 'How Mimette handles browser storage, optional newsletter emails, and reader privacy.',
    },
    terms: {
      title: 'Terms of Use — Mimette',
      heading: 'Terms of Use',
      description: 'Simple, plain-language terms for reading, cooking, printing, and sharing Mimette recipes.',
    },
    contact: {
      title: 'Contact — Mimette',
      heading: 'Contact Mimette',
      description: 'Get in touch with the Mimette editorial kitchen regarding recipes, corrections, or publishing inquiries.',
    },
  }[mode];

  useSeo({ title: meta.title, description: meta.description });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setNotice('Please fill in your name, email, and message before sending.');
      return;
    }
    setNotice(
      'Message delivery is not connected to an email service on this deployment yet. Configure a form handler endpoint to accept live submissions.'
    );
  };

  return (
    <main className="max-w-[740px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <nav aria-label="Breadcrumb" className="text-[12px] text-[#776D66] mb-5">
        <Link to="/" className="hover:text-[#302824]">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-[#302824]">{meta.heading}</span>
      </nav>

      <h1 className="font-serif text-[clamp(2.1rem,4vw,3rem)] leading-[1.1] tracking-[-0.02em] text-[#302824] mb-8">
        {meta.heading}
      </h1>

      {mode === 'privacy' && (
        <div className="article-prose">
          <p>
            Mimette respects your privacy and keeps data collection minimal. We do not require accounts, passwords, or personal profiles to browse recipes, articles, or meal plans.
          </p>
          <h2>Saved Recipes &amp; Local Storage</h2>
          <p>
            When you bookmark a recipe on Mimette, your selection is stored solely inside your own browser using local storage. This list never leaves your device and can be cleared anytime from the Saved Recipes page or your browser settings.
          </p>
          <h2>Optional Newsletter Subscriptions</h2>
          <p>
            When newsletter integration is enabled via a connected email provider, your email address is used strictly to deliver our digital cookbook and weekly recipe notes. You may unsubscribe at any time via the link included in every email.
          </p>
          <h2>Third-Party Links</h2>
          <p>
            Articles and recipe cards include optional sharing links such as Pinterest. Leaving Mimette for an external platform places your visit under that platform’s own privacy policy.
          </p>
        </div>
      )}

      {mode === 'terms' && (
        <div className="article-prose">
          <p>
            Welcome to Mimette. By browsing, printing, or cooking from this publication, you agree to these straightforward terms of use.
          </p>
          <h2>Personal Use &amp; Printing</h2>
          <p>
            You are warmly welcome to cook, print, bookmark, and share links to any Mimette recipe or article for personal home use. Please credit Mimette with a direct link if you reference a dish online, and avoid republishing full recipes or photographs verbatim without written permission.
          </p>
          <h2>Nutrition Estimates &amp; Food Safety</h2>
          <p>
            Nutrition figures listed on select recipes are good-faith estimates derived from standard ingredient weights and are not laboratory-verified medical advice. Always verify allergen details against your own packaged ingredients and cook poultry, meat, and seafood to safe internal temperatures.
          </p>
        </div>
      )}

      {mode === 'contact' && (
        <div>
          <p className="text-[16px] leading-[1.75] text-[#776D66] mb-8">
            Have a question about an ingredient substitution, spotted a typo in a recipe card, or want to share a note about a dish you cooked? Leave a message below.
          </p>
          <form onSubmit={handleContactSubmit} className="space-y-5 border border-[#EAE3DC] bg-white p-6 sm:p-8 rounded-sm">
            <div>
              <label htmlFor="contact-name" className="block text-[13px] font-medium text-[#302824] mb-1.5">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-[#EAE3DC] px-3.5 py-2.5 text-[15px] text-[#302824] rounded-sm focus:border-[#B83A50] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-[13px] font-medium text-[#302824] mb-1.5">
                Email address
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-[#EAE3DC] px-3.5 py-2.5 text-[15px] text-[#302824] rounded-sm focus:border-[#B83A50] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-[13px] font-medium text-[#302824] mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full border border-[#EAE3DC] px-3.5 py-2.5 text-[15px] text-[#302824] rounded-sm focus:border-[#B83A50] focus:outline-none resize-y"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-[#B83A50] text-white text-[14px] font-medium rounded-sm hover:bg-[#792B3D] transition-colors cursor-pointer"
            >
              Send message
            </button>
            {notice && (
              <p role="status" className="text-[13px] leading-relaxed text-[#792B3D]">
                {notice}
              </p>
            )}
          </form>
        </div>
      )}
    </main>
  );
}

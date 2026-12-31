import { IMAGES } from '../data/categories';
import { SafeImage } from './SafeImage';

interface CookbookMockupProps {
  size?: 'default' | 'compact';
}

export function CookbookMockup({ size = 'default' }: CookbookMockupProps) {
  const isCompact = size === 'compact';

  return (
    <div
      className={`relative mx-auto select-none ${
        isCompact ? 'w-[144px]' : 'w-[228px] sm:w-[258px]'
      }`}
      aria-label="Everyday Plates free recipe ebook cover preview"
    >
      {/* Subtle stacked paper pages along the right edge */}
      <div
        className="pointer-events-none absolute inset-y-[5px] -right-[5px] w-2 bg-[#F2EAE2] border border-l-0 border-[#DFD5CA] rounded-r-[3px]"
        aria-hidden="true"
      />

      {/* Hardcover Front */}
      <div
        className={`relative overflow-hidden bg-[#FFFCF8] border border-[#E2D8CE] rounded-l-[2px] rounded-r-[4px] shadow-[0_18px_36px_-18px_rgba(48,40,36,0.38)] flex flex-col justify-between aspect-[3/4] ${
          isCompact ? 'p-3' : 'p-4 sm:p-5'
        }`}
      >
        {/* Subtle spine crease highlight */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-3.5 bg-gradient-to-r from-[#302824]/12 via-[#302824]/4 to-transparent z-10"
          aria-hidden="true"
        />

        <div className="relative text-center pt-0.5">
          <p
            className={`${
              isCompact ? 'text-[8px]' : 'text-[9.5px]'
            } tracking-[0.2em] uppercase text-[#776D66] font-medium`}
          >
            Mimette Kitchen
          </p>
          <h4
            className={`font-serif font-medium text-[#302824] leading-[1.06] tracking-[-0.02em] mt-1.5 ${
              isCompact ? 'text-[1.05rem]' : 'text-[1.68rem]'
            }`}
          >
            Everyday <span className="italic text-[#792B3D]">Plates</span>
          </h4>
          {!isCompact && (
            <p className="text-[10.5px] leading-[1.4] text-[#776D66] mt-1.5 max-w-[22ch] mx-auto">
              24 calm weeknight dinners &amp; pantry sauces
            </p>
          )}
        </div>

        {/* Real culinary photograph inset on the cover */}
        <div
          className={`relative overflow-hidden border border-[#EAE3DC] rounded-[2px] bg-[#F8E3DA]/40 ${
            isCompact ? 'my-2 h-[54%]' : 'my-3 h-[50%]'
          }`}
        >
          <SafeImage
            src={IMAGES.chickenSkillet}
            alt="Cover dish showing crispy lemon-herb chicken thighs in a cast iron skillet"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative flex items-center justify-between border-t border-[#EAE3DC] pt-2 text-[#687650] font-medium">
          <span className={isCompact ? 'text-[8px]' : 'text-[9.5px]'}>Digital Edition</span>
          <span className={`${isCompact ? 'text-[8px]' : 'text-[9.5px]'} text-[#B83A50]`}>
            Free Guide
          </span>
        </div>
      </div>

      {/* Soft grounded shadow underneath book */}
      <div
        className="pointer-events-none mx-auto mt-3 h-2.5 w-[82%] rounded-full bg-[#302824]/10 blur-[6px]"
        aria-hidden="true"
      />
    </div>
  );
}

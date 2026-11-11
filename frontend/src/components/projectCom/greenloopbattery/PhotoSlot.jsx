import React from 'react';
import { Image } from 'lucide-react';

/**
 * Neutral image slot component.
 * Renders a real <img> when `photo.src` is provided in content.js,
 * or a restrained, labelled placeholder frame when `photo.src` is empty.
 */
export default function PhotoSlot({
  photo,
  aspectClass = 'aspect-[4/3]',
  dark = false,
  eager = false
}) {
  const hasImage = Boolean(photo?.src);

  return (
    <figure className="m-0">
      <div
        className={`relative ${aspectClass} w-full overflow-hidden rounded-sm border ${
          dark
            ? 'border-[#F7F6F0]/20 bg-[#132F22]'
            : 'border-[#272C29]/15 bg-[#E8E9E3]/70'
        }`}
      >
        {hasImage ? (
          <img
            src={photo.src}
            alt={photo.alt || photo.slotLabel}
            className="w-full h-full object-cover object-center"
            loading={eager ? 'eager' : 'lazy'}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center relative">
            {/* Subtle architectural corner markers */}
            <span
              className={`absolute top-3 left-3 w-3 h-3 border-t border-l ${
                dark ? 'border-[#DCE7D9]/35' : 'border-[#183B2B]/30'
              }`}
              aria-hidden="true"
            />
            <span
              className={`absolute top-3 right-3 w-3 h-3 border-t border-r ${
                dark ? 'border-[#DCE7D9]/35' : 'border-[#183B2B]/30'
              }`}
              aria-hidden="true"
            />
            <span
              className={`absolute bottom-3 left-3 w-3 h-3 border-b border-l ${
                dark ? 'border-[#DCE7D9]/35' : 'border-[#183B2B]/30'
              }`}
              aria-hidden="true"
            />
            <span
              className={`absolute bottom-3 right-3 w-3 h-3 border-b border-r ${
                dark ? 'border-[#DCE7D9]/35' : 'border-[#183B2B]/30'
              }`}
              aria-hidden="true"
            />

            <div
              className={`w-10 h-10 rounded-sm border flex items-center justify-center mb-3 ${
                dark
                  ? 'border-[#DCE7D9]/25 text-[#DCE7D9]/75'
                  : 'border-[#272C29]/15 bg-[#F7F6F0] text-[#477A55]'
              }`}
            >
              <Image className="w-4 h-4" aria-hidden="true" />
            </div>

            <p
              className={`font-technical text-[11px] leading-relaxed max-w-xs ${
                dark ? 'text-[#DCE7D9]/85' : 'text-[#272C29]/75'
              }`}
            >
              {photo?.slotLabel || 'Photo slot'}
            </p>
            <span
              className={`mt-1.5 font-technical text-[10px] ${
                dark ? 'text-[#DCE7D9]/50' : 'text-[#272C29]/45'
              }`}
            >
              Set path in content.js
            </span>
          </div>
        )}
      </div>

      {photo?.caption && (
        <figcaption
          className={`mt-2.5 font-technical text-[11px] leading-relaxed ${
            dark ? 'text-[#DCE7D9]/70' : 'text-[#272C29]/60'
          }`}
        >
          {photo.caption}
        </figcaption>
      )}
    </figure>
  );
}


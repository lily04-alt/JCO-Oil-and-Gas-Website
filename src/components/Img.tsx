import { useState } from 'react';

/** Responsive WebP image with a 600w variant, lazy by default, and a blueprint-style fallback. */
export function Img({ src, alt, className = '', sizes = '(min-width: 1024px) 33vw, 100vw', eager = false, imgClassName = '' }: { src: string; alt: string; className?: string; sizes?: string; eager?: boolean; imgClassName?: string }) {
  const [err, setErr] = useState(false);
  const small = src.replace(/\.webp$/, '-600.webp');
  return (
    <div className={`${/\babsolute\b/.test(className) ? '' : 'relative '}overflow-hidden bg-cloud-steel ${className}`}>
      {!err ? (
        <img
          src={`./${src}`}
          srcSet={`./${small} 600w, ./${src} 1200w`}
          sizes={sizes}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setErr(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div role="img" aria-label={alt} className="flex h-full w-full items-center justify-center bg-[linear-gradient(rgba(59, 111, 208,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(59, 111, 208,.12)_1px,transparent_1px)] bg-[size:20px_20px]">
          <span className="eyebrow text-brushed-steel">Image pending</span>
        </div>
      )}
    </div>
  );
}

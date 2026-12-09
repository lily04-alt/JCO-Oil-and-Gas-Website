/**
 * Official JCO logo (from the company letterhead).
 * `dark` = the logo sits on a LIGHT background, so the navy-lettering version is used.
 * Default = dark/photo backgrounds, so the reversed white-lettering version is used.
 * The artwork is never redrawn; the load animation only wipes it in left-to-right
 * (echoing the orange arc) and pulses a soft glow over the oil droplet once.
 */
export default function Logo({ dark = false, className = 'h-[46px] sm:h-[54px]' }: { dark?: boolean; className?: string }) {
  const src = dark ? 'jco-logo-transparent' : 'jco-logo-reversed-white';
  return (
    <span className={`logo-intro relative inline-block ${className}`}>
      <picture>
        <source type="image/webp" srcSet={`./images/brand/${src}.webp`} />
        <img
          src={`./images/brand/${src}.png`}
          alt="JCO Oil and Gas Services Limited"
          width={1260}
          height={597}
          decoding="async"
          className="logo-intro__img block h-full w-auto"
        />
      </picture>
      <span aria-hidden className="logo-intro__glow" />
    </span>
  );
}

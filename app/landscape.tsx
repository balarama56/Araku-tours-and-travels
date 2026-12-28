// Keep the original WebP crops as fallbacks for browsers without AVIF.
const mobileCrops = {
  "/hero.webp": "/hero-small.webp",
  "/0.webp": "/tour-0.webp",
  "/1.webp": "/preview-1.webp",
  "/2.webp": "/preview-2.webp",
};

export function Landscape({
  src = "/hero.webp",
}: {
  src?: keyof typeof mobileCrops;
}) {
  const small = mobileCrops[src];
  const mobileAvif = small.replace(".webp", ".avif");
  const desktopAvif = src.replace(".webp", ".avif");
  return (
    <>
      <link
        rel="preload"
        as="image"
        type="image/avif"
        href={mobileAvif}
        media="(max-width:740px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        type="image/avif"
        href={desktopAvif}
        media="(width > 740px)"
        fetchPriority="high"
      />
      <picture>
        <source
          type="image/avif"
          media="(max-width:740px)"
          srcSet={mobileAvif}
        />
        <source media="(max-width:740px)" srcSet={small} />
        <source type="image/avif" srcSet={desktopAvif} />
        <img
          alt=""
          src={src}
          fetchPriority="high"
          width={src === "/hero.webp" ? 1672 : undefined}
          height={src === "/hero.webp" ? 941 : undefined}
        />
      </picture>
    </>
  );
}

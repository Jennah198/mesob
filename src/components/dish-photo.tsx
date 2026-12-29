import dishBlurs from "@/content/dish-blurs.json";

const BLURS: Record<string, string> = dishBlurs;

type Props = {
  id: string;
  alt: string;
  className?: string;
  eager?: boolean;
  priority?: boolean;
  sizes?: string;
};

/** Every dish photo is 640 by 480 (with a 360w variant) and credited on the sources page. */
export function DishPhoto({
  id,
  alt,
  className = "",
  eager = false,
  priority = false,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 48vw, 100vw",
}: Props) {
  const blur = BLURS[id];
  return (
    // Static export disables next/image optimization, so serve pre-resized WebP via srcSet.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/photos/dishes/${id}.webp`}
      srcSet={`/photos/dishes/${id}-360.webp 360w, /photos/dishes/${id}.webp 640w`}
      sizes={sizes}
      alt={alt}
      width={640}
      height={480}
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
      style={blur ? { backgroundImage: `url("${blur}")`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
      className={`photo ${className}`}
    />
  );
}

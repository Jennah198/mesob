import photos from "@/content/photos.json";

export type PhotoId = keyof typeof photos;

type Props = {
  id: PhotoId;
  className?: string;
  eager?: boolean;
  decorative?: boolean;
  sizes?: string;
};

/** Photographs are credited on the sources page, as their licences ask. */
export function Photo({
  id,
  className = "",
  eager = false,
  decorative = false,
  sizes = "(min-width: 1024px) 55vw, 100vw",
}: Props) {
  const p = photos[id];
  return (
    // Static export disables next/image optimization, so serve pre-resized WebP via srcSet.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/photos/${id}.webp`}
      srcSet={`/photos/${id}-480.webp 480w, /photos/${id}-800.webp 800w, /photos/${id}.webp ${p.width}w`}
      sizes={sizes}
      alt={decorative ? "" : p.alt}
      width={p.width}
      height={p.height}
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? "sync" : "async"}
      fetchPriority={eager ? "high" : undefined}
      style={{ backgroundImage: `url("${p.blur}")`, backgroundSize: "cover", backgroundPosition: "center" }}
      className={`photo ${className}`}
    />
  );
}

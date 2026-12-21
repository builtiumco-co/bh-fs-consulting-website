import type { StockImage } from "@/data/images";
import { cn } from "@/lib/utils";

type StockPhotoProps = {
  image: StockImage;
  className?: string;
  sizes?: string;
  eager?: boolean;
};

export function StockPhoto({
  image,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
  eager = false,
}: StockPhotoProps) {
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      className={cn("h-full w-full object-cover", className)}
    />
  );
}

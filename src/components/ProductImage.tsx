import Image from "next/image";
import type { MediaImage } from "@/lib/types";
import { Icon } from "./Icon";

interface ProductImageProps {
  image?: MediaImage;
  /** Used for the placeholder's accessible description. */
  name: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Renders a supplied image, or a neutral, clearly-labelled placeholder when
 * no image exists. Placeholders are deliberately abstract — no stock clinical
 * photography that could misrepresent a product.
 */
export function ProductImage({ image, name, ratio = "4 / 3", sizes = "(min-width: 960px) 33vw, (min-width: 640px) 50vw, 100vw", priority }: ProductImageProps) {
  if (!image) {
    return (
      <div className="placeholder-image" style={{ ["--ratio" as string]: ratio }} role="img" aria-label={`No image available for ${name}`}>
        <span className="placeholder-image__label" aria-hidden="true">
          <Icon name="image" size={22} />
          Image placeholder
        </span>
      </div>
    );
  }
  return (
    <div className="media-frame" style={{ ["--ratio" as string]: ratio }}>
      <Image src={image.src} alt={image.alt || name} fill sizes={sizes} priority={priority} />
    </div>
  );
}

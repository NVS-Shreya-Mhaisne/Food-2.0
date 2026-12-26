export const DEFAULT_FOOD_FALLBACK =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80";

/**
 * Resolves a dish or restaurant image field into a browser-ready URL.
 * Local filenames are served from `/images/<filename>` (bundled in `public/images/`).
 */
export function resolveImageSrc(image, fallback = DEFAULT_FOOD_FALLBACK) {
  if (!image) return fallback;
  if (image.startsWith("http") || image.startsWith("data:") || image.startsWith("/")) {
    return image;
  }
  return `/images/${image}`;
}

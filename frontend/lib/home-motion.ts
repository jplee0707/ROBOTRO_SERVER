export const HOME_MOTION_SCALE = 3;

export function scrollProgress(position: number, start: number, end: number) {
  return Math.min(1, Math.max(0, (position - start) / (end - start)));
}

export function storyYearOpacity(exposure: number, viewportHeight: number) {
  const start = viewportHeight * 0.08;
  const end = start + viewportHeight * 0.21 * HOME_MOTION_SCALE;
  return 0.12 + 0.88 * scrollProgress(exposure, start, end);
}

export function carouselIndex(index: number, offset: number, length: number) {
  return ((index + offset) % length + length) % length;
}

export function whyRowProgress(progress: number, index: number) {
  return scrollProgress(progress * 5, index, index + 1);
}

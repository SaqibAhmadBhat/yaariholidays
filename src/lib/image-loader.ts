"use client";

export default function staticImageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (
    src.startsWith("/images/") &&
    src.endsWith(".webp") &&
    !src.endsWith("-sm.webp") &&
    width <= 800
  ) {
    return src.slice(0, -5) + "-sm.webp";
  }
  return src;
}

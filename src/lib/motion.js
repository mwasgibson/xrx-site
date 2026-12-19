export function stillness() {
  return (
    typeof window !== "undefined" &&
    (document.documentElement.hasAttribute("data-motion-reduced") ||
      document.documentElement.hasAttribute("data-auto-motion-reduced") ||
      document.documentElement.hasAttribute("data-hover-reduced") ||
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
  );
}

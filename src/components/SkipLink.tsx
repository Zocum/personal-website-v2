/** First thing a keyboard user reaches: jumps past the navigation. Hidden until it has focus. */
export default function SkipLink({ target = "#main" }: { target?: string }) {
  return (
    <a
      href={target}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[var(--color-primary)] focus:px-5 focus:py-2 focus:text-sm focus:font-medium focus:text-gray-950"
    >
      Skip to content
    </a>
  );
}

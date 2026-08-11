/**
 * (site) shared loading skeleton.
 *
 * Next.js App Router streams this immediately on navigation while the real
 * page content is fetched/rendered. The skeleton shares the same dark
 * background as all site pages so there is no flash of a different colour.
 */
export default function SiteLoading() {
  return (
    <div
      className="min-h-screen bg-[#0a0a0a] text-white"
      aria-busy="true"
      aria-label="Loading page…"
    >
      {/* Header skeleton */}
      <div className="px-4 md:px-12 lg:px-24 pt-20 md:pt-28 pb-12 max-w-[1200px] mx-auto space-y-4 animate-pulse">
        <div className="h-3 w-24 rounded-full bg-white/10" />
        <div className="h-10 w-2/3 rounded-lg bg-white/8" />
        <div className="h-4 w-1/2 rounded-full bg-white/6" />
      </div>

      {/* Body skeleton blocks */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-12 lg:px-24 space-y-6 animate-pulse">
        <div className="h-4 rounded-full bg-white/6 w-full" />
        <div className="h-4 rounded-full bg-white/6 w-5/6" />
        <div className="h-4 rounded-full bg-white/6 w-4/6" />
      </div>
    </div>
  );
}

import Link from "next/link";
import { Compass, Home } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="editorial-container py-20 text-center space-y-5 max-w-xl">
      <p className="text-xs uppercase tracking-widest font-semibold text-logo-crimson">
        404 &bull; Page Not Found
      </p>
      <h1 className="text-4xl font-serif text-ink-slate">
        This Kashmir Trail Could Not Be Found
      </h1>
      <p className="text-sm sm:text-base text-muted-slate leading-relaxed">
        The page you requested may have moved or the URL may contain a typo. Return home or explore our 18 destination guides and curated packages.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-royal-navy px-5 py-2.5 text-sm font-semibold text-snow-white"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/packages"
          className="inline-flex items-center gap-2 rounded-full border border-hairline bg-warm-ivory px-5 py-2.5 text-sm font-medium text-ink-slate"
        >
          <Compass className="h-4 w-4 text-kashmir-blue" aria-hidden="true" />
          <span>Browse Packages</span>
        </Link>
      </div>
    </div>
  );
}

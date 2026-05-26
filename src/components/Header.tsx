import { Search } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-ink-50/80 backdrop-blur-sm">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 pt-4">
        {/* Tiny promo banner */}
        <div className="rounded-full bg-brand-50 border border-brand-100 px-4 py-2 text-[12px] text-ink-700 flex items-center justify-center gap-2">
          <span className="text-brand-500">✦</span>
          <span>
            Credit tracking is now live. Track every card credit in one place.
          </span>
          <button className="ml-2 inline-flex items-center gap-1 rounded-full bg-brand-500 text-white px-2.5 py-1 text-[11px] font-semibold hover:bg-brand-600">
            Start tracking →
          </button>
        </div>

        {/* Nav pill */}
        <nav className="mt-3 flex items-center justify-between rounded-full bg-white border border-ink-200 px-4 py-2 shadow-card">
          <a href="/" className="flex items-center gap-2 font-semibold text-ink-900">
            <span
              aria-hidden
              className="inline-flex w-6 h-6 rounded-md bg-brand-500 text-white items-center justify-center text-[11px] font-extrabold"
            >
              H
            </span>
            <span className="text-[15px]">hiltoncard</span>
          </a>

          <div className="hidden md:flex items-center gap-6 text-[14px] text-ink-700">
            <a className="hover:text-ink-900 inline-flex items-center gap-1" href="#tools">
              Tools
              <svg
                className="w-3 h-3"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </a>
            <a className="hover:text-ink-900" href="#articles">
              Articles
            </a>
            <a className="hover:text-ink-900" href="#notifs">
              Notifs
            </a>
            <a className="hover:text-ink-900" href="#recs">
              Recs
            </a>
            <a className="hover:text-ink-900" href="#pro">
              Pro
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              aria-label="Search"
              className="w-9 h-9 rounded-full hover:bg-ink-100 inline-flex items-center justify-center text-ink-700"
            >
              <Search className="w-4 h-4" />
            </button>
            <button className="rounded-full bg-brand-500 text-white px-4 py-1.5 text-sm font-semibold hover:bg-brand-600">
              login
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}

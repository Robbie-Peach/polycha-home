import Link from "next/link";

export function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#050505]/70 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="text-[0.72rem] font-medium uppercase tracking-[0.32em] text-white"
          aria-label="AI VibeCoding 作品集首页"
        >
          VibeCoding
        </Link>
        <div className="flex items-center gap-5 text-[0.68rem] uppercase tracking-[0.24em] text-white/58 sm:gap-8">
          <Link className="transition-colors duration-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-white/50" href="/#works">
            作品
          </Link>
          <Link className="transition-colors duration-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-white/50" href="/#about">
            自序
          </Link>
          <Link className="transition-colors duration-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-white/50" href="/#contact">
            投书
          </Link>
        </div>
      </nav>
    </header>
  );
}

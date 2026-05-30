import Link from "next/link";

import { Button } from "@/components/ui/button";
import { siteNavigation } from "@/constants/navigation";

type GlobalLayoutProps = {
  children: React.ReactNode;
};

export function GlobalLayout({ children }: GlobalLayoutProps) {
  return (
    <div className="relative min-h-screen">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-lg font-semibold tracking-tight text-slate-950 dark:text-slate-50">
            E-Com X
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {siteNavigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-slate-50"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <Button asChild variant="outline" size="sm">
            <Link href="http://localhost:3001/api/v1/health" target="_blank" rel="noreferrer">
              API Health
            </Link>
          </Button>
        </div>
      </header>
      <div>{children}</div>
      <footer className="border-t border-slate-200/70 bg-white/70 py-8 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
        <div className="mx-auto w-full max-w-7xl px-4 text-sm text-slate-500 sm:px-6 lg:px-8 dark:text-slate-400">
          Foundation only. Commerce workflows will be layered in later modules.
        </div>
      </footer>
    </div>
  );
}

import Link from "next/link";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

export function Nav() {
  return (
    <nav className="border-b border-border/50 py-4">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight text-primary"
          >
            projects.ihusam.tech
          </Link>
          <Link
            href="/projects"
            className="text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            All Projects
          </Link>
        </div>
        <a
          href="https://www.mohusam.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          mohusam.com &rarr;
        </a>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <span className="text-xs text-muted-foreground">
          projects.ihusam.tech
        </span>
        <div className="flex items-center gap-5">
          <a
            href="https://terms.ihusam.tech/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            Terms
          </a>
          <a
            href="https://www.mohusam.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            Mohammed Husamuddin &middot; mohusam.com
          </a>
          <AnimatedThemeToggler className="text-muted-foreground transition-colors hover:text-foreground" />
        </div>
      </div>
    </footer>
  );
}

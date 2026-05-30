import Link from "next/link";
import { navigationItems } from "@/lib/constants/navigation";
import { siteConfig } from "@/lib/config/site";
import { Container } from "@/components/shared/container";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <Container>
        <div className="flex items-center justify-between gap-6 py-4">
          <div>
            <Link href="/" className="text-sm font-bold tracking-[0.16em] uppercase text-foreground">
              {siteConfig.brandMark}
            </Link>
          </div>
          <nav className="hidden items-center gap-2 md:flex">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <p className="hidden text-right text-xs font-medium text-muted lg:block">
              Agentic AI developer with full-stack and automation experience
            </p>
            <ThemeToggle />
          </div>
        </div>
      </Container>
    </header>
  );
}
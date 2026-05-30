import { Container } from "@/components/shared/container";
import { siteConfig } from "@/lib/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-background/80 py-6">
      <Container>
        <div className="flex flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{siteConfig.footerNote}</p>
          <p>Agentic AI developer</p>
        </div>
      </Container>
    </footer>
  );
}
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { Container } from "@/components/shared/container";

export default function NotFound() {
  return (
    <PageShell>
      <Container className="py-24 sm:py-32">
        <div className="panel relative overflow-hidden rounded-4xl px-8 py-14 sm:px-12">
          <p className="eyebrow">Route not found</p>
          <h1 className="display-copy mt-5 max-w-2xl text-5xl leading-none sm:text-7xl">
            The page exists in the architecture, not in the route tree.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
            This portfolio is being built module by module. Return to the product
            surface or open the AI experience.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/"
              className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5"
            >
              Back to home
            </Link>
            <Link
              href="/ai"
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-surface-strong"
            >
              Open AI module
            </Link>
          </div>
        </div>
      </Container>
    </PageShell>
  );
}
import Link from "next/link";
import { Globe, Mail, Phone, Send, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { sectionAnchors } from "@/lib/constants/routes";

const contactSignals = [
  {
    icon: Mail,
    label: "Email",
    value: "jasimmustafa995@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+92 301-2285565",
  },
  {
    icon: Globe,
    label: "LinkedIn",
    value: "jasim-mustafa-032837388",
  },
  {
    icon: Sparkles,
    label: "Best fit",
    value: "Founders and teams building products, automation, or AI-enabled platforms",
  },
];

export function ContactSection() {
  return (
    <section id={sectionAnchors.contact} className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Contact"
        title="Contact"
        description="Get in touch for full-stack, automation, or Agentic AI work."
      />
      <div className="mt-10 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Work with Jasim on the next product system</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {contactSignals.map((signal) => {
                const Icon = signal.icon;

                return (
                  <div key={signal.label} className="flex items-start gap-4 border-b border-border py-4 last:border-0">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{signal.label}</p>
                      <p className="mt-1 text-sm text-foreground">{signal.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Start a conversation</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-foreground">
                  Name
                  <input className="rounded-lg border border-border bg-surface px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-accent" placeholder="Your name" />
                </label>
                <label className="grid gap-2 text-sm font-medium text-foreground">
                  Email
                  <input className="rounded-lg border border-border bg-surface px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-accent" placeholder="you@company.com" type="email" />
                </label>
              </div>
              <label className="grid gap-2 text-sm font-medium text-foreground">
                Project context
                <input className="rounded-lg border border-border bg-surface px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-accent" placeholder="What are you building?" />
              </label>
              <label className="grid gap-2 text-sm font-medium text-foreground">
                Message
                <textarea className="min-h-36 rounded-lg border border-border bg-surface px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-accent" placeholder="Share the product, integration, automation, or AI workflow challenge you want help with." />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm leading-6 text-muted">
                  Direct outreach works right now. Form submission wiring can be connected to the backend in the API integration phase.
                </p>
                <Button type="button" className="rounded-full">
                  Send inquiry
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-muted">
                Prefer direct email or LinkedIn? <Link href="mailto:jasimmustafa995@gmail.com" className="font-semibold text-foreground">jasimmustafa995@gmail.com</Link> · <Link href="https://www.linkedin.com/in/jasim-mustafa-032837388" className="font-semibold text-foreground">linkedin.com/in/jasim-mustafa-032837388</Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
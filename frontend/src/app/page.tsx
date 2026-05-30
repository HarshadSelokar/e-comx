import { ArrowRight, ShieldCheck, Sparkles, Store } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const foundationCards = [
  {
    title: "Frontend foundation",
    description: "Next.js 15 App Router, TypeScript, Tailwind, ShadCN UI, React Query, Zustand, and Axios.",
    icon: Sparkles,
  },
  {
    title: "Backend foundation",
    description: "NestJS with Config, Mongoose, Redis, Winston, validation, filters, and interceptors.",
    icon: ShieldCheck,
  },
  {
    title: "Commerce-ready structure",
    description: "Separated applications, Docker support, environment files, and production-oriented defaults.",
    icon: Store,
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-7xl flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <section className="space-y-6">
          <Badge className="w-fit border border-slate-200/70 bg-slate-950 text-white dark:border-slate-800 dark:bg-slate-100 dark:text-slate-950">
            E-Commerce foundation ready
          </Badge>
          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-slate-50">
              A scalable commerce platform starter with clear separation of concerns.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              The project is pre-wired for modern UI development on the frontend and a structured,
              observable API layer on the backend. Authentication, catalog, cart, orders, and payments
              can be added on top without reshaping the foundation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="gap-2">
              <Link href="http://localhost:3001/api/v1/health" target="_blank" rel="noreferrer">
                Check API health
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#foundation">View foundation</Link>
            </Button>
          </div>
        </section>

        <section id="foundation" className="grid gap-4">
          {foundationCards.map((card) => {
            const Icon = card.icon;

            return (
              <Card key={card.title} className="border-slate-200/70 bg-white/80 shadow-xl shadow-slate-200/50 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80 dark:shadow-black/20">
                <CardHeader className="space-y-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-white dark:bg-slate-100 dark:text-slate-950">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle>{card.title}</CardTitle>
                  <CardDescription>{card.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-slate-600 dark:text-slate-300">
                  Production-ready defaults are already in place for faster feature development.
                </CardContent>
              </Card>
            );
          })}
        </section>
      </div>
    </main>
  );
}

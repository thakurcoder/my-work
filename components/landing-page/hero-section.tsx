import Link from "next/link";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-background">
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-0 mx-auto h-96 max-w-4xl rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 py-24 text-center sm:py-32">
        <Badge
          variant="secondary"
          className="mb-6 gap-2 rounded-full border border-border px-4 py-1 text-xs font-medium text-muted-foreground"
        >
          <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
          Open for creators &amp; developers
        </Badge>

        <h1 className="max-w-3xl text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Share what you have{" "}
          <span className="text-primary">built</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          A platform for developers and makers to showcase their work, discover
          inspiring projects, and get constructive feedback from the community.
        </p>

        <div className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Button size="lg" className="w-full px-7 sm:w-auto">
            <Link href={"/submit"}>

              Show your project
            </Link>
          </Button>
          <Button
            size="lg"
            variant="secondary"
            className="w-full px-7 sm:w-auto"
          >
            <Link href={"/explore"}>
              Explore projects
            </Link>
          </Button>
        </div>

        <div className="mt-14 grid w-full max-w-xl grid-cols-3 gap-6 border-t border-border/60 pt-8">
          <div>
            <p className="text-2xl font-bold text-foreground sm:text-3xl">
              2.4k+
            </p>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              Projects shared
            </p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground sm:text-3xl">
              850+
            </p>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              Active builders
            </p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground sm:text-3xl">
              12k+
            </p>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              Community reviews
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
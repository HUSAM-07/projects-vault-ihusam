import Link from "next/link";
import Image from "next/image";
import { AnimatedMascot } from "@/components/animated-mascot";
import { projects } from "@/lib/projects";
import { Nav, Footer } from "@/components/nav";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GlareHover } from "@/components/ui/glare-hover";

function StatusDot({ status }: { status: "live" | "active" }) {
  return (
    <span
      className={`inline-flex h-2 w-2 ${
        status === "live" ? "bg-emerald-500" : "bg-amber-500"
      }`}
    />
  );
}

export default function Page() {
  const liveCount = projects.filter((p) => p.status === "live").length;
  const activeCount = projects.filter((p) => p.status === "active").length;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 opacity-[0.03]">
          <svg width="100%" height="100%">
            <defs>
              <pattern
                id="grid"
                width="32"
                height="32"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 32 0 L 0 0 0 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Centered hero content */}
        <div className="relative mx-auto max-w-5xl px-6 pb-16 pt-20 sm:pb-20 sm:pt-28">
          {/* Mascot above title */}
          <div className="mb-8 flex justify-center">
            <AnimatedMascot className="h-auto w-24 sm:w-32" />
          </div>

          {/* Display title */}
          <h1 className="text-center text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
            IDEAS THAT GOT
            <br />
            <span className="text-primary">OUT OF MY HEAD.</span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-8 max-w-xl text-center text-sm leading-relaxed text-muted-foreground">
            Applied AI engineer. Compulsive builder. I make things because
            waiting for someone else to build them is too slow.{" "}
            <span className="text-foreground">
              Trading tools, AI desks, university platforms, financial
              visualizers
            </span>{" "}
            — each one started as a problem I couldn't stop thinking about.
          </p>

          {/* Status badges */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <Badge variant="outline" className="gap-1.5">
              <StatusDot status="live" />
              {liveCount} live
            </Badge>
            <Badge variant="outline" className="gap-1.5">
              <StatusDot status="active" />
              {activeCount} in development
            </Badge>
          </div>
        </div>

        {/* Bottom metadata strip */}
        <div className="relative border-t border-border/50">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              Mohammed Husamuddin — Applied AI Engineer
            </span>
            <a
              href="https://www.mohusam.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              mohusam.com &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-primary" />
            <h2 className="text-xs uppercase tracking-widest text-muted-foreground">
              The Work
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            View all &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="border border-border/50"
              >
                <GlareHover
                  width="100%"
                  background="transparent"
                  color="#f97316"
                  opacity={0.14}
                  style={{ display: "flex", flexDirection: "column", height: "100%" }}
                >
                  <Card className="flex h-full w-full flex-col border-0 shadow-none">
                    {/* Banner image */}
                    <div className="relative aspect-square w-full overflow-hidden border-b border-border/50">
                      <Image
                        src={project.banner}
                        alt={project.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                    <CardHeader className="pb-3 pt-5">
                      <div className="flex items-center gap-2">
                        <StatusDot status={project.status} />
                        <CardTitle className="text-sm font-bold">
                          {project.name}
                        </CardTitle>
                      </div>
                      <CardDescription className="min-h-[2.5rem] text-xs leading-relaxed line-clamp-2">
                        {project.tagline}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 pb-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 3).map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="text-[10px]"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      {project.stat && (
                        <div className="mt-3 flex items-center gap-1.5">
                          <span className="text-xs font-medium text-primary">
                            {project.stat}
                          </span>
                        </div>
                      )}
                    </CardContent>
                    <CardFooter className="border-t border-border/50 pt-4">
                      <span className="text-xs text-muted-foreground">
                        Read case study &rarr;
                      </span>
                    </CardFooter>
                  </Card>
                </GlareHover>
              </Link>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}

import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProjectBySlug, type ContentBlock } from "@/lib/projects";
import { Nav, Footer } from "@/components/nav";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  FlowDiagram,
  PipelineDiagram,
  CodePanel,
  SplitPanels,
  Callout,
  MetricCards,
  ComparisonTable,
} from "@/components/content-blocks";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Not Found" };
  return {
    title: `${project.name} — ihusam.tech`,
    description: project.description,
  };
}

function StatusDot({ status }: { status: "live" | "active" }) {
  return (
    <span
      className={`inline-flex h-2 w-2 ${
        status === "live" ? "bg-emerald-500" : "bg-amber-500"
      }`}
    />
  );
}

function HeroPattern() {
  return (
    <svg
      className="absolute inset-0 h-full w-full opacity-[0.04]"
      width="100%"
      height="100%"
    >
      <defs>
        <pattern
          id="detail-grid"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#detail-grid)" />
    </svg>
  );
}

function RichBlock({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "flow":
      return (
        <FlowDiagram
          title={block.title}
          centerNode={block.centerNode}
          childNodes={block.childNodes}
        />
      );
    case "pipeline":
      return <PipelineDiagram title={block.title} steps={block.steps} />;
    case "code":
      return <CodePanel label={block.label} code={block.code} />;
    case "split":
      return <SplitPanels panels={block.panels} />;
    case "callout":
      return <Callout text={block.text} variant={block.variant} />;
    case "metrics":
      return <MetricCards metrics={block.metrics} />;
    case "comparison":
      return (
        <ComparisonTable
          title={block.title}
          headers={block.headers}
          rows={block.rows}
        />
      );
    default:
      return null;
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  // find adjacent projects for navigation
  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = idx > 0 ? projects[idx - 1] : null;
  const next = idx < projects.length - 1 ? projects[idx + 1] : null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />

      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-border/50">
        <HeroPattern />
        <div className="relative mx-auto max-w-5xl px-6 py-16 sm:py-24">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl space-y-5">
              <div className="flex items-center gap-3">
                <div className="h-px w-8 bg-primary" />
                <span className="text-xs uppercase tracking-widest text-muted-foreground">
                  Case Study
                </span>
              </div>
              <div className="flex items-center gap-3">
                <StatusDot status={project.status} />
                <Badge variant="outline" className="text-[10px]">
                  {project.status === "live" ? "Live" : "In Development"}
                </Badge>
              </div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {project.name}
              </h1>
              <p className="text-lg font-medium text-primary">
                {project.tagline}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <div className="flex items-center gap-3 pt-1">
                {project.url && (
                  <Button size="sm" asChild>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit Project &rarr;
                    </a>
                  </Button>
                )}
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/projects">&larr; All Projects</Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-square w-full max-w-[220px] flex-shrink-0 overflow-hidden border border-border/50 sm:max-w-[260px]">
              <Image
                src={project.banner}
                alt={project.name}
                fill
                className="object-cover"
                sizes="260px"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Meta Bar */}
      <section className="border-b border-border/50 bg-muted/20">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-8 gap-y-3 px-6 py-4">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
              Year
            </span>
            <p className="text-xs font-medium">{project.date}</p>
          </div>
          <Separator orientation="vertical" className="hidden h-8 sm:block" />
          <div>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
              Stack
            </span>
            <div className="mt-0.5 flex flex-wrap gap-1">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="outline" className="text-[10px]">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
          <Separator orientation="vertical" className="hidden h-8 sm:block" />
          <div>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
              Tags
            </span>
            <div className="mt-0.5 flex flex-wrap gap-1">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-[10px]">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          {project.stat && (
            <>
              <Separator orientation="vertical" className="hidden h-8 sm:block" />
              <div>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  Traction
                </span>
                <p className="text-xs font-medium text-primary">
                  {project.stat}
                </p>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Documentation Content */}
      <article className="mx-auto max-w-3xl px-6 py-16">
        {project.sections.map((section, i) => (
          <section key={section.title} className={i > 0 ? "mt-16" : ""}>
            <h2 className="mb-5 text-xl font-bold tracking-tight">
              {section.title}
            </h2>
            {/* Render multi-paragraph content (split by \n\n) */}
            {section.content.split("\n\n").map((para, pi) => (
              <p
                key={pi}
                className={`text-sm leading-relaxed text-muted-foreground ${pi > 0 ? "mt-4" : ""}`}
              >
                {para}
              </p>
            ))}
            {section.list && (
              <ol className="mt-5 space-y-3">
                {section.list.map((item, j) => {
                  const colonIdx = item.indexOf(":");
                  const hasBold = colonIdx > 0 && colonIdx < 50;
                  return (
                    <li key={j} className="flex gap-3 text-sm leading-relaxed">
                      <span className="mt-0.5 flex-shrink-0 text-xs font-medium text-primary">
                        {String(j + 1).padStart(2, "0")}
                      </span>
                      <span className="text-muted-foreground">
                        {hasBold ? (
                          <>
                            <strong className="font-medium text-foreground">
                              {item.slice(0, colonIdx)}:
                            </strong>
                            {item.slice(colonIdx + 1)}
                          </>
                        ) : (
                          item
                        )}
                      </span>
                    </li>
                  );
                })}
              </ol>
            )}
            {/* Render rich content blocks */}
            {section.blocks?.map((block, bi) => (
              <RichBlock key={bi} block={block} />
            ))}
          </section>
        ))}
      </article>

      {/* Project Navigation */}
      <section className="border-t border-border/50">
        <div className="mx-auto grid max-w-5xl grid-cols-2">
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="flex flex-col gap-1 border-r border-border/50 p-6 transition-colors hover:bg-muted/30"
            >
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                &larr; Previous
              </span>
              <span className="text-sm font-medium">{prev.name}</span>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="flex flex-col items-end gap-1 p-6 transition-colors hover:bg-muted/30"
            >
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                Next &rarr;
              </span>
              <span className="text-sm font-medium">{next.name}</span>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

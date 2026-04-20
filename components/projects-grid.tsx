import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/projects";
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

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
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

            {/* Content area */}
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-2">
                <StatusDot status={project.status} />
                <h2 className="text-sm font-bold tracking-tight">
                  {project.name}
                </h2>
              </div>
              <p className="mt-2 min-h-[2.5rem] text-xs leading-relaxed text-muted-foreground line-clamp-2">
                {project.tagline}
              </p>
              <span className="mt-auto border-t border-border/50 pt-4 text-[11px] text-muted-foreground/60">
                {project.date}
              </span>
            </div>
          </GlareHover>
        </Link>
      ))}
    </div>
  );
}

import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import { Nav, Footer } from "@/components/nav";
import { ProjectsGrid } from "@/components/projects-grid";

export const metadata: Metadata = {
  title: "All Projects — ihusam.tech",
  description: "Browse all projects by Mohammed Husamuddin.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />

      <section className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="mb-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Project Directory
        </h1>
        <p className="mb-10 text-sm text-muted-foreground">
          Latest projects and case studies from ihusam.tech.
        </p>

        <ProjectsGrid projects={projects} />
      </section>

      <Footer />
    </div>
  );
}

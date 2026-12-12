"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { projectFilters, projects, type Project } from "@/data/profile";

const ALL = "Semua";
const filters = [ALL, ...projectFilters];

/** "Laravel" juga cocok dengan "Laravel 9". */
const usesTechnology = (project: Project, filter: string) =>
  project.technologies.some((technology) => technology === filter || technology.startsWith(`${filter} `));

const featuredSpans = ["md:col-span-2 lg:col-span-12", "lg:col-span-7", "lg:col-span-5"];

/** Proyek pertama selebar baris, proyek utama lainnya berdampingan di bawahnya. */
function FeaturedProjects({ items }: { items: Project[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
      {items.map((project, index) => (
        <ProjectCard
          key={project.name}
          project={project}
          isLead={index === 0}
          className={featuredSpans[index] ?? "lg:col-span-6"}
        />
      ))}
    </div>
  );
}

/** Jumlah kolom mengikuti jumlah kartu agar baris selalu penuh. */
function CompactProjects({ items }: { items: Project[] }) {
  const columns = ["", "md:grid-cols-2", "md:grid-cols-2 lg:grid-cols-3"][Math.min(items.length, 3) - 1];

  return (
    <div className={`grid gap-4 ${columns}`}>
      {items.map((project) => (
        <ProjectCard key={project.name} project={project} className="md:max-lg:odd:last:col-span-full" />
      ))}
    </div>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState(ALL);

  const visible = activeFilter === ALL ? projects : projects.filter((project) => usesTechnology(project, activeFilter));
  const featured = visible.filter((project) => project.featured);
  const compact = visible.filter((project) => !project.featured);

  return (
    <Section id="proyek" title="Proyek">
      <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 noscript:hidden">
        <div role="group" aria-label="Saring proyek menurut teknologi" className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={filter === activeFilter}
              onClick={() => setActiveFilter(filter)}
              className="button button-outline aria-pressed:border-transparent aria-pressed:bg-solid aria-pressed:text-white"
            >
              {filter}
            </button>
          ))}
        </div>
        <p role="status" className="text-soft">
          {visible.length} proyek
        </p>
      </div>

      <div className="grid gap-4">
        {featured.length > 0 && <FeaturedProjects items={featured} />}
        {compact.length > 0 && <CompactProjects items={compact} />}
      </div>
    </Section>
  );
}

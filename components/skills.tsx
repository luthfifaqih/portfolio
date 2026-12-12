import { Chips } from "@/components/chips";
import { Section } from "@/components/section";
import { skillGroups } from "@/data/profile";

export function Skills() {
  return (
    <Section id="keahlian" title="Keahlian">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map(({ name, skills }) => (
          <div key={name} data-reveal className="card card-lift p-6">
            <h3 className="mb-4 text-lg font-bold tracking-tight">{name}</h3>
            <Chips items={skills} />
          </div>
        ))}
      </div>
    </Section>
  );
}

import { Section } from "@/components/section";
import { experiences } from "@/data/profile";

export function Experience() {
  return (
    <Section id="pengalaman" title="Pengalaman">
      <ol className="card p-6 sm:p-8 lg:p-10 lg:pl-60">
        {experiences.map(({ role, place, period, tasks }, index) => (
          <li key={role} data-reveal className="relative border-l-2 border-line pb-9 pl-7 last:pb-0">
            <span
              aria-hidden="true"
              className={`absolute top-1.5 -left-[0.5625rem] size-4 rounded-full border-[3px] border-accent ${index === 0 ? "bg-accent" : "bg-card"}`}
            />
            <p className="font-semibold text-accent lg:absolute lg:top-0.5 lg:right-full lg:mr-7 lg:whitespace-nowrap">
              {period}
            </p>
            <h3 className="text-xl leading-snug font-bold tracking-tight">{role}</h3>
            <p className="mt-0.5 font-medium">{place}</p>
            <ul className="mt-3 max-w-3xl list-disc space-y-1.5 pl-5 text-soft marker:text-accent">
              {tasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}

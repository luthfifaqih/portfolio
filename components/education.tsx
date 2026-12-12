import { Section } from "@/components/section";
import { certificates, education } from "@/data/profile";

export function Education() {
  return (
    <Section id="pendidikan" title="Pendidikan & Sertifikasi">
      <div className="grid gap-4 lg:grid-cols-12">
        <div data-reveal className="card card-lift flex flex-col p-6 sm:p-8 lg:col-span-5">
          <h3 className="text-3xl font-extrabold tracking-tight">{education.degree}</h3>
          <p className="mt-2 text-lg font-semibold">{education.school}</p>
          <p className="mt-1 text-soft">{education.period}</p>
          <p className="mt-auto pt-6 text-2xl font-bold text-accent">{education.gpa}</p>
        </div>
        <div data-reveal className="card card-lift p-6 sm:p-8 lg:col-span-7">
          <h3 className="mb-3 text-xl font-bold tracking-tight">Sertifikasi dan pelatihan</h3>
          <ul className="divide-y divide-line">
            {certificates.map(({ name, date }) => (
              <li key={name} className="flex flex-wrap justify-between gap-x-6 py-3 last:pb-0">
                <span className="font-medium">{name}</span>
                <span className="text-soft">{date}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

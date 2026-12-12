type SectionProps = {
  id: string;
  title: string;
  children: React.ReactNode;
};

export function Section({ id, title, children }: SectionProps) {
  const headingId = `judul-${id}`;

  return (
    <section id={id} aria-labelledby={headingId} className="pt-16 lg:pt-24">
      <h2 id={headingId} className="mb-6 text-3xl font-extrabold tracking-tight lg:mb-8 lg:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

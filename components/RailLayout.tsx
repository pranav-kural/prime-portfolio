import type { ReactNode } from 'react';

type Section = {
  id: string;
  label: string;
  children: ReactNode;
};

export function RailLayout({ sections }: { sections: Section[] }) {
  return (
    <div className="space-y-16 lg:space-y-20">
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="grid gap-4 lg:grid-cols-[10rem_1fr] lg:gap-12 scroll-mt-20"
        >
          <h2 className="label-mono lg:sticky lg:top-20 lg:self-start">{section.label}</h2>
          <div className="min-w-0">{section.children}</div>
        </section>
      ))}
    </div>
  );
}

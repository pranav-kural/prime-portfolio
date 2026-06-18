import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

function isInternal(href: string): boolean {
  return href.startsWith('/') || href.startsWith('#');
}

function MdxLink({ href, children, ...rest }: ComponentProps<'a'>) {
  if (!href) return <a {...rest}>{children}</a>;
  if (isInternal(href)) {
    return (
      <Link href={href} className="underline underline-offset-[3px] decoration-[var(--emerald)]/60 hover:decoration-[var(--emerald)] text-[var(--emerald)]">
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-[3px] decoration-[var(--emerald)]/60 hover:decoration-[var(--emerald)] text-[var(--emerald)]"
      {...rest}
    >
      {children}
    </a>
  );
}

export const mdxComponents = {
  a: MdxLink,
  h2: (props: ComponentProps<'h2'>) => (
    <h2 className="mt-12 mb-4 text-2xl font-semibold tracking-tight" {...props} />
  ),
  h3: (props: ComponentProps<'h3'>) => (
    <h3 className="mt-8 mb-3 text-lg font-medium" {...props} />
  ),
  h4: (props: ComponentProps<'h4'>) => (
    <h4 className="mt-6 mb-2 text-base font-semibold" {...props} />
  ),
  h5: (props: ComponentProps<'h5'>) => (
    <h5 className="mt-6 mb-2 text-sm font-semibold uppercase tracking-wide" {...props} />
  ),
  h6: (props: ComponentProps<'h6'>) => (
    <h6 className="mt-6 mb-2 text-sm font-semibold text-[var(--fg-muted)]" {...props} />
  ),
  p: (props: ComponentProps<'p'>) => <p className="my-4 leading-7" {...props} />,
  ul: (props: ComponentProps<'ul'>) => (
    <ul className="my-4 list-disc pl-6 space-y-2 marker:text-[var(--fg-subtle)]" {...props} />
  ),
  ol: (props: ComponentProps<'ol'>) => (
    <ol className="my-4 list-decimal pl-6 space-y-2 marker:text-[var(--fg-subtle)]" {...props} />
  ),
  blockquote: (props: ComponentProps<'blockquote'>) => (
    <blockquote
      className="my-6 border-l-2 border-[var(--border)] pl-4 italic text-[var(--fg-muted)]"
      {...props}
    />
  ),
  hr: (props: ComponentProps<'hr'>) => (
    <hr className="my-12 border-[var(--border)]" {...props} />
  ),
  img: (props: ComponentProps<'img'>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="my-6 rounded border border-[var(--border)]" {...props} alt={props.alt ?? ''} />
  ),
  table: (props: ComponentProps<'table'>) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-sm" {...props} />
    </div>
  ),
  th: (props: ComponentProps<'th'>) => (
    <th className="border-b border-[var(--border)] px-3 py-2 text-left font-medium" {...props} />
  ),
  td: (props: ComponentProps<'td'>) => (
    <td className="border-b border-[var(--border)] px-3 py-2 align-top" {...props} />
  ),
};

export type MdxComponents = typeof mdxComponents;

export function MdxBody({
  children,
  wide = false,
}: {
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={wide ? '' : 'max-w-[var(--container-prose)]'}>{children}</div>
  );
}

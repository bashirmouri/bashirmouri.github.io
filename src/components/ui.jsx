// Shared building blocks for the page sections.

export function Section({ id, title, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-28 border-t border-board-600/80 py-12 sm:scroll-mt-24 sm:py-14"
    >
      <h2 id={`${id}-title`} className="section-title">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

// Opens off-site pages and PDFs in a new tab; keeps mailto and in-page links in place.
export function Link({ href, className = 'text-link', children, ...rest }) {
  const opensNewTab = /^https?:\/\//.test(href) || href.endsWith('.pdf')
  return (
    <a
      href={href}
      className={className}
      {...(opensNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  )
}

export function Entry({ title, date, org, children }) {
  return (
    <article>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h3 className="text-lg font-semibold sm:text-xl">{title}</h3>
        {date && <p className="shrink-0 text-sm font-semibold text-board-200">{date}</p>}
      </div>
      {org && <p className="mt-1 text-sm leading-6 text-board-200">{org}</p>}
      <div className="mt-4 text-base leading-7">{children}</div>
    </article>
  )
}

export function Bullets({ items }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-accent-300">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}

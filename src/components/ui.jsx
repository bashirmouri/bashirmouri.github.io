// Shared building blocks. Styling lives in variant maps here, so sections pick a
// variant instead of overriding classes.

const buttonBase =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors duration-150'

const buttonVariants = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary-hover',
  secondary: 'border border-border-strong bg-surface text-foreground hover:border-primary hover:text-primary',
}

const sectionTitle = 'text-xl font-semibold sm:text-2xl'

// Opens off-site pages and PDFs in a new tab; keeps mailto and in-page links in place.
function newTabProps(href) {
  return /^https?:\/\//.test(href) || href.endsWith('.pdf') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}

export function Link({ href, children, ...rest }) {
  return (
    <a href={href} className="text-link" {...newTabProps(href)} {...rest}>
      {children}
    </a>
  )
}

export function ButtonLink({ href, variant = 'secondary', block = false, children }) {
  return (
    <a
      href={href}
      className={`${buttonBase} ${buttonVariants[variant]} ${block ? 'w-full' : ''}`}
      {...newTabProps(href)}
    >
      {children}
    </a>
  )
}

export function Section({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 py-10 sm:py-12 lg:scroll-mt-10">
      <div className="mb-6 flex items-center gap-3">
        <span aria-hidden="true" className="h-0.5 w-6 shrink-0 rounded-full bg-accent" />
        <h2 id={`${id}-title`} className={sectionTitle}>
          {title}
        </h2>
      </div>
      {children}
    </section>
  )
}

// Card for featured research entries; plain rows use EntryHeader on its own.
export function Card({ children }) {
  return (
    <article className="rounded-card border border-border bg-surface p-5 shadow-card sm:p-7">{children}</article>
  )
}

export function EntryHeader({ title, date, meta }) {
  return (
    <header>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h3 className="text-lg font-semibold leading-snug">{title}</h3>
        {date && <p className="shrink-0 font-mono text-sm text-muted-foreground">{date}</p>}
      </div>
      {meta && <p className="mt-1 text-sm leading-6 text-muted-foreground">{meta}</p>}
    </header>
  )
}

export function Bullets({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

const statColumns = {
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-2 md:grid-cols-4',
}

// Key results as stat tiles: value in the body sans (semibold), label in sentence case.
export function StatGrid({ stats, label }) {
  return (
    <dl
      aria-label={label}
      className={`grid gap-px overflow-hidden rounded-card border border-border bg-border ${statColumns[stats.length] ?? 'sm:grid-cols-2'}`}
    >
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse gap-1 bg-surface-muted p-4">
          <dt className="text-sm leading-5 text-muted-foreground">{stat.label}</dt>
          <dd className="text-2xl font-semibold leading-tight text-foreground">{stat.value}</dd>
        </div>
      ))}
    </dl>
  )
}

// Figure preview in a bordered frame, capped at 320px tall (scaled, never cropped);
// selecting it opens the full-size image in a new tab. The caption is the children.
export function Figure({ src, width, height, alt, children }) {
  return (
    <figure>
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="block overflow-hidden rounded-card border border-border bg-white p-3 transition-colors duration-150 hover:border-border-strong sm:p-4"
      >
        <img
          src={src}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="h-auto max-h-80 w-full object-contain"
          alt={alt}
        />
      </a>
      <figcaption className="mt-3 text-sm leading-6 text-muted-foreground">{children}</figcaption>
    </figure>
  )
}

export function Tags({ items, label }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-border bg-surface-muted px-2.5 py-1 font-mono text-xs text-muted-foreground"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

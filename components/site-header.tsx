const links = [
  { href: '#about', label: 'What we do' },
  { href: '#season', label: 'Season' },
  { href: '#where', label: 'Where' },
  { href: '#join', label: 'Join' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#top" className="flex items-center gap-2 font-heading text-lg font-bold">
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground"
          >
            CCC
          </span>
         <span className="text-sm sm:text-lg whitespace-nowrap">Chandpur Cricket Club</span>
        </a>
        <nav aria-label="Main">
          <ul className="flex items-center gap-1 text-sm font-medium">
            {links.map((link) => (
              <li key={link.href} className={link.href === '#join' ? '' : 'hidden md:block'}>
                <a
                  href={link.href}
                  className={
                    link.href === '#join'
                      ? 'rounded-full bg-accent px-4 py-2 font-semibold text-accent-foreground transition-opacity hover:opacity-90'
                      : 'rounded-full px-3 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground'
                  }
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

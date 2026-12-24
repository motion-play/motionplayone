const PHRASES = ['No controllers', 'No keyboard', 'No downloads', 'Just you']

export function Ticker() {
  return (
    <div className="overflow-hidden border-b border-border bg-primary text-primary-foreground">
      <p className="sr-only">{PHRASES.join('. ')}.</p>
      <div className="flex overflow-hidden py-2.5" aria-hidden="true">
        <div className="animate-marquee flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {Array.from({ length: 8 }).map((_, index) => (
                <span key={index} className="flex items-center">
                  <span className="px-5 font-serif text-sm font-bold uppercase tracking-[0.16em] md:text-base">
                    {PHRASES[index % PHRASES.length]}
                  </span>
                  <span className="size-1.5 rotate-45 bg-primary-foreground/70" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

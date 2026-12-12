import { cn } from '@/lib/utils'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const seasonMonths = new Set(['Jan', 'Feb', 'Mar'])

export function SeasonCalendar() {
  return (
    <section id="season" className="bg-secondary">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex max-w-xl flex-col gap-3">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-balance md:text-4xl">
              Tournament season: January to March
            </h2>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              Every year our annual IPL-style tennis-ball cricket tournament runs for three months at Chandpur
              Bazar. The tournament started in 2026.
            </p>
          </div>
          <p className="w-fit rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">
            Every year since 2026
          </p>
        </div>

        <ol aria-label="Months of the year, tournament months highlighted" className="grid grid-cols-6 gap-2 md:grid-cols-12">
          {months.map((month) => {
            const inSeason = seasonMonths.has(month)
            return (
              <li
                key={month}
                className={cn(
                  'flex flex-col items-center justify-center gap-1 rounded-2xl py-5 font-heading font-bold',
                  inSeason ? 'bg-primary text-primary-foreground shadow-md' : 'bg-background text-muted-foreground',
                )}
              >
                <span className="text-lg">{month}</span>
                {inSeason ? (
                  <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
                ) : (
                  <span className="size-2" aria-hidden="true" />
                )}
                {inSeason && <span className="sr-only">(tournament month)</span>}
              </li>
            )
          })}
        </ol>
        <p className="text-sm text-muted-foreground">
          Outside the tournament, we keep playing with local friendly matches and practice sessions.
        </p>
      </div>
    </section>
  )
}

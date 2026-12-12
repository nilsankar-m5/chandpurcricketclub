import { Clock, MapPin, Users, UserPlus } from 'lucide-react'

export function WhereAndJoin() {
  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-5">
      <div id="where" className="flex scroll-mt-24 flex-col gap-4 rounded-3xl border-2 p-8 md:col-span-2">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
          <MapPin className="size-6" aria-hidden="true" />
        </span>
        <h2 className="font-heading text-3xl font-bold tracking-tight">Where we meet</h2>
        <p className="font-heading text-2xl font-bold text-primary text-balance">
            Sonai Chandpur, Near Kamaleswari High School Chandpur
          </p>
        <p className="leading-relaxed text-muted-foreground">
          Our matches, practice and the annual tournament all happen at Chandpur Bazar.
        </p>
      </div>

      <div
        id="join"
        className="flex scroll-mt-24 flex-col gap-6 rounded-3xl bg-primary p-8 text-primary-foreground md:col-span-3"
      >
        <h2 className="font-heading text-3xl font-bold tracking-tight text-balance">How to join</h2>
        <p className="leading-relaxed opacity-90 text-pretty">
          Visit us at Chandpur Bazar during match days. You can register in person in two ways:
        </p>
        <ul className="grid gap-4 sm:grid-cols-2">
          <li className="flex flex-col gap-2 rounded-2xl bg-background p-5 text-foreground">
            <Users className="size-6 text-primary" aria-hidden="true" />
            <h3 className="font-heading text-lg font-bold">Register a team</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">Bring your side and sign up for the tournament.</p>
          </li>
          <li className="flex flex-col gap-2 rounded-2xl bg-background p-5 text-foreground">
            <UserPlus className="size-6 text-primary" aria-hidden="true" />
            <h3 className="font-heading text-lg font-bold">Join as a player</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">Come on your own and get involved in the game.</p>
          </li>
        </ul>
        <p className="flex w-fit items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
          <Clock className="size-4 text-primary" aria-hidden="true" />
          Online registration link coming soon.
        </p>
        <p className="w-fit rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">
          See you at Chandpur Bazar on match day
        </p>
      </div>
    </section>
  )
}

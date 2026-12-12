import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { WhatWeDo } from '@/components/what-we-do'
import { SeasonCalendar } from '@/components/season-calendar'
import { WhereAndJoin } from '@/components/where-and-join'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <WhatWeDo />
        <SeasonCalendar />
        <WhereAndJoin />
      </main>
      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-5 py-6 text-sm text-muted-foreground sm:flex-row">
          <p className="font-heading font-bold text-foreground">Chandpur Cricket Club</p>
          <p>Chandpur Bazar · Annual tournament January to March</p>
        </div>
      </footer>
    </>
  )
}

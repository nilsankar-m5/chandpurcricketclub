import { Trophy, Handshake, Target } from 'lucide-react'

const activities = [
  {
    icon: Trophy,
    title: 'Annual IPL-style tournament',
    body: 'Our main event: a tennis-ball cricket tournament held every year from January to March.',
  },
  {
    icon: Handshake,
    title: 'Local friendly matches',
    body: 'Friendly games that bring players and neighbours from around Chandpur together.',
  },
  {
    icon: Target,
    title: 'Practice sessions',
    body: 'Regular practice for players who want to sharpen their game and play as a team.',
  },
]

export function WhatWeDo() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 pb-16 pt-24">
      <div className="flex max-w-2xl flex-col gap-3">
        <h2 className="font-heading text-3xl font-bold tracking-tight text-balance md:text-4xl">What we do</h2>
        <p className="leading-relaxed text-muted-foreground text-pretty">
          We are a local community cricket club. Whether it is the big tournament or a casual game, it is all
          about playing cricket together.
        </p>
      </div>
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {activities.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex flex-col gap-4 rounded-3xl bg-secondary p-6">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <h3 className="font-heading text-xl font-bold">{title}</h3>
            <p className="leading-relaxed text-muted-foreground">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

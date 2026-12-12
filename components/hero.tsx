import Image from 'next/image'
import { MapPin } from 'lucide-react'

export function Hero() {
  return (
    <section id="top" className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
        <div className="flex flex-col gap-6">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
            <MapPin className="size-4" aria-hidden="true" />
            Chandpur Bazar
          </p>
          <h1 className="font-heading text-5xl font-extrabold leading-none tracking-tight text-balance md:text-7xl">
            Chandpur Cricket Club
          </h1>
          <p className="font-heading text-xl font-semibold text-secondary text-balance md:text-2xl">
            {'Annual Tennis-Ball Cricket League · Sonai Chandpur'}
          </p>
          <p className="max-w-md text-lg leading-relaxed text-pretty opacity-90">
            A local community cricket club bringing our town together through tennis-ball cricket, with
            an annual IPL-style tournament every January to March.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#join"
              className="rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              How to join
            </a>
            <a
              href="#season"
              className="rounded-full border border-primary-foreground/40 px-6 py-3 font-semibold transition-colors hover:bg-primary-foreground/10"
            >
              Tournament season
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="overflow-hidden rounded-3xl border-4 border-primary-foreground shadow-xl">
            <Image
              src="/images/hero-cricket.png"
              alt="A friendly tennis-ball cricket match on a local ground"
              width={1024}
              height={768}
              priority
              className="aspect-[4/3] h-auto w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-background px-4 py-3 text-foreground shadow-lg">
            <span aria-hidden="true" className="size-5 rounded-full bg-accent ring-4 ring-secondary" />
            <span className="text-sm font-semibold">Tennis-ball cricket, since 2026</span>
          </div>
        </div>
      </div>
    </section>
  )
}

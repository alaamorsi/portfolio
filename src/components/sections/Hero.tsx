import { profile } from "@/data/profile";

/** Plain markup with a CSS entrance: readable before any script has loaded. */
export function Hero() {
  return (
    <section id="top" className="shell flex min-h-[66svh] flex-col justify-end pt-32 pb-12 md:min-h-[72svh] md:pb-16">
      <h1 className="rise font-display text-balance text-kinetic leading-[0.98] font-bold tracking-[-0.035em] max-w-[11ch]">Apps that feel alive.</h1>
      <div className="rise mt-7 flex flex-col justify-between gap-4 [animation-delay:0.08s] md:mt-9 lg:flex-row lg:items-end">
        <p className="max-w-xl text-lead leading-relaxed text-pretty">
          I&rsquo;m {profile.name}, a Flutter developer in {profile.city}. I build mobile apps and take them all the way to the stores.
        </p>
        <p className="flex items-center gap-3 text-muted">
          <span aria-hidden className="size-2 shrink-0 rounded-full bg-ember" />
          Now at Maat, building Maat Stays
        </p>
      </div>
    </section>
  );
}

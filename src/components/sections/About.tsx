import { RevealText } from "@/components/ui/RevealText";
import { profile, timeline, tools } from "@/data/profile";
import { asset } from "@/lib/asset";

export function About() {
  return (
    <section id="about" className="overflow-clip pt-20 pb-20 md:pt-32 md:pb-28">
      <div className="shell grid items-center gap-12 md:grid-cols-12">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-clip rounded-[20px] border border-line bg-card md:col-span-4">
          <img src={asset("/portrait.webp")} alt={profile.name} width={880} height={1100} loading="lazy" className="size-full object-cover" />
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <RevealText as="p" className="text-[clamp(1.25rem,1.9vw,1.75rem)] leading-normal tracking-[-0.01em]">{profile.bio}</RevealText>
          <p className="mt-8 text-muted">Arabic is my first language. I work in English at an intermediate level.</p>
        </div>
      </div>

      <div className="mt-16 border-y border-line py-6 md:mt-24" aria-label={`Tools: ${tools.join(", ")}`} role="img">
        <div className="flex w-max animate-[marquee_48s_linear_infinite] hover:[animation-play-state:paused] motion-off:animate-none">
          {[0, 1].map((copy) => (
            <p key={copy} className="flex shrink-0 font-display text-xl font-bold text-muted md:text-2xl">
              {tools.map((tool) => <span key={tool} className="px-6 md:px-10">{tool}</span>)}
            </p>
          ))}
        </div>
      </div>

      <div className="shell mt-16 md:mt-24">
        <table className="w-full text-left">
          <caption className="mb-8 text-left font-display text-xl font-bold md:text-2xl">Experience and education</caption>
          <thead className="sr-only"><tr><th>When</th><th>What</th><th>Where</th></tr></thead>
          <tbody>
            {timeline.map(({ period, what, where }) => (
              <tr key={what} className="grid grid-cols-[6rem_1fr] border-t border-line py-5 md:grid-cols-[10rem_1fr_1fr]">
                <td className="meta pt-1">{period}</td>
                <td className="text-lg">{what}</td>
                <td className="text-muted max-md:col-start-2">{where}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

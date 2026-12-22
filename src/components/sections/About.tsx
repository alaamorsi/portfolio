import { RevealText } from "@/components/ui/RevealText";
import { profile, timeline, tools } from "@/data/profile";
import { asset } from "@/lib/asset";

export function About() {
  return (
    <section id="about" className="overflow-clip pt-28 pb-24 md:pt-48 md:pb-40">
      <div className="shell grid items-end gap-12 md:grid-cols-12">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-clip rounded-[20px] border border-line bg-card md:col-span-4">
          <img src={asset("/alaa.webp")} alt={profile.name} width={640} height={1200} loading="lazy" className="absolute inset-x-0 top-[8%] mx-auto h-auto w-[86%]" />
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <RevealText as="p" className="text-[clamp(1.5rem,2.9vw,2.75rem)] leading-[1.25] tracking-[-0.01em]">{profile.bio}</RevealText>
          <p className="mt-8 text-muted">Arabic is my first language. I work in English at an intermediate level.</p>
        </div>
      </div>

      <div className="mt-24 border-y border-line py-7 md:mt-36" aria-label={`Tools: ${tools.join(", ")}`} role="img">
        <div className="flex w-max animate-[marquee_48s_linear_infinite] hover:[animation-play-state:paused] motion-off:animate-none">
          {[0, 1].map((copy) => (
            <p key={copy} className="flex shrink-0 font-display text-3xl font-bold text-muted md:text-5xl">
              {tools.map((tool) => <span key={tool} className="px-6 md:px-10">{tool}</span>)}
            </p>
          ))}
        </div>
      </div>

      <div className="shell mt-24 md:mt-36">
        <table className="w-full text-left">
          <caption className="mb-8 text-left font-display text-2xl font-bold md:text-3xl">Experience and education</caption>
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

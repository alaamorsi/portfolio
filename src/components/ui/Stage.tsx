import type { Media, Shot } from "@/data/types";
import { asset } from "@/lib/asset";

export function Screen({ shot, className = "" }: { shot: Shot; className?: string }) {
  const size = shot.shape === "phone" ? { width: 390, height: 844 } : { width: 1280, height: 800 };
  return (
    <img
      src={asset(shot.src)}
      alt={shot.alt}
      {...size}
      loading="lazy"
      decoding="async"
      className={`block h-auto border border-line ${shot.shape === "phone" ? "rounded-[1.75rem]" : "rounded-xl"} ${className}`}
    />
  );
}

const move = "transition-[translate,scale,opacity] duration-700 ease-expo";

/** Two phones that slide past each other on hover or focus. */
function Phones({ poster, preview }: Media) {
  return (
    <div className="absolute inset-x-[7%] top-[11%] flex justify-center gap-[5%]">
      <Screen shot={poster} className={`w-[min(17rem,46%)] ${move} group-focus-within:-translate-y-[14%] group-hover:-translate-y-[14%]`} />
      <Screen shot={preview} className={`w-[min(17rem,46%)] translate-y-[24%] ${move} group-focus-within:-translate-y-[4%] group-hover:-translate-y-[4%]`} />
    </div>
  );
}

/** One wide screen that crossfades to the next. */
function Desktops({ poster, preview }: Media) {
  const place = `absolute top-[14%] left-[8%] w-[max(110%,34rem)] ${move} group-hover:scale-[1.03]`;
  return (
    <>
      <div className={`${place} group-focus-within:opacity-0 group-hover:opacity-0`}><Screen shot={poster} className="w-full" /></div>
      <div aria-hidden className={`${place} opacity-0 group-focus-within:opacity-100 group-hover:opacity-100`}>
        <Screen shot={{ ...preview, alt: "" }} className="w-full" />
      </div>
    </>
  );
}

export function Stage({ media }: { media: Media }) {
  const Layout = media.poster.shape === "phone" ? Phones : Desktops;
  return <div className="absolute inset-0 overflow-clip"><Layout {...media} /></div>;
}

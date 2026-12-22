const noise = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>',
)}")`;

/** Film grain over the whole page, at 3%. */
export function Grain() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[80] opacity-3" style={{ backgroundImage: noise }} />
  );
}

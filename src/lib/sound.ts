let context: AudioContext | undefined;

const tones = { tick: [1400, 0.03], open: [420, 0.16] } as const;

/** Tiny synthesized interface sounds, so there is nothing to download. */
export function playTone(name: keyof typeof tones) {
  context ??= new AudioContext();
  const [frequency, length] = tones[name];
  const now = context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, now);
  oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.6, now + length);
  gain.gain.setValueAtTime(0.05, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + length);
}

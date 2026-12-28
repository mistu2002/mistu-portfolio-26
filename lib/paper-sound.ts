/** Soft paper rustles, made on the fly so there is no audio file to load. */
function createPaperSound() {
  const context = new AudioContext();
  const output = context.createGain();
  output.gain.value = 0.3;
  output.connect(context.destination);

  // Two seconds of rustle: quiet noise, broken into many tiny uneven crinkles
  const rate = context.sampleRate;
  const rustle = context.createBuffer(1, rate * 2, rate);
  const samples = rustle.getChannelData(0);
  let crinkle = 0;
  for (let i = 0; i < samples.length; i++) {
    if (Math.random() < 90 / rate) crinkle = 0.25 + Math.random() * 0.75;
    crinkle *= 1 - 130 / rate;
    samples[i] = (Math.random() * 2 - 1) * (0.12 + crinkle * 0.6);
  }

  const play = (volume: number, length: number, brightness: number) => {
    const now = context.currentTime;
    const source = context.createBufferSource();
    const low = context.createBiquadFilter();
    const high = context.createBiquadFilter();
    const gain = context.createGain();
    source.buffer = rustle;
    source.playbackRate.value = 0.85 + Math.random() * 0.3;
    low.type = "highpass";
    low.frequency.value = 900;
    high.type = "lowpass";
    // Opens then closes, like a sheet sliding past your ear
    high.frequency.setValueAtTime(brightness * 0.55, now);
    high.frequency.linearRampToValueAtTime(brightness, now + length * 0.4);
    high.frequency.linearRampToValueAtTime(brightness * 0.5, now + length);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(volume, now + length * 0.35);
    gain.gain.linearRampToValueAtTime(0, now + length);
    source.connect(low).connect(high).connect(gain).connect(output);
    source.start(now, Math.random() * 1.2, length + 0.05);
  };

  return {
    /** Barely there, between projects */
    brush: () => play(0.22, 0.12, 3200),
    /** A page settling, when a project arrives */
    turn: () => play(0.6, 0.34, 4600),
    /** A big sheet sliding in, when a drawer opens */
    slide: () => play(0.75, 0.55, 4200),
    close: () => void context.close(),
  };
}

let sound: ReturnType<typeof createPaperSound> | null = null;

/** One switch for the whole site: silent until the visitor turns it on. */
export const paperSound = {
  isOn: () => !!sound,
  toggle() {
    if (sound) {
      sound.close();
      sound = null;
    } else {
      sound = createPaperSound();
      sound.turn();
    }
  },
  play: (name: "brush" | "turn" | "slide") => sound?.[name](),
};

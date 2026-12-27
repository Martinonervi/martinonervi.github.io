// Música generativa para el tocadiscos: cada área tiene su "sonido" y cada
// proyecto su propia variación. Todo se sintetiza con la Web Audio API,
// así que no hay archivos de audio ni problemas de derechos de autor.

type Area = 'dist' | 'conc' | 'sw' | 'net' | 'data';

const STEP_LOOKAHEAD = 0.12; // segundos que se agendan por adelantado
const TICK_MS = 25;

// Escalas en semitonos sobre la tónica
const MINOR_PENTA = [0, 3, 5, 7, 10, 12, 15, 17];
const MAJOR_PENTA = [0, 2, 4, 7, 9, 12, 14, 16];

interface Style { bpm: number; root: number; scale: number[] }
const STYLES: Record<Area, Style> = {
  dist: { bpm: 84, root: 57, scale: MINOR_PENTA }, // La menor
  conc: { bpm: 108, root: 52, scale: MINOR_PENTA }, // Mi menor
  sw: { bpm: 100, root: 60, scale: MAJOR_PENTA }, // Do mayor
  net: { bpm: 92, root: 55, scale: MINOR_PENTA }, // Sol menor
  data: { bpm: 88, root: 62, scale: MAJOR_PENTA }, // Re mayor
};

const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

export function createMusic() {
  let ctx: AudioContext | null = null;
  let out: GainNode, analyser: AnalyserNode | null = null, tone: BiquadFilterNode, crackle: AudioBufferSourceNode | null = null;
  let timer: number | undefined;
  let area: Area = 'dist';
  let variant = 0;
  let step = 0;
  let nextTime = 0;

  function setup() {
    ctx = new AudioContext();
    out = ctx.createGain();
    out.gain.value = 0;
    tone = ctx.createBiquadFilter(); // filtro pasa bajos: sonido "lo-fi"
    tone.type = 'lowpass';
    tone.frequency.value = 2400;
    const comp = ctx.createDynamicsCompressor();
    tone.connect(out).connect(comp).connect(ctx.destination);
    analyser = ctx.createAnalyser(); // para dibujar el ecualizador
    analyser.fftSize = 1024;
    comp.connect(analyser);
  }

  function note(t: number, n: number, dur: number, type: OscillatorType, vol: number) {
    const o = ctx!.createOscillator();
    const g = ctx!.createGain();
    o.type = type;
    o.frequency.value = midi(n);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(tone);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  function thump(t: number, vol: number) {
    const o = ctx!.createOscillator();
    const g = ctx!.createGain();
    o.frequency.setValueAtTime(120, t);
    o.frequency.exponentialRampToValueAtTime(45, t + 0.18);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    o.connect(g).connect(tone);
    o.start(t);
    o.stop(t + 0.25);
  }

  function startCrackle() {
    const len = ctx!.sampleRate * 2;
    const buf = ctx!.createBuffer(1, len, ctx!.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() < 0.0006 ? (Math.random() * 2 - 1) * 0.9 : (Math.random() * 2 - 1) * 0.015;
    crackle = ctx!.createBufferSource();
    crackle.buffer = buf;
    crackle.loop = true;
    const g = ctx!.createGain();
    g.gain.value = 0.35;
    crackle.connect(g).connect(out);
    crackle.start();
  }

  // Un paso de la grilla de semicorcheas (16 por compás)
  function play16(t: number, s: number) {
    const st = STYLES[area];
    const root = st.root + (variant % 3) * 2; // cada proyecto, otra tónica
    const sc = st.scale;
    const deg = (i: number) => root + sc[((i % sc.length) + sc.length) % sc.length];
    const bar = Math.floor(s / 16) % 4;
    const progression = [0, 3, 4, 2];
    const chordRoot = deg(progression[bar]) - 12;

    if (s % 16 === 0) { // acorde de fondo
      note(t, chordRoot, 2.6, 'sine', 0.07);
      note(t, chordRoot + 7, 2.6, 'sine', 0.05);
    }

    if (area === 'dist') {
      // tres voces con ciclos de 3, 4 y 6 pasos: se desfasan y vuelven a coincidir
      if (s % 3 === 0) note(t, deg(2 + bar), 0.35, 'triangle', 0.06);
      if (s % 4 === 0) note(t, deg(4 + bar), 0.4, 'triangle', 0.06);
      if (s % 6 === 0) note(t, deg(6 + bar), 0.5, 'sine', 0.07);
      if (s % 8 === 0) thump(t, 0.25);
    } else if (area === 'conc') {
      // dos voces que se turnan, y en el último tiempo del compás suenan juntas
      const beat = Math.floor((s % 16) / 4);
      if (s % 2 === 0 && beat !== 1) note(t, deg((s / 2) % 4 + bar), 0.18, 'triangle', 0.06);
      if (s % 2 === 0 && (beat === 1 || beat === 3)) note(t, deg(7 - ((s / 2) % 4)), 0.18, 'square', 0.02);
      if (s % 4 === 0) thump(t, 0.26);
    } else if (area === 'sw') {
      const pat = [0, 2, 4, 2, 5, 4, 2, 1];
      if (s % 2 === 0) note(t, deg(pat[(s / 2) % pat.length] + (variant % 2)), 0.22, 'square', 0.025);
      if (s % 4 === 0) thump(t, 0.3);
      if (s % 8 === 6) note(t, deg(7), 0.15, 'triangle', 0.04);
    } else if (area === 'net') {
      // pulsos cortos, como paquetes viajando
      if ([0, 3, 6, 10, 12].includes(s % 16)) note(t, deg(5 + (s % 2)), 0.08, 'sine', 0.09);
      if (s % 8 === 0) note(t, chordRoot, 0.6, 'triangle', 0.07);
      if (s % 16 === 8) thump(t, 0.2);
    } else {
      // arpegios que suben
      if (s % 2 === 0) note(t, deg((s / 2) % 8 + bar), 0.3, 'triangle', 0.055);
      if (s % 8 === 0) thump(t, 0.22);
    }
  }

  function tick() {
    const secPerStep = 60 / STYLES[area].bpm / 4;
    while (nextTime < ctx!.currentTime + STEP_LOOKAHEAD) {
      play16(nextTime, step);
      nextTime += secPerStep;
      step++;
    }
  }

  return {
    play() {
      if (!ctx) setup();
      ctx!.resume();
      out.gain.cancelScheduledValues(ctx!.currentTime);
      out.gain.setTargetAtTime(0.35, ctx!.currentTime, 0.15);
      if (!crackle) startCrackle();
      step = 0;
      nextTime = ctx!.currentTime + 0.05;
      clearInterval(timer);
      timer = window.setInterval(tick, TICK_MS);
    },
    stop() {
      if (!ctx) return;
      clearInterval(timer);
      out.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
    },
    /** Niveles de frecuencia actuales (0–255), o null si todavía no sonó nada. */
    levels(buf: Uint8Array) {
      if (!analyser) return false;
      analyser.getByteFrequencyData(buf);
      return true;
    },
    setTrack(a: string, v: number) {
      if (a === area && v === variant) return;
      area = a as Area;
      variant = v;
      step = 0; // la canción nueva arranca desde el principio del compás
    },
  };
}

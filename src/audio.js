// Sonido sintetizado: no hace falta ningún archivo.
export function makeAudio() {
  let wind, windF, ac, out, o1, o2, eng, filt, noise, on = localStorage.getItem('mx-sonido') !== 'no', gear = 1, rpm = .2;
  const start = () => {
    if (ac) { ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ac = new AC(); out = ac.createGain(); out.gain.value = on ? .5 : 0; out.connect(ac.destination);
    filt = ac.createBiquadFilter(); filt.type = 'lowpass'; filt.Q.value = 3; eng = ac.createGain(); eng.gain.value = 0; filt.connect(eng).connect(out);
    o1 = ac.createOscillator(); o1.type = 'sawtooth'; o2 = ac.createOscillator(); o2.type = 'square'; const g2 = ac.createGain(); g2.gain.value = .45; o1.connect(filt); o2.connect(g2).connect(filt); o1.start(); o2.start();
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const w = ac.createBufferSource(); w.buffer = noise; w.loop = true; windF = ac.createBiquadFilter(); windF.type = 'bandpass'; wind = ac.createGain(); wind.gain.value = 0; w.connect(windF).connect(wind).connect(out); w.start();
  };
  const burst = (freq, dur, vol) => { if (!ac) return; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; s.buffer = noise; f.type = 'lowpass'; f.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); s.connect(f).connect(g).connect(out); s.start(t, Math.random() * .4, dur); };
  const beep = (f, dur = .12, vol = .25, delay = 0) => { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + delay; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(out); o.start(t); o.stop(t + dur); };
  return {
    start, beep, get on() { return on; },
    toggle() { on = !on; localStorage.setItem('mx-sonido', on ? 'si' : 'no'); if (ac) out.gain.value = on ? .5 : 0; return on; },
    engine(b, active, dt) {
      if (!ac) return; const t = ac.currentTime;
      wind.gain.setTargetAtTime(active && !b.down ? Math.min(.35, (b.speed / 38) ** 2 * .3) : 0, t, .1); windF.frequency.setTargetAtTime(300 + b.speed * 30, t, .1);
      if (!active || b.down > 0) { eng.gain.setTargetAtTime(active ? .03 : 0, t, .08); return; }
      const v = b.speed; gear = v < 10 ? 1 : v < 18 ? 2 : v < 26 ? 3 : 4; const lo = [0, 0, 7, 14, 21][gear], hi = [0, 11, 19, 27, 40][gear];
      const want = b.grounded ? .35 + .6 * (v - lo) / (hi - lo) : 1.02; rpm += (want - rpm) * (1 - Math.exp(-9 * dt));
      const f = 48 + rpm * 105 + (b.boosting ? 22 : 0); o1.frequency.setTargetAtTime(f, t, .02); o2.frequency.setTargetAtTime(f / 2, t, .02);
      filt.frequency.setTargetAtTime(500 + rpm * 1500 + (b.boosting ? 1400 : 0), t, .04); eng.gain.setTargetAtTime(b.braking ? .06 : .13, t, .05);
    },
    land(q, imp) { burst(q === 'rough' ? 420 : 260, .22, Math.min(.9, .25 + imp * .04)); if (q === 'perfect') { beep(660, .12, .2); beep(990, .2, .2, .07); } },
    crash() { burst(900, .6, .9); burst(200, .8, .9); },
  };
}

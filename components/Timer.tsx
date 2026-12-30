"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Boneco } from "./Boneco.tsx";
export type Passo = { fase: string; nome: string; seg: number; id: string; texto: string; lados?: boolean; pausa?: boolean };
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function Timer({ passos, aoSair, aoTerminar }: { passos: Passo[]; aoSair: () => void; aoTerminar: () => void }) {
  const [i, setI] = useState(-1); // -1 = contagem de 5 s para se posicionar
  const seg = i < 0 ? 5 : passos[i]?.seg ?? 0;
  const [resta, setResta] = useState(5), [rodando, setRodando] = useState(true), [som, setSom] = useState(true);
  const fim = useRef(0), ultimo = useRef(-1), audio = useRef<AudioContext | null>(null), termina = useRef(aoTerminar);
  termina.current = aoTerminar;
  const acabou = i >= passos.length;

  const bip = useCallback((f: number, d = 0.12) => {
    if (!som) return;
    try {
      const c = (audio.current ??= new AudioContext()), o = c.createOscillator(), g = c.createGain();
      o.frequency.value = f; g.gain.setValueAtTime(0.25, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + d);
      o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime + d);
    } catch {}
  }, [som]);

  useEffect(() => { fim.current = Date.now() + seg * 1000; ultimo.current = -1; setResta(seg); }, [i, seg]);
  useEffect(() => {
    if (!rodando || acabou) return;
    const t = setInterval(() => {
      const r = Math.max(0, Math.ceil((fim.current - Date.now()) / 1000));
      if (r === ultimo.current) return;
      ultimo.current = r; setResta(r);
      if (r > 0 && r <= 3) bip(660);
      if (i >= 0 && passos[i].lados && r === Math.floor(seg / 2)) { bip(520, 0.3); navigator.vibrate?.(120); }
      if (r === 0) { bip(990, 0.4); navigator.vibrate?.(250); setI((x) => x + 1); }
    }, 100);
    return () => clearInterval(t);
  }, [rodando, acabou, i, seg, bip, passos]);
  useEffect(() => { if (acabou) termina.current(); }, [acabou]);
  useEffect(() => { // mantém a tela acesa
    let trava: { release: () => Promise<void> } | null = null, vivo = true;
    const pedir = () => { if (document.visibilityState === "visible") navigator.wakeLock?.request("screen").then((l) => { if (vivo) trava = l; else l.release(); }).catch(() => {}); };
    pedir(); document.addEventListener("visibilitychange", pedir);
    return () => { vivo = false; document.removeEventListener("visibilitychange", pedir); trava?.release().catch(() => {}); audio.current?.close().catch(() => {}); audio.current = null; };
  }, []);
  const alternar = () => { if (!rodando) fim.current = Date.now() + resta * 1000; setRodando(!rodando); };

  if (acabou) return <main className="timer fim"><div className="cx"><h1>Feito. O dia está marcado.</h1><p>Beba água e volte amanhã.</p><button className="btn" onClick={aoSair}>Voltar ao desafio</button></div></main>;
  const p = i < 0 ? { ...passos[0], fase: "Prepare-se", texto: `Começa com: ${passos[0].nome}`, pausa: true, lados: false } : passos[i];
  const total = passos.slice(Math.max(i, 0)).reduce((s, x) => s + x.seg, 0) - (i < 0 ? 0 : seg - resta);
  return <main className={`timer ${p.pausa ? "pausa" : ""}`}><div className="cx">
    <div className="t-topo"><button onClick={aoSair}>Sair</button><span>Faltam {mmss(total)}</span><button onClick={() => setSom(!som)} aria-pressed={som}>{som ? "Som ligado" : "Som desligado"}</button></div>
    <p className="t-fase">{p.fase}</p><h1 aria-live="polite">{p.nome}</h1>
    <Boneco key={p.id} id={p.id} nome={p.nome} />
    <p className="t-num" role="timer">{resta}</p>
    <div className="t-barra"><i style={{ width: `${(resta / seg) * 100}%` }} /></div>
    <p className="t-texto">{p.texto}{p.lados && (resta > seg / 2 ? " Troque de lado na metade." : " Agora o outro lado.")}</p>
    <div className="t-acoes"><button className="btn claro" onClick={() => setI(Math.max(-1, i - 1))} disabled={i < 0}>Voltar</button><button className="btn" onClick={alternar}>{rodando ? "Pausar" : "Continuar"}</button><button className="btn claro" onClick={() => setI(i + 1)}>Pular</button></div>
  </div></main>;
}

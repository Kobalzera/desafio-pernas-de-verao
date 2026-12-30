"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CHAVE_QUIZ, PERGUNTAS, calcularNivel, temDorJoelho, type Respostas } from "../lib/quiz.ts";
import { guardarOrigem, rastrear } from "../lib/rastreio.ts";

export function Quiz({ children }: { children: React.ReactNode }) {
  const [passo, setPasso] = useState(0), [resp, setResp] = useState<Respostas>({}), [aviso, setAviso] = useState(false);
  const titulo = useRef<HTMLHeadingElement>(null), router = useRouter(), total = PERGUNTAS.length;
  const carregando = passo >= total;
  useEffect(() => { guardarOrigem(); router.prefetch("/resultado"); }, [router]);
  useEffect(() => { if (passo > 0) { titulo.current?.focus(); window.scrollTo({ top: 0 }); } }, [passo, aviso]);
  useEffect(() => {
    if (!carregando) return;
    try { sessionStorage.setItem(CHAVE_QUIZ, JSON.stringify(resp)); } catch {}
    const nivel = calcularNivel(resp);
    rastrear("QuizConcluido", { nivel }, { proprio: true });
    const t = setTimeout(() => router.push(`/resultado?nivel=${nivel}`), 2600);
    return () => clearTimeout(t);
  }, [carregando, resp, router]);

  const responder = (id: string, v: string) => {
    if (passo === 0) rastrear("QuizIniciado", undefined, { proprio: true });
    const r = { ...resp, [id]: v }; setResp(r);
    if (id === "joelho" && temDorJoelho(r)) { setAviso(true); return; }
    setPasso(passo + 1);
  };
  const q = PERGUNTAS[Math.min(passo, total - 1)];
  const pct = Math.round((Math.min(passo, total) / total) * 100);

  return <>
    {passo === 0 && children}
    <section className={`quiz cx ${passo > 0 ? "cheia" : ""}`} aria-label="Quiz do desafio">
      <div className="sol" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(passo, total)} aria-label="Progresso do quiz"><i style={{ width: `${pct}%` }} /><b style={{ left: `${pct}%` }} /></div>
      {carregando ? <div className="carrega" aria-live="polite">
        <h2 ref={titulo} tabIndex={-1}>Montando o seu desafio…</h2>
        <ul><li>Nível pelas suas respostas</li><li>{temDorJoelho(resp) ? "Troca dos agachamentos profundos" : "Exercícios das 4 semanas"}</li><li>Treino do dia 1</li></ul>
      </div> : aviso ? <div>
        <h2 ref={titulo} tabIndex={-1}>Vamos cuidar desse joelho</h2>
        <p className="nota">O seu plano vem sem agachamento profundo e sem afundo. Se a dor é forte, apareceu há pouco ou incha, procure um profissional antes de treinar.</p>
        <button className="btn" onClick={() => { setAviso(false); setPasso(passo + 1); }}>Entendi, continuar</button>
      </div> : <div key={q.id} className="pergunta">
        <p className="conta">Pergunta {passo + 1} de {total}</p>
        <h2 ref={titulo} tabIndex={-1}>{q.titulo}</h2>
        {q.apoio && <p className="apoio">{q.apoio}</p>}
        <div className="opcoes">{q.opcoes.map((o) => <button key={o.v} onClick={() => responder(q.id, o.v)} aria-pressed={resp[q.id] === o.v}>{o.t}</button>)}</div>
        {passo > 0 && <button className="volta" onClick={() => setPasso(passo - 1)}>Voltar</button>}
      </div>}
    </section>
  </>;
}

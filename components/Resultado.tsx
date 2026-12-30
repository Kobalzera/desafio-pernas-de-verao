"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { CHAVE_QUIZ, codigoQuiz, temDorJoelho, type Nivel, type Respostas } from "../lib/quiz.ts";
import { LINKS, OFERTA } from "../lib/config.ts";
import { montarLink, rastrear } from "../lib/rastreio.ts";
import { Boneco } from "./Boneco.tsx";

const Ctx = createContext<{ nivel: Nivel; r: Respostas }>({ nivel: 1, r: {} });
export function ProvedorResultado({ nivel, children }: { nivel: Nivel; children: React.ReactNode }) {
  const [r, setR] = useState<Respostas>({});
  useEffect(() => {
    try { setR(JSON.parse(sessionStorage.getItem(CHAVE_QUIZ) ?? "{}")); } catch {}
    rastrear("ViewContent", { content_name: OFERTA.nome, value: OFERTA.preco, currency: "BRL" });
  }, []);
  return <Ctx.Provider value={{ nivel, r }}>{children}</Ctx.Provider>;
}
export function BotaoComprar({ texto = "COMEÇAR MEU DESAFIO HOJE" }: { texto?: string }) {
  const { nivel, r } = useContext(Ctx);
  return <a className="btn" href={LINKS.checkout || "#oferta"} onClick={(e) => {
    if (!LINKS.checkout) { if (process.env.NODE_ENV !== "production") alert("Defina NEXT_PUBLIC_CHECKOUT_URL para ativar este botão."); return; }
    e.currentTarget.href = montarLink(LINKS.checkout, codigoQuiz(nivel, temDorJoelho(r), r.tempo ?? "10"));
    rastrear("InitiateCheckout", { content_name: OFERTA.nome, value: OFERTA.preco, currency: "BRL" });
  }}>{texto}</a>;
}
type Ex = { id: string; nome: string; dose: string };
export function PreviaDia1({ normal, joelho }: { normal: Ex[]; joelho: Ex[] }) {
  const { r } = useContext(Ctx), dor = temDorJoelho(r);
  return <><ol className="previa">{(dor ? joelho : normal).map((e) => <li key={e.id}><Boneco id={e.id} nome={e.nome} /><h3>{e.nome}</h3><p>{e.dose}</p></li>)}</ol>
    {dor && <p className="nota">Versão sem agachamento profundo, porque você marcou dor no joelho. Com dor forte, procure um profissional.</p>}</>;
}
const FOCO: Record<string, string> = {
  pernas: "Pernas mais firmes: capriche nos agachamentos e afundos. Eles aparecem em todas as semanas.",
  gluteos: "Glúteos mais fortes: capriche nas pontes e no coice. Segure o alto do movimento.",
  postura: "Postura: capriche na prancha, no perdigueiro e no bom-dia.",
  tudo: "Tudo junto: siga a ordem do plano, que já alterna pernas, glúteos e core.",
};
const TEMPO: Record<string, string> = {
  "5": "Você tem 5 minutos: nos dias corridos, use o treino de 5 minutos do bônus. Ele conta como dia feito.",
  "10": "Você tem 10 minutos: é exatamente o tamanho do treino.",
  "15": "Você tem 15 minutos: faça o treino e use os 5 que sobram nos alongamentos.",
};
const LOCAL: Record<string, string> = { sala: "Sala", quarto: "Quarto", quintal: "Quintal" };
export function SuasRespostas() {
  const { r } = useContext(Ctx);
  if (!r.foco && !r.tempo) return null;
  const dor = temDorJoelho(r);
  return <section className="cx bloco"><h2>Pelo que você respondeu</h2><ul className="lista">
    {r.foco && <li>{dor && r.foco === "pernas" ? "Pernas mais firmes: capriche nas pontes, no bom-dia e na panturrilha, que poupam o joelho." : FOCO[r.foco]}</li>}
    {r.tempo && <li>{TEMPO[r.tempo]}</li>}
    {r.local && <li>{LOCAL[r.local]}: basta o espaço de um tapete e uma parede livre.</li>}
  </ul></section>;
}

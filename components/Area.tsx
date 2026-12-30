"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Nivel } from "../lib/quiz.ts";
import { Boneco } from "./Boneco.tsx";
import { Timer, type Passo } from "./Timer.tsx";

type Versao = "facil" | "padrao" | "dificil";
type Ex = { id: string; nome: string; lados: boolean; passos: string[]; facil: string; padrao: string; dificil: string; erro: string; joelho: { troca: string | null; nota: string } };
type Along = { id: string; nome: string; lados: boolean; passos: string[]; joelho: string };
type Aq = { id: string; nome: string; segundos: number; passos: string[] };
type Dia = { dia: number; semana: number; tema: string; dica: string; tipo: "treino" | "descanso" | "teste"; titulo: string; comTeste?: boolean; trabalho: number; descanso: number; versao: Versao; segundosPorAlongamento: number; aquecimento: string[]; circuito: string[]; circuitoJoelho: string[]; alongamento: string[] };
type Mini = { nome: string; quando: string; circuito: string[]; joelho: string[] };
export type Dados = { niveis: Record<string, { nome: string; resumo: string; dias: Dia[] }>; exercicios: Ex[]; along: Along[]; aquec: Aq[]; bonus: { treino5: { aquecimento: string[]; fim: string; versoes: Mini[] } } };
type Teste = { agacha?: string; ponte?: string; parede?: string };
type Estado = { feitos: number[]; nivel: Nivel | 0; joelho: boolean; t1: Teste; t28: Teste };
const VERSAO: Record<number, Versao> = { 1: "facil", 2: "padrao", 3: "dificil" };

export function Area({ token, id, nivelInicial, joelhoInicial, arquivos, dados, suporte }: { token: string; id: string; nivelInicial: Nivel | 0; joelhoInicial: boolean; arquivos: { id: string; nome: string }[]; dados: Dados | null; suporte: string }) {
  const chave = `dpv:area:${id}`;
  const [e, setE] = useState<Estado>({ feitos: [], nivel: nivelInicial, joelho: joelhoInicial, t1: {}, t28: {} });
  const [pronto, setPronto] = useState(false), [aba, setAba] = useState<"hoje" | "dias" | "teste" | "material">(dados ? "hoje" : "material");
  const [escolhido, setEscolhido] = useState<number | null>(null), [timer, setTimer] = useState<{ passos: Passo[]; dia: number } | null>(null);
  useEffect(() => { try { const s = localStorage.getItem(chave); if (s) setE((x) => ({ ...x, ...JSON.parse(s) })); } catch {} setPronto(true); }, [chave]);
  useEffect(() => { if (pronto) try { localStorage.setItem(chave, JSON.stringify(e)); } catch {} }, [e, pronto, chave]);

  const atual = useMemo(() => { for (let d = 1; d <= 28; d++) if (!e.feitos.includes(d)) return d; return 28; }, [e.feitos]);
  const marcar = useCallback((d: number, v: boolean) => setE((x) => ({ ...x, feitos: v ? [...new Set([...x.feitos, d])] : x.feitos.filter((y) => y !== d) })), []);
  const url = (a: string) => `/api/pdf?token=${encodeURIComponent(token)}&arquivo=${a}&nivel=${e.nivel || 1}&joelho=${e.joelho ? 1 : 0}`;

  if (!pronto) return <main className="cx venda"><p>Abrindo o seu desafio…</p></main>;
  if (dados && !e.nivel) return <main className="cx venda"><h1>Escolha o seu nível</h1><p className="sub">Você pode trocar quando quiser.</p>
    <div className="opcoes">{([1, 2, 3] as Nivel[]).map((n) => <button key={n} onClick={() => setE({ ...e, nivel: n })}><b>{dados.niveis[n].nome}</b><small>{dados.niveis[n].resumo}</small></button>)}</div>
    <label className="chave"><input type="checkbox" checked={e.joelho} onChange={(x) => setE({ ...e, joelho: x.target.checked })} /> Sinto dor no joelho ao agachar. Quero a versão sem agachamento profundo.</label></main>;
  if (timer) return <Timer passos={timer.passos} aoSair={() => setTimer(null)} aoTerminar={() => { marcar(timer.dia, true); }} />;

  const n = e.nivel || 1, d = dados?.niveis[n].dias[(escolhido ?? atual) - 1];
  const ex = (i: string) => dados!.exercicios.find((x) => x.id === i)!;
  const al = (i: string) => dados!.along.find((x) => x.id === i)!;
  const pAq = (ids: string[], seg?: number): Passo[] => ids.map((i) => { const a = dados!.aquec.find((x) => x.id === i)!; return { fase: "Aquecimento", nome: a.nome, seg: seg ?? a.segundos, id: a.id, texto: a.passos[0] }; });
  const pAl = (ids: string[], seg: number): Passo[] => ids.map((i) => { const a = al(i); return { fase: "Alongamento", nome: a.nome, seg, id: i, texto: e.joelho ? a.joelho : a.passos[1], lados: a.lados }; });
  const pCirc = (ids: string[], t: number, p: number): Passo[] => ids.flatMap((i, k) => { const x = ex(i); return [{ fase: `Bloco ${k + 1} de ${ids.length}`, nome: x.nome, seg: t, id: i, texto: x[VERSAO[n]], lados: x.lados }, { fase: "Pausa", nome: k + 1 < ids.length ? `Próximo: ${ex(ids[k + 1]).nome}` : "Circuito feito", seg: p, id: ids[k + 1] ?? i, texto: "Respire e solte os braços.", pausa: true }]; });
  const circ = (x: Dia) => (e.joelho ? x.circuitoJoelho : x.circuito);
  const passosDia = (x: Dia): Passo[] => x.tipo === "descanso" ? pAl(x.alongamento, x.segundosPorAlongamento) : [...pAq(x.aquecimento), ...(x.tipo === "treino" ? pCirc(circ(x), x.trabalho, x.descanso) : []), ...pAl(x.alongamento, 30)];
  const mini = (m: Mini): Passo[] => [...pAq(dados!.bonus.treino5.aquecimento, 30), ...pCirc(e.joelho ? m.joelho : m.circuito, 45, 15), { fase: "Volta à calma", nome: "Respiração", seg: 30, id: "bracos-cima", texto: dados!.bonus.treino5.fim }];
  const feito = !!d && e.feitos.includes(d.dia);

  return <><header className="area-topo"><div className="cx"><p className="marca">Desafio Pernas de Verão</p>
    {dados && <><p className="area-prog"><b>{e.feitos.length}</b> de 28 dias feitos</p><div className="trilha" aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <i key={i} className={e.feitos.includes(i + 1) ? "on" : i + 1 === atual ? "at" : ""} />)}</div></>}</div></header>
    <nav className="abas cx" aria-label="Seções">{([["hoje", "Treino"], ["dias", "28 dias"], ["teste", "Teste"], ["material", "Material"]] as const).filter(([k]) => dados || k === "material").map(([k, t]) => <button key={k} aria-current={aba === k ? "page" : undefined} onClick={() => { setAba(k); if (k === "hoje") setEscolhido(null); }}>{t}</button>)}</nav>
    <main className="cx area">
      {aba === "hoje" && d && <>
        <h1>Dia {d.dia} <small>{d.tipo === "treino" ? `Semana ${d.semana}, ${d.tema.toLowerCase()}` : d.titulo}</small></h1>
        <p className="nota">{d.dica}</p>
        {(d.comTeste || d.tipo === "teste") && <p><button className="btn claro" onClick={() => setAba("teste")}>{d.comTeste ? "Fazer o teste do dia 1 antes" : "Abrir o teste do dia 28"}</button></p>}
        <button className="btn" onClick={() => setTimer({ passos: passosDia(d), dia: d.dia })}>{d.tipo === "treino" ? "Iniciar treino de 10 minutos" : d.tipo === "descanso" ? "Iniciar alongamento" : "Aquecer e alongar"}</button>
        <label className="chave"><input type="checkbox" checked={feito} onChange={(x) => marcar(d.dia, x.target.checked)} /> Dia concluído</label>
        {d.tipo === "treino" && <><h2>Circuito</h2><p className="apoio">7 blocos de {d.trabalho} s de trabalho e {d.descanso} s de pausa.</p>
          <ol className="exs">{circ(d).map((i, k) => { const x = ex(i); return <li key={k}><Boneco id={i} nome={x.nome} /><div><h3>{x.nome}</h3><p>{x[VERSAO[n]]}</p><details><summary>Como fazer</summary><ol>{x.passos.map((p) => <li key={p}>{p}</li>)}</ol><p><b>Evite:</b> {x.erro}</p>{x.lados && <p>Troque de lado na metade do tempo.</p>}{e.joelho && <p><b>Joelho:</b> {x.joelho.nota}</p>}</details></div></li>; })}</ol></>}
        {d.tipo === "descanso" && <ol className="exs">{d.alongamento.map((i) => { const x = al(i); return <li key={i}><Boneco id={i} nome={x.nome} /><div><h3>{x.nome}</h3><p>{x.passos.join(" ")}</p>{e.joelho && <p><b>Joelho:</b> {x.joelho}</p>}</div></li>; })}</ol>}
        {d.tipo !== "descanso" && <><h2>Sem tempo hoje?</h2><p className="apoio">O treino de 5 minutos também conta.</p><div className="mini">{dados!.bonus.treino5.versoes.map((m) => <button key={m.nome} onClick={() => setTimer({ passos: mini(m), dia: d.dia })}><b>{m.nome}</b><small>{m.quando}</small></button>)}</div></>}
      </>}
      {aba === "dias" && dados && <><h1>28 dias</h1>{[1, 2, 3, 4].map((s) => <section key={s}><h2>Semana {s}, {dados.niveis[n].dias[(s - 1) * 7].tema.toLowerCase()}</h2><div className="cal">{dados.niveis[n].dias.filter((x) => x.semana === s).map((x) => <button key={x.dia} className={`${e.feitos.includes(x.dia) ? "on" : ""} ${x.dia === atual ? "at" : ""}`} onClick={() => { setEscolhido(x.dia); setAba("hoje"); window.scrollTo({ top: 0 }); }} aria-label={`Dia ${x.dia}, ${x.tipo}${e.feitos.includes(x.dia) ? ", feito" : ""}`}><b>{x.dia}</b><small>{x.tipo}</small></button>)}</div></section>)}
        <h2>Ajustar o plano</h2><div className="mini">{([1, 2, 3] as Nivel[]).map((k) => <button key={k} aria-pressed={n === k} onClick={() => setE({ ...e, nivel: k })}><b>{dados.niveis[k].nome}</b><small>{dados.niveis[k].resumo}</small></button>)}</div>
        <label className="chave"><input type="checkbox" checked={e.joelho} onChange={(x) => setE({ ...e, joelho: x.target.checked })} /> Versão sem agachamento profundo</label></>}
      {aba === "teste" && dados && <Testes e={e} mudar={(q, v) => setE((x) => ({ ...x, [q]: { ...x[q], ...v } }))} />}
      {aba === "material" && <><h1>Material</h1><ul className="baixar">{arquivos.map((a) => <li key={a.id}><span>{a.nome}</span><a className="btn claro" href={url(a.id)}>Baixar PDF</a></li>)}</ul>{dados && <p className="miudo">O plano baixa no seu nível atual (Nível {n}{e.joelho ? ", sem agachamento profundo" : ""}).</p>}</>}
      <p className="miudo rodape-area">O progresso fica salvo neste aparelho. Suporte: {suporte}. Não substitui avaliação de profissional de educação física ou médica. Pare se sentir dor, tontura ou falta de ar.</p>
    </main></>;
}

function Cronometro({ regressivo }: { regressivo?: number }) {
  const [ini, setIni] = useState<number | null>(null), [ms, setMs] = useState(0);
  useEffect(() => { if (ini === null) return; const t = setInterval(() => { const p = Date.now() - ini; if (regressivo && p >= regressivo * 1000) { setMs(regressivo * 1000); setIni(null); navigator.vibrate?.(400); } else setMs(p); }, 100); return () => clearInterval(t); }, [ini, regressivo]);
  const s = Math.floor(ms / 1000);
  return <div className="crono"><output>{regressivo ? regressivo - s : s} s</output><button className="btn claro" onClick={() => { if (ini === null) { setMs(0); setIni(Date.now()); } else setIni(null); }}>{ini === null ? "Iniciar" : "Parar"}</button></div>;
}
function Testes({ e, mudar }: { e: Estado; mudar: (q: "t1" | "t28", v: Teste) => void }) {
  const itens: { k: keyof Teste; t: string; como: string; u: string; reg?: number }[] = [
    { k: "agacha", t: e.joelho ? "Sentar e levantar em 60 segundos" : "Agachamentos em 60 segundos", como: e.joelho ? "Use uma cadeira alta e firme. Conte quantas vezes levanta. Pule este teste se doer." : "Conte só os que fizer com boa técnica.", u: "repetições", reg: 60 },
    { k: "ponte", t: "Ponte isométrica", como: "Segure o quadril no alto. Pare quando ele começar a descer.", u: "segundos" },
    { k: "parede", t: "Isometria na parede", como: e.joelho ? "Fique bem alta, com os joelhos pouco dobrados. Pule este teste se doer." : "Costas na parede, na mesma altura nos dois testes. Pare quando perder a posição.", u: "segundos" },
  ];
  return <><h1>Teste de constância</h1><p className="apoio">Faça no dia 1 e no dia 28, no mesmo horário e com o mesmo calçado. Compare só com você.</p>
    {itens.map((i) => { const a = Number(e.t1[i.k]), b = Number(e.t28[i.k]), dif = e.t1[i.k] && e.t28[i.k] ? b - a : null;
      return <section key={i.k} className="teste"><h2>{i.t}</h2><p>{i.como}</p><Cronometro regressivo={i.reg} />
        <div className="campos">{(["t1", "t28"] as const).map((q) => <label key={q}>{q === "t1" ? "Dia 1" : "Dia 28"} ({i.u})<input inputMode="numeric" value={e[q][i.k] ?? ""} onChange={(x) => mudar(q, { [i.k]: x.target.value.replace(/\D/g, "").slice(0, 4) })} /></label>)}</div>
        {dif !== null && <p className="nota">{dif > 0 ? `${dif} ${i.u} a mais que no dia 1.` : dif === 0 ? "Igual ao dia 1." : "Abaixo do dia 1. Sono, cansaço e horário mudam o teste. Repita em outro dia."}</p>}</section>; })}</>;
}

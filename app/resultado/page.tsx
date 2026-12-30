import type { Metadata } from "next";
import planos from "../../data/planos.json";
import exercicios from "../../data/exercicios.json";
import depoimentos from "../../data/depoimentos.json";
import { lerNivel } from "../../lib/quiz.ts";
import { OFERTA, reais } from "../../lib/config.ts";
import { BotaoComprar, PreviaDia1, ProvedorResultado, SuasRespostas } from "../../components/Resultado.tsx";
import { Imagem } from "../../components/Imagem.tsx";
import { Rodape } from "../../components/Rodape.tsx";
import { Contagem } from "../../components/Contagem.tsx";
export const metadata: Metadata = { title: "O seu Desafio Pernas de Verão está pronto", robots: { index: false } };

const FAQ = [
  ["Precisa de equipamento?", "Não."],
  ["E se eu tiver dor no joelho?", "Há versões sem agachamento profundo. Com dor forte, procure um profissional."],
  ["Em quanto tempo vejo resultado?", "Cada corpo responde de um jeito. O desafio mede a sua evolução em força e constância no dia 28."],
  ["Como recebo?", "Por e-mail, na hora."],
  ["Tem treino pesado todo dia?", "Não. São 20 treinos, 7 dias de descanso com alongamento e, no dia 28, o teste final."],
  ["Por quanto tempo tenho acesso?", "O plano em PDF é seu. A página com o timer abre pelo link do seu e-mail, no celular ou no computador."],
];
const BONUS = [
  ["bonus-treino-5min", "Treino de 5 minutos", "Para os dias sem tempo."],
  ["bonus-calendario", "Calendário dos 28 dias", "Para a geladeira. Marcou, continuou."],
  ["bonus-motivacao", "Playlist e roteiro de motivação", "“Carnaval em 6 semanas”, para quando faltar ânimo."],
];
export default async function Resultado({ searchParams }: { searchParams: Promise<{ nivel?: string }> }) {
  const nivel = lerNivel((await searchParams).nivel), dia1 = planos.niveis[nivel].dias[0];
  const versao = ({ 1: "facil", 2: "padrao", 3: "dificil" } as const)[nivel];
  const pegar = (ids: string[]) => [...new Set(ids)].slice(0, 5).map((id) => { const e = exercicios.find((x) => x.id === id)!; return { id, nome: e.nome, dose: `${dia1.trabalho} s de trabalho, ${dia1.descanso} s de pausa. ${e[versao]}` }; });
  return <ProvedorResultado nivel={nivel}><main>
    <header className="topo"><div className="cx">
      <p className="marca">Desafio Pernas de Verão</p>
      <h1>O seu Desafio Pernas de Verão está pronto: Nível&nbsp;{nivel}, 10 minutos por dia.</h1>
      <p className="sub">28 dias de treino na sala, sem equipamento, para pernas e glúteos mais fortes. Começa hoje.</p>
      <BotaoComprar /><p className="junto">{reais(OFERTA.preco)}, pagamento único. Garantia de {OFERTA.garantiaDias} dias.</p>
      <Contagem />
    </div></header>

    <section className="cx bloco"><h2>O seu dia 1</h2><p className="apoio">{planos.niveis[nivel].resumo} Aquecimento de 2 minutos, circuito de 7 e alongamento de 1.</p>
      <PreviaDia1 normal={pegar(dia1.circuito!)} joelho={pegar(dia1.circuitoJoelho!)} /></section>
    <SuasRespostas />

    <section className="faixa"><div className="cx duas"><div><h2>O que você recebe</h2><ul className="lista">
      <li>Plano de 28 dias no seu nível</li><li>Timer de treino</li><li>Teste do dia 1 e do dia 28</li><li>7 alongamentos</li></ul></div>
      <Imagem nome="mockup-produto" alt="Plano no celular, no tablet e impresso" w={1600} h={1200} /></div>
      <div className="cx"><h3 className="tit3">E mais três bônus</h3><ul className="bonus">{BONUS.map(([img, t, d]) => <li key={img}><Imagem nome={img} alt="" w={600} h={600} /><div><h4>{t}</h4><p>{d}</p></div></li>)}</ul></div></section>

    <section className="cx bloco"><h2>Como são as 4 semanas</h2><Imagem nome="secao-semanas" alt="Boneco 3D em quatro exercícios, um por semana" w={1600} h={700} /><dl className="semanas">
      <div><dt>Semana 1<b>Ativação</b></dt><dd>Agachamento livre, ponte de glúteo, abdução deitada, panturrilha e prancha.</dd></div>
      <div><dt>Semana 2<b>Força</b></dt><dd>Agachamento sumô, afundo para trás, ponte unilateral, coice e isometria na parede.</dd></div>
      <div><dt>Semana 3<b>Resistência</b></dt><dd>Circuitos de 40 segundos de trabalho e 20 de pausa.</dd></div>
      <div><dt>Semana 4<b>Desafio</b></dt><dd>Os mesmos exercícios com mais tempo, e o teste final.</dd></div></dl><p className="miudo">Na versão para quem sente o joelho, agachamentos profundos e afundos são trocados por outros exercícios.</p></section>

    <section className="cx bloco estreito"><h2>Para quem não é</h2><p>Quem tem lesão em tratamento. Procure um profissional antes.</p></section>

    <section className="cx bloco"><h2>Quem já fez</h2><div className="depos">{(depoimentos as { texto: string; nome: string }[]).length
      ? (depoimentos as { texto: string; nome: string }[]).map((d, i) => <blockquote key={i}><p>{d.texto}</p><cite>{d.nome}</cite></blockquote>)
      : [1, 2, 3].map((i) => <div key={i} className="ph depo"><span>[DEPOIMENTO REAL]<br />data/depoimentos.json</span></div>)}</div></section>

    <section id="oferta" className="cx"><div className="oferta">
      <h2>Desafio Pernas de Verão</h2><p>Plano de 28 dias, timer, testes, 7 alongamentos e os 3 bônus.</p>
      <p className="preco">{OFERTA.precoDe && <s><span className="sr">De </span>{reais(OFERTA.precoDe)}</s>}<strong>{reais(OFERTA.preco)}</strong><span>pagamento único</span></p>
      <BotaoComprar />
      <p className="garantia"><strong>Garantia de {OFERTA.garantiaDias} dias.</strong> Se não for para você, peça o dinheiro de volta por e-mail dentro do prazo.</p></div></section>

    <section className="cx bloco estreito"><h2>Perguntas frequentes</h2><div className="faq">{FAQ.map(([p, r]) => <details key={p}><summary>{p}</summary><p>{r}</p></details>)}</div>
      <BotaoComprar /><p className="miudo">Não substitui avaliação de profissional de educação física ou médica.</p></section>
  </main><Rodape /><div className="fixo"><span><b>{reais(OFERTA.preco)}</b> único</span><BotaoComprar texto="COMEÇAR HOJE" /></div></ProvedorResultado>;
}

export type Opcao = { v: string; t: string };
export type Pergunta = { id: string; titulo: string; apoio?: string; opcoes: Opcao[] };
export const PERGUNTAS: Pergunta[] = [
  { id: "idade", titulo: "Qual a sua idade?", opcoes: [{ v: "18-29", t: "18 a 29" }, { v: "30-39", t: "30 a 39" }, { v: "40-49", t: "40 a 49" }, { v: "50", t: "50 ou mais" }] },
  { id: "foco", titulo: "Qual o seu foco?", opcoes: [{ v: "pernas", t: "Pernas mais firmes" }, { v: "gluteos", t: "Glúteos mais fortes" }, { v: "postura", t: "Postura" }, { v: "tudo", t: "Tudo junto" }] },
  { id: "frequencia", titulo: "Com que frequência você se exercita hoje?", opcoes: [{ v: "0", t: "Nunca" }, { v: "1", t: "1 a 2 vezes por semana" }, { v: "2", t: "3 vezes ou mais" }] },
  { id: "agachamentos", titulo: "Quantos agachamentos você faz sem parar?", apoio: "Se não souber, escolha o seu melhor palpite.", opcoes: [{ v: "0", t: "Menos de 10" }, { v: "1", t: "10 a 20" }, { v: "2", t: "Mais de 20" }] },
  { id: "joelho", titulo: "Você sente dor no joelho ao agachar?", apoio: "Usamos só para trocar exercícios. A resposta fica no seu aparelho e no seu acesso.", opcoes: [{ v: "sim", t: "Sim" }, { v: "asvezes", t: "Às vezes" }, { v: "nao", t: "Não" }] },
  { id: "tempo", titulo: "Quanto tempo você tem por dia?", opcoes: [{ v: "5", t: "5 minutos" }, { v: "10", t: "10 minutos" }, { v: "15", t: "15 minutos" }] },
  { id: "local", titulo: "Onde vai treinar?", opcoes: [{ v: "sala", t: "Sala" }, { v: "quarto", t: "Quarto" }, { v: "quintal", t: "Quintal" }] },
  { id: "motivo", titulo: "Qual a sua data de motivação?", opcoes: [{ v: "carnaval", t: "Carnaval" }, { v: "viagem", t: "Viagem de férias" }, { v: "aniversario", t: "Aniversário" }, { v: "comecar", t: "Só quero começar" }] },
];
export type Respostas = Record<string, string>;
export type Nivel = 1 | 2 | 3;

/** Soma das perguntas 3 e 4: 0-1 → Nível 1; 2-3 → Nível 2; 4 → Nível 3. */
export function calcularNivel(r: Respostas): Nivel {
  const s = Number(r.frequencia ?? 0) + Number(r.agachamentos ?? 0);
  return s <= 1 ? 1 : s <= 3 ? 2 : 3;
}
/** "Às vezes" também recebe a versão sem agachamento profundo, por segurança. */
export const temDorJoelho = (r: Respostas) => r.joelho === "sim" || r.joelho === "asvezes";

/** Código neutro que viaja na URL do checkout e volta no webhook. Ex.: dpv2b10 */
export const codigoQuiz = (nivel: Nivel, joelho: boolean, tempo: string) => `dpv${nivel}${joelho ? "b" : "a"}${["5", "10", "15"].includes(tempo) ? tempo : "10"}`;
export function lerCodigoQuiz(txt: string): { nivel: Nivel; joelho: boolean } | null {
  const m = /dpv([123])([ab])(?:5|10|15)(?!\d)/.exec(txt);
  return m ? { nivel: Number(m[1]) as Nivel, joelho: m[2] === "b" } : null;
}
export const lerNivel = (v: unknown): Nivel => (v === "2" || v === 2 ? 2 : v === "3" || v === 3 ? 3 : 1);
export const CHAVE_QUIZ = "dpv:quiz";

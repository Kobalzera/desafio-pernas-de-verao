// Gera data/planos.json e data/planos-extras.json a partir da base de exercícios.
// Atenção: rodar de novo sobrescreve edições manuais nesses dois arquivos.
import fs from "node:fs";
const ler = (f) => JSON.parse(fs.readFileSync(new URL(`../data/${f}`, import.meta.url)));
const ex = Object.fromEntries(ler("exercicios.json").map((e) => [e.id, e]));
const extras = ler("exercicios-extras.json");

const NIVEIS = {
  1: { nome: "Nível 1", versao: "facil", resumo: "Para quem está começando ou voltando. Mais pausa e versões com apoio.", tempo: [[30, 30], [35, 25], [40, 20], [45, 15]] },
  2: { nome: "Nível 2", versao: "padrao", resumo: "Para quem já se movimenta um pouco. Versão completa dos exercícios.", tempo: [[35, 25], [40, 20], [40, 20], [45, 15]] },
  3: { nome: "Nível 3", versao: "dificil", resumo: "Para quem treina com frequência. Pausas menores e versões mais intensas.", tempo: [[40, 20], [40, 20], [40, 20], [50, 10]] },
};
const SEMANAS = ["Ativação", "Força", "Resistência", "Desafio"];
// 5 treinos por semana (dias 1, 2, 3, 5 e 6), 7 blocos de 1 minuto cada.
const CIRCUITOS = [
  [
    "agachamento-livre ponte-gluteo abducao-deitada panturrilha prancha ponte-gluteo agachamento-livre",
    "ponte-gluteo agachamento-cadeira abducao-deitada panturrilha perdigueiro ponte-gluteo prancha",
    "agachamento-livre abducao-deitada ponte-gluteo ostra panturrilha agachamento-livre prancha",
    "bom-dia ponte-gluteo panturrilha agachamento-livre abducao-deitada inseto-morto prancha",
    "agachamento-livre ponte-gluteo panturrilha agachamento-cadeira abducao-deitada extensao-lombar prancha",
  ],
  [
    "agachamento-sumo ponte-unilateral afundo-tras coice isometria-parede ponte-unilateral prancha",
    "afundo-tras coice agachamento-sumo abducao-em-pe ponte-unilateral isometria-parede perdigueiro",
    "agachamento-sumo ponte-unilateral coice panturrilha-sumo afundo-tras aducao-deitada isometria-parede",
    "isometria-parede afundo-tras ponte-unilateral agachamento-sumo coice extensao-em-pe prancha-lateral",
    "afundo-tras agachamento-sumo ponte-unilateral coice isometria-parede bom-dia extensao-lombar",
  ],
  [
    "agachamento-pausa afundo-alternado fire-hydrant ponte-marcha agachamento-pausa panturrilha prancha",
    "afundo-alternado ponte-abertura agachamento-curto fire-hydrant passada-lateral ponte-isometrica perdigueiro",
    "agachamento-pausa fire-hydrant afundo-alternado aviao ponte-marcha panturrilha-sumo inseto-morto",
    "passada-lateral ponte-abertura agachamento-pausa coice afundo-alternado fire-hydrant prancha-lateral",
    "afundo-alternado agachamento-curto fire-hydrant ponte-isometrica agachamento-pausa aviao prancha",
  ],
  [
    "agachamento-livre afundo-tras ponte-unilateral fire-hydrant isometria-parede agachamento-pausa prancha",
    "agachamento-sumo ponte-marcha afundo-alternado coice panturrilha abducao-deitada prancha-lateral",
    "agachamento-pausa passada-lateral ponte-unilateral fire-hydrant agachamento-curto ponte-abertura perdigueiro",
    "afundo-alternado agachamento-sumo ponte-gluteo aviao isometria-parede coice prancha",
    "agachamento-livre ponte-unilateral afundo-tras panturrilha-sumo fire-hydrant agachamento-pausa inseto-morto",
  ],
].map((s) => s.map((c) => c.split(" ")));
const ALONGA = [
  ["along-quadriceps", "along-lombar"], ["along-figura4", "along-panturrilha"], ["along-posterior", "along-borboleta"],
  ["along-flexor", "along-lombar"], ["along-figura4", "along-quadriceps"],
];
const TODOS_ALONG = ler("alongamentos.json").map((a) => a.id);
const AQUEC = [["marcha", "circulo-quadril", "balanco-perna", "bracos-cima"], ["marcha", "bracos-cima", "circulo-quadril", "balanco-perna"], ["bracos-cima", "marcha", "balanco-perna", "circulo-quadril"]];
const DICAS = [
  "Faça o teste antes do treino. Hoje reserve uns 15 minutos.", "Dor muscular leve no dia seguinte é comum. Dor em articulação é sinal para parar.", "Deixe o tapete no lugar do treino. Um passo a menos amanhã.", "Descanso também conta. Alongue sem pressa.", "Conte 1 segundo parada no alto da ponte.", "Se errar a ordem, siga assim mesmo.", "Primeira semana fechada. Marque no calendário da geladeira.",
  "Semana nova, exercícios novos. Leia as instruções antes de ligar o timer.", "No afundo, passo longo. É ele que protege o joelho.", "Respire na parte difícil. Prender o ar cansa mais.", "Aproveite para beber água e deixar a roupa de amanhã separada.", "Se o tempo apertar, faça o treino de 5 minutos. O dia conta.", "Na parede, desça só até onde consegue respirar bem.", "Metade do desafio. Olhe quantos dias você já marcou.",
  "40 segundos de trabalho, 20 de pausa. Comece mais devagar do que acha que precisa.", "Qualidade antes de velocidade.", "No avião, olhe para um ponto fixo no chão.", "Muita gente para nesta semana. Alongar hoje já é continuar.", "Fire hydrant: abra só até onde o quadril não gira.", "Convide alguém da casa para fazer junto.", "Três semanas. Amanhã começa a última.",
  "Mais tempo de trabalho, menos pausa. Use a versão mais fácil quando precisar.", "Compare com a semana 1: o mesmo exercício já é outro.", "Mantenha o ritmo até o último bloco.", "Alongue com calma e durma bem hoje.", "Penúltimo treino. Capriche na técnica.", "Último circuito. Amanhã é dia de teste.", "Refaça o teste do dia 1, nas mesmas condições, e compare só com você.",
];
// Substituto quando a troca repetiria o exercício vizinho.
const RESERVA_JOELHO = ["ponte-gluteo", "abducao-em-pe", "extensao-em-pe", "abducao-deitada", "ponte-marcha", "ostra"];
function versaoJoelho(circ) {
  const out = [];
  for (const id of circ) {
    let novo = ex[id].joelho.troca ?? id;
    if (out.filter((x) => x === novo).length >= 2 || out.at(-1) === novo) novo = RESERVA_JOELHO.find((r) => !out.includes(r)) ?? novo;
    out.push(novo);
  }
  return out;
}
const niveis = {};
for (const [n, cfg] of Object.entries(NIVEIS)) {
  const dias = [];
  for (let d = 1; d <= 28; d++) {
    const s = Math.floor((d - 1) / 7), ds = (d - 1) % 7;
    const base = { dia: d, semana: s + 1, tema: SEMANAS[s], dica: DICAS[d - 1] };
    if (d === 28) { dias.push({ ...base, tipo: "teste", titulo: "Teste final", aquecimento: AQUEC[0], alongamento: ["along-quadriceps", "along-lombar"] }); continue; }
    if (ds === 3 || ds === 6) { dias.push({ ...base, tipo: "descanso", titulo: "Descanso com alongamento", segundosPorAlongamento: 80, alongamento: TODOS_ALONG }); continue; }
    const i = ds < 3 ? ds : ds - 1;
    const [trabalho, descanso] = cfg.tempo[s];
    dias.push({ ...base, tipo: "treino", titulo: `${SEMANAS[s]}, treino ${i + 1}`, comTeste: d === 1, trabalho, descanso, versao: cfg.versao, aquecimento: AQUEC[d % 3], circuito: CIRCUITOS[s][i], circuitoJoelho: versaoJoelho(CIRCUITOS[s][i]), alongamento: ALONGA[i] });
  }
  niveis[n] = { nome: cfg.nome, resumo: cfg.resumo, dias };
}
fs.writeFileSync(new URL("../data/planos.json", import.meta.url), JSON.stringify({ aviso: "Rascunho: revisar com profissional de educação física (CREF) antes de vender.", niveis }, null, 1));

// ---------- Extras (order bumps, upsell e downsell) ----------
const roda = (lista, inicio, n) => Array.from({ length: n }, (_, i) => lista[(inicio + i) % lista.length]);
const plano = (dias, tempos, montar, opc = {}) => Array.from({ length: dias }, (_, k) => {
  const s = Math.floor(k / 7), ds = k % 7;
  const r = { dia: k + 1, semana: s + 1 };
  if (ds === 6 || (ds === 3 && !opc.umDescanso)) return { ...r, tipo: "descanso", titulo: "Descanso com alongamento" };
  const [trabalho, descanso] = tempos[Math.min(s, tempos.length - 1)];
  const m = montar(s, ds);
  return { ...r, tipo: "treino", titulo: m.titulo, trabalho, descanso, circuito: m.circuito };
});
const core = ["inseto-morto", "abdominal-curto", "prancha", "toque-calcanhar", "nadador", "prancha-lateral", "perdigueiro", "toque-ombro", "extensao-lombar", "escalador-lento", "anjo-parede"];
const band = extras.filter((e) => e.linha === "band").map((e) => e.id);
const braco = extras.filter((e) => e.linha === "bracos").map((e) => e.id);
const pernas = ["agachamento-livre", "ponte-unilateral", "afundo-tras", "fire-hydrant", "agachamento-sumo", "ponte-marcha", "passada-lateral", "coice", "agachamento-pausa", "aviao", "afundo-alternado", "ponte-abertura"];
const T4 = [[30, 30], [35, 25], [40, 20], [45, 15]];
const verao = plano(56, [[35, 25], [35, 25], [40, 20], [40, 20], [40, 20], [45, 15], [45, 15], [50, 10]], (s, ds) => {
  const tipos = ["Pernas", "Braços", "Core", null, "Pernas e braços", "Corpo todo"];
  const t = tipos[ds], k = s * 3 + ds;
  const circuito = t === "Pernas" ? roda(pernas, k, 7) : t === "Braços" ? roda(braco, k, 7) : t === "Core" ? roda(core, k, 7)
    : t === "Pernas e braços" ? [0, 1, 2, 3, 4, 5, 6].map((i) => (i % 2 ? braco[(k + i) % braco.length] : pernas[(k + i) % pernas.length]))
    : [pernas[k % 12], braco[k % 8], core[k % 11], pernas[(k + 5) % 12], braco[(k + 3) % 8], core[(k + 4) % 11], pernas[(k + 8) % 12]];
  return { titulo: t, circuito };
});
const EXTRAS = {
  "abdomen-postura": { titulo: "Abdômen e postura em 7 minutos", dias: plano(28, T4, (s, ds) => ({ titulo: ds % 2 ? "Postura" : "Abdômen", circuito: ["gato-vaca", ...roda(core, s * 4 + ds * 2, 5), "inclinacao-pelvica"] })), aquecimento: false, material: "Nenhum equipamento." },
  "mini-band": { titulo: "Treino com mini band por 28 dias", dias: plano(28, T4, (s, ds) => ({ titulo: ["Glúteos", "Pernas", "Glúteos e costas", "", "Pernas", "Circuito completo"][ds], circuito: roda(band, s * 3 + ds, 7) })), aquecimento: true, material: "Um elástico circular (mini band), leve ou médio." },
  "verao-completo": { titulo: "Verão Completo: mais 8 semanas", dias: verao, aquecimento: true, material: "Duas garrafas de água de 500 ml e uma cadeira firme." },
  "proximas-4-semanas": { titulo: "As próximas 4 semanas", dias: verao.slice(0, 28), aquecimento: true, material: "Duas garrafas de água de 500 ml e uma cadeira firme." },
};
fs.writeFileSync(new URL("../data/planos-extras.json", import.meta.url), JSON.stringify(EXTRAS, null, 1));

// Checagens
const ids = new Set([...Object.keys(ex), ...extras.map((e) => e.id)]);
const usados = new Set();
for (const n of Object.values(niveis)) for (const d of n.dias) if (d.circuito) {
  for (const c of [d.circuito, d.circuitoJoelho]) { if (c.length !== 7) throw Error(`dia ${d.dia}: ${c.length} blocos`); c.forEach((i, k) => { if (!ids.has(i)) throw Error(i); if (c[k - 1] === i) throw Error(`repetido em seguida: dia ${d.dia} ${i}`); usados.add(i); }); }
  if (d.trabalho + d.descanso !== 60) throw Error("tempo");
  for (const i of d.circuitoJoelho) if (ex[i].joelho.troca) throw Error(`joelho: ${i}`);
}
for (const p of Object.values(EXTRAS)) for (const d of p.dias) d.circuito?.forEach((i, k) => { if (!ids.has(i) || d.circuito[k - 1] === i) throw Error(`${p.titulo} ${d.dia} ${i}`); });
console.log("Planos ok. Exercícios usados:", usados.size, "de", Object.keys(ex).length, [...Object.keys(ex)].filter((i) => !usados.has(i)));

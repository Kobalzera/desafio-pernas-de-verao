// Boneco articulado em SVG: placeholder dos GIFs 3D.
// Ângulos em graus: 0 = direita, 90 = para baixo, 180 = esquerda, 270 = para cima.
// Perna: [coxa, canela, pé, escalaCoxa?, escalaCanela?]. Braço: [braço, antebraço, escala?].
type Perna = [number, number, number, number?, number?];
type Braco = [number, number, number?];
type Pose = { t: number; c?: number; b1: Braco; b2: Braco; p1: Perna; p2: Perna };
type Prop = "parede" | "cadeira" | "paredeDir" | "elastico" | "garrafas";
type Cena = { a: Pose; b: Pose; frente?: boolean; prop?: Prop; ancora?: "pe" | "pe2" | "ombro" | "mao" | "joelho" | "quadril" };

const L = { t: 46, ub: 23, fb: 21, cx: 37, cn: 35, pe: 11, cab: 19 };
export const LARGURA = 240, ALTURA = 180, CHAO = 162;

const p = (t: number, b1: Braco, b2: Braco, p1: Perna, p2: Perna, c?: number): Pose => ({ t, b1, b2, p1, p2, c });
const PE = 0;
const emPe = p(-90, [92, 84], [88, 80], [90, 90, PE], [90, 90, PE]);
const agacha = p(-58, [-5, -5], [-2, -2], [18, 112, PE], [18, 112, PE]);
const meio = p(-70, [0, 0], [3, 3], [45, 108, PE], [45, 108, PE]);
const ponteBaixo = p(180, [3, 0], [3, 0], [-65, 82, PE], [-65, 82, PE]);
const ponteAlto = p(146, [35, 0], [35, 0], [-12, 90, PE], [-12, 90, PE], 180);
const quatro = p(-7, [90, 90], [90, 90], [90, 180, 180], [90, 180, 180], 5);
const pranchaAlta = p(-18, [90, 90], [90, 90], [156, 156, 90], [156, 156, 90], -8);
const pranchaBaixa = p(-12, [90, 0], [90, 0], [168, 168, 90], [168, 168, 90], -4);
const ladoBase = p(180, [190, 190], [20, 60], [0, 0, -30], [0, 0, -30], 172);
const frentePe = p(-90, [65, 95], [115, 85], [84, 90, 20], [96, 90, 160]);
const paredeInclinada = p(-78, [5, 0], [5, 0], [100, 100, PE], [100, 100, PE]);
const paredeDobrada = p(-66, [55, -45], [55, -45], [112, 112, PE], [112, 112, PE]);
const mesaCostas = p(180, [-90, -90], [-90, -90], [-90, 0, -60], [-90, 0, -60]);
const bruços = p(0, [172, 178], [172, 178], [180, 180, 170], [180, 180, 170]);

export const CENAS: Record<string, Cena> = {
  "agachamento-livre": { a: emPe, b: agacha, ancora: "pe" },
  "ponte-gluteo": { a: ponteBaixo, b: ponteAlto, ancora: "ombro" },
  "abducao-deitada": { a: ladoBase, b: { ...ladoBase, p1: [-36, -36, -60] }, ancora: "ombro" },
  panturrilha: { a: { ...emPe, b1: [20, -30], b2: [20, -30] }, b: { ...emPe, b1: [20, -30], b2: [20, -30], p1: [90, 90, 62], p2: [90, 90, 62] }, ancora: "pe", prop: "paredeDir" },
  prancha: { a: pranchaBaixa, b: { ...pranchaBaixa, t: -14, p1: [166, 168, 90], p2: [166, 168, 90] }, ancora: "mao" },
  "agachamento-sumo": { a: p(-90, [40, 130], [140, 50], [68, 74, 20], [112, 106, 160]), b: p(-90, [40, 130], [140, 50], [22, 96, 20], [158, 84, 160]), frente: true, ancora: "quadril" },
  "afundo-tras": { a: emPe, b: p(-86, [70, -20], [80, -10], [10, 95, PE], [112, 176, 90]), ancora: "pe" },
  "ponte-unilateral": { a: { ...ponteBaixo, p1: [-40, -40, -60] }, b: { ...ponteAlto, p1: [-14, -14, -50] }, ancora: "ombro" },
  coice: { a: quatro, b: { ...quatro, p1: [186, 270, 190] }, ancora: "mao" },
  "isometria-parede": { a: p(-90, [80, 60], [80, 60], [50, 90, PE], [50, 90, PE]), b: p(-90, [80, 60], [80, 60], [8, 90, PE], [8, 90, PE]), ancora: "quadril", prop: "parede" },
  "afundo-alternado": { a: emPe, b: p(-86, [70, -20], [80, -10], [10, 95, PE], [112, 176, 90]), ancora: "pe" },
  "agachamento-pausa": { a: emPe, b: { ...agacha, b1: [15, -70], b2: [15, -70] }, ancora: "pe" },
  "fire-hydrant": { a: quatro, b: { ...quatro, p1: [80, 182, 180, 0.25, 0.95] }, ancora: "mao" },
  "agachamento-cadeira": { a: emPe, b: p(-72, [-5, -5], [-2, -2], [2, 94, PE], [2, 94, PE]), ancora: "pe", prop: "cadeira" },
  "ponte-isometrica": { a: { ...ponteAlto, t: 150, p1: [-18, 90, PE], p2: [-18, 90, PE] }, b: ponteAlto, ancora: "ombro" },
  "ponte-marcha": { a: ponteAlto, b: { ...ponteAlto, p1: [-88, 10, -40] }, ancora: "ombro" },
  "abducao-em-pe": { a: frentePe, b: { ...frentePe, p1: [48, 50, 0] }, frente: true, ancora: "pe2" },
  "extensao-em-pe": { a: { ...emPe, b1: [15, -10], b2: [15, -10] }, b: { ...emPe, t: -84, b1: [15, -10], b2: [15, -10], p1: [124, 126, 50] }, ancora: "pe2", prop: "paredeDir" },
  "aducao-deitada": { a: { ...ladoBase, p1: [-55, 78, 0] }, b: { ...ladoBase, p1: [-55, 78, 0], p2: [-18, -18, -40] }, ancora: "ombro" },
  ostra: { a: { ...ladoBase, p1: [12, 168, 90, 1, 0.9], p2: [12, 168, 90, 1, 0.9] }, b: { ...ladoBase, p1: [-48, 118, 90], p2: [12, 168, 90, 1, 0.9] }, ancora: "ombro" },
  "bom-dia": { a: p(-90, [125, 40], [125, 40], [90, 90, PE], [90, 90, PE]), b: p(-22, [150, 65], [150, 65], [70, 100, PE], [70, 100, PE]), ancora: "pe" },
  aviao: { a: emPe, b: p(-14, [80, 85], [85, 90], [186, 186, 100], [82, 94, PE]), ancora: "pe2" },
  "passada-lateral": { a: frentePe, b: p(-80, [70, 200], [115, -10], [28, 100, 20], [138, 138, 160]), frente: true, ancora: "pe2" },
  perdigueiro: { a: quatro, b: { ...quatro, b2: [-8, -8], p1: [184, 184, 100] }, ancora: "mao" },
  "extensao-lombar": { a: bruços, b: { ...bruços, t: -18, c: -14, b1: [160, 168], b2: [160, 168] }, ancora: "quadril" },
  "prancha-lateral": { a: p(-28, [90, 20], [-60, -60], [180, 180, 150], [180, 180, 150], -28), b: p(-15, [90, 20], [-90, -90], [170, 170, 150], [170, 170, 150], -15), ancora: "mao" },
  "panturrilha-sumo": { a: p(-90, [40, 130], [140, 50], [50, 92, 20], [130, 88, 160]), b: p(-90, [40, 130], [140, 50], [50, 92, 70], [130, 88, 110]), frente: true, ancora: "quadril" },
  "agachamento-curto": { a: meio, b: { ...agacha, p1: [26, 112, PE], p2: [26, 112, PE] }, ancora: "pe" },
  "ponte-abertura": { a: ponteAlto, b: { ...ponteAlto, p1: [18, 86, PE, 0.9, 0.62], p2: [-26, 90, PE, 0.95, 1.18] }, ancora: "ombro" },
  "inseto-morto": { a: mesaCostas, b: { ...mesaCostas, b2: [195, 195], p1: [-12, -12, -60] }, ancora: "ombro" },
  // Alongamentos
  "along-quadriceps": { a: { ...emPe, b2: [15, -10], b1: [118, 100] , p1: [92, 215, 200] }, b: { ...emPe, b2: [15, -10], b1: [126, 112], p1: [96, 250, 220] }, ancora: "pe2", prop: "paredeDir" },
  "along-posterior": { a: p(180, [-40, -50], [-40, -50], [-55, -55, -140], [-60, 82, PE]), b: p(180, [-55, -65], [-55, -65], [-82, -82, -170], [-60, 82, PE]), ancora: "ombro" },
  "along-figura4": { a: p(180, [-25, -30], [-25, -30], [-70, 30, 0, 0.8, 0.8], [-65, 82, PE]), b: p(180, [-35, -40], [-35, -40], [-95, 28, 0, 0.8, 0.8], [-105, 5, -50]), ancora: "ombro" },
  "along-flexor": { a: p(-90, [70, 20], [70, 20], [5, 90, PE], [95, 178, 90]), b: p(-94, [70, 20], [70, 20], [12, 104, PE], [118, 178, 90]), ancora: "pe" },
  "along-panturrilha": { a: p(-72, [10, -10], [10, -10], [60, 100, PE], [112, 112, PE]), b: p(-66, [20, -25], [20, -25], [50, 108, PE], [118, 118, PE]), ancora: "pe2", prop: "paredeDir" },
  "along-borboleta": { a: p(-90, [70, 110], [110, 70], [-12, 158, 180, 1, 0.95], [192, 22, 0, 1, 0.95]), b: p(-90, [70, 110], [110, 70], [4, 172, 180, 1, 0.95], [176, 8, 0, 1, 0.95]), frente: true, ancora: "quadril" },
  "along-lombar": { a: p(180, [-40, -30], [-40, -30], [-90, 20, -40], [-90, 20, -40]), b: p(180, [-60, -20], [-60, -20], [-132, 5, -50], [-132, 5, -50]), ancora: "ombro" },
  // Aquecimento
  marcha: { a: { ...emPe, b1: [60, -30], b2: [120, 60], p1: [90, 90, PE], p2: [15, 95, 20] }, b: { ...emPe, b1: [120, 60], b2: [60, -30], p1: [90, 90, PE], p2: [90, 90, PE] }, ancora: "pe" },
  "circulo-quadril": { a: { ...frentePe, t: -84, b1: [40, 140], b2: [140, 40], p1: [78, 84, 20], p2: [104, 96, 160] }, b: { ...frentePe, t: -96, b1: [40, 140], b2: [140, 40], p1: [76, 84, 20], p2: [102, 96, 160] }, frente: true, ancora: "pe" },
  "balanco-perna": { a: { ...emPe, b2: [15, -10], p1: [55, 62, -20] }, b: { ...emPe, b2: [15, -10], p1: [118, 126, 50] }, ancora: "pe2", prop: "paredeDir" },
  "bracos-cima": { a: frentePe, b: { ...frentePe, b1: [-70, -80], b2: [250, 260] }, frente: true, ancora: "pe" },
  // Extras
  "abdominal-curto": { a: p(180, [215, -20], [215, -20], [-65, 82, PE], [-65, 82, PE]), b: p(200, [235, 0], [235, 0], [-65, 82, PE], [-65, 82, PE], 212), ancora: "quadril" },
  "toque-calcanhar": { a: { ...mesaCostas, b1: [3, 0], b2: [3, 0] }, b: { ...mesaCostas, b1: [3, 0], b2: [3, 0], p1: [-50, 65, -10] }, ancora: "ombro" },
  "inclinacao-pelvica": { a: ponteBaixo, b: { ...ponteBaixo, t: 174, p1: [-58, 82, PE], p2: [-58, 82, PE] }, ancora: "ombro" },
  "toque-ombro": { a: pranchaAlta, b: { ...pranchaAlta, b2: [120, -20] }, ancora: "mao" },
  "escalador-lento": { a: pranchaAlta, b: { ...pranchaAlta, p1: [38, 165, 120] }, ancora: "mao" },
  "gato-vaca": { a: { ...quatro, c: 40 }, b: { ...quatro, c: -25 }, ancora: "mao" },
  nadador: { a: { ...bruços, b1: [0, 0], b2: [0, 0] }, b: { ...bruços, t: -6, b1: [2, 2], b2: [-22, -22], p1: [190, 190, 170] }, ancora: "quadril" },
  "anjo-parede": { a: p(-90, [20, -90], [160, 270], [84, 90, 20], [96, 90, 160]), b: p(-90, [-50, -80], [230, 260], [84, 90, 20], [96, 90, 160]), frente: true, ancora: "pe" },
  "flexao-parede": { a: paredeInclinada, b: paredeDobrada, ancora: "pe", prop: "paredeDir" },
  "flexao-joelhos": { a: p(-24, [90, 90], [90, 90], [150, 200, 200], [150, 200, 200], -15), b: p(-4, [165, 75], [165, 75], [170, 215, 200], [170, 215, 200], 0), ancora: "mao" },
  "triceps-parede": { a: paredeInclinada, b: { ...paredeDobrada, b1: [75, -40], b2: [75, -40] }, ancora: "pe", prop: "paredeDir" },
  "soco-alternado": { a: p(-84, [65, -60], [0, 0], [72, 104, PE], [100, 112, PE]), b: p(-84, [0, 0], [65, -60], [72, 104, PE], [100, 112, PE]), ancora: "pe" },
  "circulo-bracos": { a: { ...frentePe, b1: [-12, -12], b2: [192, 192] }, b: { ...frentePe, b1: [10, 10], b2: [170, 170] }, frente: true, ancora: "pe" },
  "rosca-garrafa": { a: { ...emPe, b1: [90, 80], b2: [90, 80] }, b: { ...emPe, b1: [88, -55], b2: [88, -55] }, ancora: "pe", prop: "garrafas" },
  "desenvolvimento-garrafa": { a: p(-90, [40, -90], [140, 270], [84, 90, 20], [96, 90, 160]), b: p(-90, [-65, -88], [245, 268], [84, 90, 20], [96, 90, 160]), frente: true, ancora: "pe", prop: "garrafas" },
  "remada-curvada": { a: p(-28, [90, 90], [90, 90], [66, 104, PE], [66, 104, PE]), b: p(-28, [165, 75], [165, 75], [66, 104, PE], [66, 104, PE]), ancora: "pe", prop: "garrafas" },
  "band-passo-lateral": { a: p(-88, [70, 200], [115, -10], [66, 98, 20], [114, 82, 160]), b: p(-88, [70, 200], [115, -10], [42, 80, 20], [122, 90, 160]), frente: true, ancora: "pe2", prop: "elastico" },
  "band-agachamento": { a: p(-90, [70, 200], [115, -10], [74, 88, 20], [106, 92, 160]), b: p(-90, [70, 200], [115, -10], [28, 100, 20], [152, 80, 160]), frente: true, ancora: "quadril", prop: "elastico" },
  "band-ponte": { a: ponteBaixo, b: { ...ponteAlto, p1: [6, 88, PE, 0.92, 0.8], p2: [-20, 90, PE, 0.95, 1.1] }, ancora: "ombro", prop: "elastico" },
  "band-ostra": { a: { ...ladoBase, p1: [12, 168, 90, 1, 0.9], p2: [12, 168, 90, 1, 0.9] }, b: { ...ladoBase, p1: [-40, 122, 90], p2: [12, 168, 90, 1, 0.9] }, ancora: "ombro", prop: "elastico" },
  "band-coice": { a: quatro, b: { ...quatro, p1: [165, 255, 190] }, ancora: "mao", prop: "elastico" },
  "band-abducao": { a: frentePe, b: { ...frentePe, p1: [54, 56, 0] }, frente: true, ancora: "pe2", prop: "elastico" },
  "band-extensao": { a: { ...emPe, b1: [15, -10], b2: [15, -10] }, b: { ...emPe, t: -85, b1: [15, -10], b2: [15, -10], p1: [120, 122, 50] }, ancora: "pe2", prop: "elastico" },
  "band-puxada": { a: { ...frentePe, b1: [40, 140], b2: [140, 40] }, b: { ...frentePe, b1: [0, 0], b2: [180, 180] }, frente: true, ancora: "pe" },
};

type Pt = [number, number];
const vai = (o: Pt, ang: number, len: number): Pt => [o[0] + Math.cos((ang * Math.PI) / 180) * len, o[1] + Math.sin((ang * Math.PI) / 180) * len];

function juntas(q: Pose, cena: Cena) {
  const w = cena.frente ? 7 : 0, wo = cena.frente ? 12 : 0;
  const quadril: Pt = [0, 0];
  const ombro = vai(quadril, q.t, L.t);
  const cabeca = vai(ombro, q.c ?? q.t, L.cab);
  const braco = (b: Braco, s: number) => {
    const o: Pt = [ombro[0] + wo * s, ombro[1]];
    const c = vai(o, b[0], L.ub * (b[2] ?? 1));
    return { o, c, m: vai(c, b[1], L.fb * (b[2] ?? 1)) };
  };
  const perna = (x: Perna, s: number) => {
    const o: Pt = [w * s, 0];
    const j = vai(o, x[0], L.cx * (x[3] ?? 1));
    const t = vai(j, x[1], L.cn * (x[4] ?? 1));
    return { o, j, t, d: vai(t, x[2], L.pe) };
  };
  return { quadril, ombro, cabeca, b1: braco(q.b1, 1), b2: braco(q.b2, -1), p1: perna(q.p1, 1), p2: perna(q.p2, -1) };
}
type J = ReturnType<typeof juntas>;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
function misturar(a: Pose, b: Pose, k: number): Pose {
  const v = (x: readonly (number | undefined)[], y: readonly (number | undefined)[], n: number) =>
    Array.from({ length: n }, (_, i) => mix(x[i] ?? 1, y[i] ?? 1, k));
  return {
    t: mix(a.t, b.t, k), c: mix(a.c ?? a.t, b.c ?? b.t, k),
    b1: v(a.b1, b.b1, 3) as unknown as Braco, b2: v(a.b2, b.b2, 3) as unknown as Braco,
    p1: v(a.p1, b.p1, 5) as unknown as Perna, p2: v(a.p2, b.p2, 5) as unknown as Perna,
  };
}
const pontos = (j: J): Pt[] => [j.quadril, j.ombro, j.cabeca, j.b1.o, j.b1.c, j.b1.m, j.b2.o, j.b2.c, j.b2.m, j.p1.o, j.p1.j, j.p1.t, j.p1.d, j.p2.o, j.p2.j, j.p2.t, j.p2.d];
const R = 6;
const nos = (j: J) => pontos(j).map((x, i) => x[1] + (i === 2 ? 11 : R));
const anc = (j: J, a: Cena["ancora"]): number =>
  a === "ombro" ? j.ombro[0] : a === "mao" ? j.b1.m[0] : a === "joelho" ? j.p2.j[0] : a === "quadril" ? j.quadril[0] : a === "pe2" ? j.p2.t[0] : j.p1.t[0];

function quadros(cena: Cena, n: number) {
  const js = Array.from({ length: n }, (_, i) => juntas(misturar(cena.a, cena.b, n === 1 ? 0 : i / (n - 1)), cena));
  const rel = js.map((j) => { const ax = anc(j, cena.ancora), cy = Math.max(...nos(j)); return pontos(j).map(([x, y]): Pt => [x - ax, y - cy + CHAO]); });
  const xs = rel.flat().map((q) => q[0]);
  const dx = LARGURA / 2 - (Math.min(...xs) + Math.max(...xs)) / 2;
  return { frames: rel.map((f) => f.map(([x, y]): Pt => [x + dx, y])), dx };
}

const COR = { pele: "#E9C9A6", peleS: "#D3AA82", foco: "#FF6B5B", focoS: "#D94F42", top: "#2EC4B6", topS: "#1F9A8F", tenis: "#0F3D3E" };
const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

/** Devolve o SVG. modo "anim" anima, "a"/"b" desenham uma pose parada. */
export function svgBoneco(id: string, modo: "anim" | "a" | "b" = "anim", titulo = ""): string {
  const cena = CENAS[id] ?? CENAS["agachamento-livre"];
  const N = 7;
  const { frames } = quadros(cena, N);
  const base = modo === "b" ? N - 1 : 0;
  const ida = [...Array(N).keys()];
  const seq = [0, ...ida, N - 1, ...ida.slice(0, -1).reverse()];
  const an = (attr: string, i: number, k: 0 | 1) => {
    if (modo !== "anim") return "";
    const vals = seq.map((s) => f1(frames[s][i][k]));
    if (new Set(vals).size === 1) return "";
    return `<animate attributeName="${attr}" values="${vals.join(";")}" dur="2.8s" repeatCount="indefinite"/>`;
  };
  const F = frames[base];
  const linha = (a: number, b: number, w: number, cor: string, luz = true) => {
    const l = (c: string, ww: number, o = 1) =>
      `<line x1="${f1(F[a][0])}" y1="${f1(F[a][1])}" x2="${f1(F[b][0])}" y2="${f1(F[b][1])}" stroke="${c}" stroke-width="${ww}" stroke-linecap="round" opacity="${o}">${an("x1", a, 0)}${an("y1", a, 1)}${an("x2", b, 0)}${an("y2", b, 1)}</line>`;
    return l(cor, w) + (luz ? `<g transform="translate(-1.4 -1.6)">${l("#fff", w * 0.28, 0.4)}</g>` : "");
  };
  const bola = (i: number, r: number, cor: string) => `<circle cx="${f1(F[i][0])}" cy="${f1(F[i][1])}" r="${r}" fill="${cor}">${an("cx", i, 0)}${an("cy", i, 1)}</circle>`;
  const perna = (o: number, tras: boolean) =>
    linha(o + 2, o + 3, 7, COR.tenis, false) + linha(o + 1, o + 2, 9.5, tras ? COR.peleS : COR.pele) +
    linha(o, o + 1, 14, tras ? COR.focoS : COR.foco) + bola(o + 1, 5.4, tras ? COR.focoS : COR.foco);
  const braco = (o: number, tras: boolean) =>
    linha(o, o + 1, 8.5, tras ? COR.peleS : COR.pele) + linha(o + 1, o + 2, 7.5, tras ? COR.peleS : COR.pele) + bola(o + 2, 4.4, tras ? COR.peleS : COR.pele);
  const fr = !!cena.frente;
  const tronco = fr
    ? linha(3, 6, 12, COR.top, false) + linha(9, 13, 13, COR.foco, false) + linha(1, 0, 25, COR.top, false) + linha(9, 13, 13, COR.foco, false)
    : linha(1, 0, 19, COR.top) + bola(0, 9, COR.foco);
  const cabeca =
    (fr ? "" : "") + linha(1, 2, 7, COR.peleS, false) + bola(2, 11, COR.pele) +
    `<g transform="translate(-3 -4)">${bola(2, 3.6, "#fff9")}</g>`;
  // Objetos de cena
  let fundo = "", frenteP = "";
  if (cena.prop === "parede") { const x = Math.min(...frames.map((f) => Math.min(f[0][0], f[1][0]))) - 13; fundo = `<rect x="${f1(x - 8)}" y="14" width="8" height="${CHAO - 14}" rx="2" fill="#0F3D3E" opacity=".18"/>`; }
  if (cena.prop === "paredeDir") { const x = Math.max(...frames.flat().map((q) => q[0])) + 5; fundo = `<rect x="${f1(x)}" y="14" width="8" height="${CHAO - 14}" rx="2" fill="#0F3D3E" opacity=".18"/>`; }
  if (cena.prop === "cadeira") { const h = frames[N - 1][0]; fundo = `<g fill="none" stroke="#0F3D3E" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"><path d="M${f1(h[0] - 20)} ${f1(h[1] - 34)}V${CHAO}M${f1(h[0] - 20)} ${f1(h[1] + 13)}H${f1(h[0] + 16)}V${CHAO}"/></g>`; }
  if (cena.prop === "elastico") { const t = id === "band-abducao" || id === "band-extensao" ? [11, 15] : [10, 14]; frenteP = linha(t[0], t[1], 5, "#0F3D3E", false); }
  if (cena.prop === "garrafas") frenteP = bola(5, 6, "#1F9A8F") + bola(8, 6, "#1F9A8F");
  const corpo = fr
    ? perna(13, false) + perna(9, false) + tronco + braco(6, false) + braco(3, false) + cabeca
    : braco(6, true) + perna(13, true) + perna(9, false) + tronco + cabeca + braco(3, false);
  const role = titulo ? `role="img" aria-label="${titulo.replace(/"/g, "&quot;")}"` : `aria-hidden="true"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -16 ${LARGURA} ${ALTURA + 10}" ${role}><ellipse cx="${LARGURA / 2}" cy="${CHAO + 3}" rx="88" ry="6" fill="#0F3D3E" opacity=".1"/>${fundo}${corpo}${frenteP}</svg>`;
}

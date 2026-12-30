// Gera todos os PDFs em entregaveis a partir dos arquivos de data/.
// Precisa de um Chrome instalado. Se ele não for achado: CHROME_PATH="/caminho/do/chrome" npm run pdfs
import fs from "node:fs";
import { chromium } from "playwright-core";
import { svgBoneco } from "../lib/boneco.ts";
const R = (p) => new URL(`../${p}`, import.meta.url);
const ler = (f) => JSON.parse(fs.readFileSync(R(`data/${f}`)));
const planos = ler("planos.json"), extras = ler("planos-extras.json"), along = ler("alongamentos.json"), aquec = ler("aquecimentos.json"), bonus = ler("bonus.json");
const EX = Object.fromEntries([...ler("exercicios.json"), ...ler("exercicios-extras.json")].map((e) => [e.id, e]));
const AL = Object.fromEntries(along.map((a) => [a.id, a])), AQ = Object.fromEntries(aquec.map((a) => [a.id, a]));
const e = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
const fonte = (w) => `@font-face{font-family:P;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(R(`node_modules/@fontsource/poppins/files/poppins-latin-${w}-normal.woff2`)).toString("base64")})}`;
const capaImg = ["capa-pdf.png", "capa-pdf.jpg", "capa-pdf.webp"].map((f) => R(`public/img/${f}`)).find((f) => fs.existsSync(f));

const CSS = `${[400, 600, 800].map(fonte).join("")}
*{box-sizing:border-box;margin:0;padding:0}@page{size:A4;margin:0}
body{font-family:P,sans-serif;color:#0F3D3E;font-size:10.5pt;line-height:1.45;-webkit-print-color-adjust:exact}
.pg{width:210mm;height:297mm;position:relative;overflow:hidden;break-after:page;padding:15mm 14mm 17mm;background:#FFFBF5}.pg:last-child{break-after:auto}
.ft{position:absolute;left:14mm;right:14mm;bottom:7mm;font-size:7.5pt;color:#3F6263;display:flex;justify-content:space-between}
h1{font-weight:800;font-size:25pt;line-height:1.08;letter-spacing:-.02em;margin-bottom:4mm}h2{font-weight:800;font-size:14pt;line-height:1.2;margin:5mm 0 2mm}h3{font-weight:800;font-size:11pt;line-height:1.2}
.capa{background:#2EC4B6;padding:22mm 18mm}.capa h1{font-size:46pt;max-width:165mm}.capa .s{font-size:15pt;font-weight:600;max-width:135mm}.capa .sol{position:absolute;width:190mm;height:190mm;border-radius:50%;background:#F7E9D7;right:-22mm;bottom:-34mm}.capa .fig{position:absolute;width:165mm;right:-8mm;bottom:16mm}.capa .fig svg,.fig svg{width:100%;display:block}.capa img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.box{background:#F7E9D7;border-radius:4mm;padding:4.5mm 5.5mm;margin:3.5mm 0}ol.p{list-style:none;counter-reset:s}ol.p>li{counter-increment:s;position:relative;padding:0 0 3mm 11mm}ol.p>li:before{content:counter(s);position:absolute;left:0;top:-.4mm;width:7mm;height:7mm;border-radius:50%;background:#FF6B5B;font-weight:800;font-size:9.5pt;display:grid;place-items:center}
ul{padding-left:5mm}.sem{display:grid;grid-template-columns:1fr 1fr;gap:3.5mm;align-content:start}
.dia{border-radius:3.5mm;background:#F7E9D7;padding:3.6mm 4.4mm;font-size:10pt;line-height:1.42;position:relative;break-inside:avoid}.dia h3{font-size:12pt;padding-right:9mm;margin-bottom:1mm}.dia ol{padding-left:4.2mm}.dia small{display:block;font-size:8.4pt;color:#3F6263;margin:.4mm 0 .8mm}.dia .ck{position:absolute;right:3.5mm;top:3mm;width:6mm;height:6mm;border:.5mm solid #0F3D3E;border-radius:1.5mm;background:#fff}.dia.d{background:#d8f1ec}.dia.t{background:#FFD3CC}
.ex{display:grid;grid-template-columns:62mm 1fr;gap:5mm;padding:2.6mm 0;border-top:.35mm solid #0f3d3e30;height:51mm;align-items:center;font-size:8.9pt;line-height:1.36}.ex .f{display:grid;grid-template-columns:1fr 1fr;background:#F7E9D7;border-radius:3mm;padding:3mm 1mm}.ex .f svg{width:100%}.ex ol{padding-left:4mm;margin:.6mm 0}.ex.c{height:33mm;grid-template-columns:52mm 1fr}
table{width:100%;border-collapse:collapse;margin:3mm 0}th,td{border:.35mm solid #0F3D3E;padding:3mm;text-align:left;font-size:9.5pt}th{background:#2EC4B6}td.v{height:15mm;width:30mm}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:2.6mm;margin-top:4mm}.cal div{border:.5mm solid #0F3D3E;border-radius:3mm;height:42mm;padding:2mm;background:#fff}.cal b{font-size:19pt;font-weight:800;line-height:1}.cal small{display:block;font-size:7.4pt}.cal .d{background:#d8f1ec}.cal .t{background:#FFD3CC}`;
const AVISO = "Não substitui avaliação de profissional de educação física ou médica.";
let rod = "";
const pag = (h, cls = "") => ({ h, cls });
const montar = (titulo, pgs) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${e(titulo)}</title><style>${CSS}</style></head><body>${pgs.map((p, i) => `<section class="pg ${p.cls}">${p.h}${p.cls.includes("capa") ? "" : `<div class="ft"><span>${e(rod)} · ${AVISO}</span><span>${i + 1}</span></div>`}</section>`).join("")}</body></html>`;
const capa = (t, s, fig) => pag(capaImg && t.startsWith("Desafio") ? `<img src="data:image/${String(capaImg).split(".").pop()};base64,${fs.readFileSync(capaImg).toString("base64")}"><div style="position:relative"><h1>${e(t)}</h1><p class="s">${e(s)}</p></div>` : `<div class="sol"></div><div class="fig">${svgBoneco(fig, "b")}</div><h1>${e(t)}</h1><p class="s">${e(s)}</p>`, "capa");
const SEGURANCA = `<div class="box"><h3>Antes de começar</h3><p>Fale com um profissional se você está grávida, no pós-parto, tem lesão, pressão alta, problema no coração ou qualquer condição em tratamento. Pare se sentir dor, tontura ou falta de ar. Cansaço muscular é esperado. Dor em articulação não é.</p></div>`;
const fatiar = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));
const figs = (id) => `<div class="f">${svgBoneco(id, "a")}${svgBoneco(id, "b")}</div>`;
const ficha = (id, versao, joelho) => { const x = EX[id]; return `<div class="ex">${figs(id)}<div><h3>${e(x.nome)}</h3><ol>${x.passos.map((p) => `<li>${e(p)}</li>`).join("")}</ol><p>${versao ? `<b>No seu nível:</b> ${e(x[versao])}` : `<b>Mais fácil:</b> ${e(x.facil)} <b>Mais difícil:</b> ${e(x.dificil)}`}</p>${x.erro ? `<p><b>Evite:</b> ${e(x.erro)}</p>` : ""}${x.lados ? "<p>Troque de lado na metade do tempo.</p>" : ""}${joelho && x.joelho ? `<p><b>Joelho:</b> ${e(x.joelho.nota)}</p>` : ""}</div></div>`; };
const biblioteca = (ids, versao, joelho) => fatiar(ids, 5).map((g, i) => pag(`${i ? "" : "<h1>Os exercícios, um por um</h1>"}${g.map((x) => ficha(x, versao, joelho)).join("")}`));
// A primeira página tem título, então leva 4 fichas.
const bibl = (ids, v, j) => { const [a, b] = [ids.slice(0, 4), ids.slice(4)]; const p = biblioteca(a, v, j); return [...p, ...fatiar(b, 5).map((g) => pag(g.map((x) => ficha(x, v, j)).join("")))]; };
const pgAlong = (joelho) => pag(`<h1>7 alongamentos para pernas e lombar</h1><p>Nos dias de descanso, faça os sete, 80 segundos cada. Total: pouco mais de 9 minutos.</p>${along.map((a) => `<div class="ex c">${figs(a.id)}<div><h3>${e(a.nome)}</h3><p>${e(a.passos.join(" "))}</p>${a.lados ? "<p>40 segundos de cada lado.</p>" : ""}${joelho ? `<p><b>Joelho:</b> ${e(a.joelho)}</p>` : ""}</div></div>`).join("")}`);
const pgAquec = () => pag(`<h1>Aquecimento de 2 minutos</h1><p>30 segundos de cada, em ritmo leve, antes de todo treino.</p>${aquec.map((a) => `<div class="ex c">${figs(a.id)}<div><h3>${e(a.nome)}</h3><p>${e(a.passos.join(" "))}</p></div></div>`).join("")}<h2>Alongamento de 1 minuto</h2><p>No fim do treino, faça os 2 alongamentos do dia, 30 segundos cada (15 de cada lado, quando houver troca).</p>`);
const fim = (t) => pag(`<h1>${e(t)}</h1><p style="font-size:13pt;max-width:140mm">Compare só com o seu dia 1. Se um dia ficou para trás, volte no próximo.</p><div class="fig" style="width:120mm;margin:20mm auto">${svgBoneco("bracos-cima", "b")}</div><div class="box"><p>Material de uso pessoal. É proibido revender ou distribuir. ${AVISO}</p></div>`);
const cartao = (d, circuito, comAlong) => d.tipo === "descanso"
  ? `<div class="dia d"><i class="ck"></i><h3>Dia ${d.dia}: descanso</h3><p>7 alongamentos, 80 segundos cada.</p></div>`
  : d.tipo === "teste" ? `<div class="dia t"><i class="ck"></i><h3>Dia ${d.dia}: teste final</h3><small>Aquecimento de 2 minutos antes</small><p>Refaça os 3 testes do dia 1 e anote. Termine com 1 minuto de alongamento.</p></div>`
  : `<div class="dia"><i class="ck"></i><h3>Dia ${d.dia}${d.titulo ? `: ${e(d.titulo.replace(/^.*, /, ""))}` : ""}</h3><small>${d.trabalho} s de trabalho, ${d.descanso} s de pausa${d.comTeste ? ". Faça o teste antes." : ""}</small><ol>${circuito.map((i) => `<li>${e(EX[i].nome)}</li>`).join("")}</ol>${comAlong && d.alongamento ? `<small>Alongar: ${d.alongamento.map((i) => AL[i].nome.toLowerCase()).join("; ")}</small>` : ""}</div>`;
const unicos = (dias, f) => [...new Set(dias.flatMap((d) => (d.circuito ? f(d) : [])))];

function planoPrincipal(n, joelho) {
  const P = planos.niveis[n], c = (d) => (joelho ? d.circuitoJoelho : d.circuito), versao = { 1: "facil", 2: "padrao", 3: "dificil" }[n];
  rod = `Desafio Pernas de Verão, ${P.nome}`;
  return montar(rod, [
    capa("Desafio Pernas de Verão", `${P.nome}. 28 dias, 10 minutos por dia, na sala e sem equipamento.${joelho ? " Versão sem agachamento profundo." : ""}`, joelho ? "ponte-gluteo" : "agachamento-livre"),
    pag(`<h1>Como usar</h1><p>${e(P.resumo)}</p><br><ol class="p"><li>Faça o teste do dia 1 e anote os números.</li><li>Todo treino tem 2 minutos de aquecimento, 7 de circuito e 1 de alongamento.</li><li>No circuito são 7 blocos de 1 minuto. Trabalhe e descanse pelos tempos do dia. O timer está no link do seu e-mail.</li><li>Nos dias de descanso, faça os 7 alongamentos.</li><li>Sem tempo? Faça o treino de 5 minutos do bônus. O dia conta.</li><li>No dia 28, refaça o teste e compare.</li></ol>${joelho ? '<div class="box"><h3>A sua versão poupa o joelho</h3><p>Agachamentos profundos e afundos foram trocados. Se um exercício doer mesmo assim, pare e faça a ponte de glúteo no lugar. Com dor forte, procure um profissional.</p></div>' : ""}${SEGURANCA}<div class="box"><h3>O que tem aqui</h3><p>28 dias no seu nível, teste de constância, aquecimento, exercícios ilustrados e 7 alongamentos. Em arquivos separados: treino de 5 minutos, calendário para a geladeira e roteiro de motivação.</p></div>`),
    pag(`<h1>Teste de constância</h1><p>Faça no dia 1 e no dia 28, no mesmo horário e com o mesmo calçado. Descanse 1 minuto entre os testes.</p><table><tr><th>Teste</th><th>Dia 1</th><th>Dia 28</th></tr>${[[joelho ? "Sentar e levantar em 60 segundos" : "Agachamentos em 60 segundos", joelho ? "Cadeira alta e firme. Conte quantas vezes levanta. Pule se doer." : "Conte só os que fizer com boa técnica."], ["Ponte isométrica, em segundos", "Quadril no alto. Pare quando ele começar a descer."], ["Isometria na parede, em segundos", joelho ? "Fique bem alta, joelhos pouco dobrados. Pule se doer." : "Mesma altura nos dois testes. Pare quando perder a posição."]].map(([t, d]) => `<tr><td><b>${t}</b><br>${d}</td><td class="v"></td><td class="v"></td></tr>`).join("")}</table><div class="box"><p>Não existe número certo. O teste serve para comparar você com você. Sono, cansaço e horário mudam o resultado.</p></div><h2>Como eu me senti</h2><table><tr><th>Dia 1</th><th>Dia 28</th></tr><tr><td style="height:45mm"></td><td></td></tr></table>`),
    ...[1, 2, 3, 4].map((s) => { const ds = P.dias.filter((d) => d.semana === s); return pag(`<h1>Semana ${s}: ${ds[0].tema.toLowerCase()}</h1><div class="sem">${ds.map((d) => cartao(d, c(d), true)).join("")}</div>`); }),
    pgAquec(), ...bibl(unicos(P.dias, c), versao, joelho), pgAlong(joelho), fim("Você chegou ao dia 28"),
  ]);
}
function planoExtra(id, fig) {
  const P = extras[id], sem = Math.max(...P.dias.map((d) => d.semana)); rod = P.titulo;
  const seg = P.aquecimento ? "10 minutos: 2 de aquecimento, 7 de circuito e 1 de alongamento" : "7 minutos, que já começam com um exercício leve de aquecimento";
  return montar(P.titulo, [capa(P.titulo, P.aquecimento ? `${P.dias.length} dias, 10 minutos por dia.` : "28 dias, em casa.", fig),
    pag(`<h1>Como usar</h1><ol class="p"><li>Separe o material: ${e(P.material.toLowerCase())}</li><li>Cada treino tem ${seg}.</li><li>São 7 blocos de 1 minuto. Trabalhe e descanse pelos tempos do dia.</li><li>Comece pela versão mais fácil. Suba para a mais difícil quando sobrar fôlego.</li><li>Nos dias de descanso, faça os alongamentos.</li></ol>${id === "verao-completo" || id === "proximas-4-semanas" ? '<div class="box"><h3>Quando começar</h3><p>Depois do dia 28 do Desafio Pernas de Verão. Se parou por mais de duas semanas, repita antes a semana 1 do desafio.</p></div>' : '<div class="box"><h3>Junto com o desafio</h3><p>Pode fazer no mesmo dia, logo depois do treino principal, ou em outro horário. Se as pernas pesarem, alterne os dias.</p></div>'}<div class="box"><h3>Se o joelho doer</h3><p>Troque agachamentos e afundos por ponte de glúteo, bom-dia ou abdução em pé.</p></div>${SEGURANCA}`),
    ...Array.from({ length: sem }, (_, i) => pag(`<h1>Semana ${i + 1}</h1><div class="sem">${P.dias.filter((d) => d.semana === i + 1).map((d) => cartao(d, d.circuito)).join("")}</div>`)),
    ...(P.aquecimento ? [pgAquec()] : []), ...bibl(unicos(P.dias, (d) => d.circuito)), pgAlong(true), fim("Mais uma etapa feita")]);
}
const cincoMin = () => { const b = bonus.treino5; rod = b.titulo; return montar(b.titulo, [capa("Treino de 5 minutos", b.sub, "extensao-em-pe"),
  pag(`<h1>Escolha uma versão</h1><p>${e(b.intro)}</p><p>30 segundos de marcha no lugar, 4 blocos de 45 segundos com 15 de pausa e 30 segundos de respiração. Total: 5 minutos.</p>${b.versoes.map((v) => `<div class="box"><h3>${e(v.nome)}</h3><p>${e(v.quando)}</p><ol style="padding-left:5mm">${v.circuito.map((i) => `<li>${e(EX[i].nome)}</li>`).join("")}</ol>${v.joelho.join() !== v.circuito.join() ? `<p><b>Com dor no joelho:</b> ${v.joelho.map((i) => EX[i].nome.toLowerCase()).join(", ")}.</p>` : ""}</div>`).join("")}${SEGURANCA}`),
  ...bibl([...new Set(b.versoes.flatMap((v) => [...v.circuito, ...v.joelho]))]).map((p) => p)]); };
const calendario = () => { rod = "Calendário dos 28 dias"; return montar(rod, [pag(`<h1>Desafio Pernas de Verão: 28 dias</h1><p>Cole na geladeira e risque cada dia feito. Os 5 minutos também contam.</p><p style="margin-top:2mm">Comecei em: &nbsp;____/____ &nbsp;&nbsp; Quero terminar em: &nbsp;____/____</p><div class="cal">${planos.niveis[1].dias.map((d) => `<div class="${d.tipo[0] === "d" ? "d" : d.tipo === "teste" ? "t" : ""}"><b>${d.dia}</b><small>${d.tipo === "descanso" ? "Alongar" : d.tipo === "teste" ? "Teste final" : d.comTeste ? "Teste e treino" : "Treino"}</small></div>`).join("")}</div><div class="box"><p><b>O meu motivo:</b> ______________________________________________________</p></div>`)]); };
const motivacao = () => { const m = bonus.motivacao; rod = m.titulo; return montar(m.titulo, [capa(m.sub, m.titulo, "marcha"),
  pag(`<h1>O roteiro das 6 semanas</h1><p>${e(m.intro)}</p>${m.semanas.map((s) => `<div class="box"><h3>${e(s.nome)}</h3><p>${e(s.acao)}</p><p><b>Frase da semana:</b> ${e(s.frase)}</p></div>`).join("")}`),
  pag(`<h1>A sua playlist de 10 minutos</h1><table><tr><th>Momento</th><th>Ritmo</th><th>Clima</th></tr>${m.playlist.map((p) => `<tr><td>${e(p.momento)}</td><td>${e(p.ritmo)}</td><td>${e(p.clima)}</td></tr>`).join("")}</table><p>${e(m.playlistComo)}</p>${m.linkPlaylist ? `<p><b>Playlist pronta:</b> ${e(m.linkPlaylist)}</p>` : ""}<h2>As minhas músicas</h2><table>${Array.from({ length: 12 }, (_, i) => `<tr><td style="width:12mm">${i + 1}</td><td></td></tr>`).join("")}</table>`)]); };

const saidas = {};
for (const n of [1, 2, 3]) for (const j of [false, true]) saidas[`desafio-pernas-de-verao-nivel-${n}${j ? "-joelho" : ""}`] = () => planoPrincipal(n, j);
Object.assign(saidas, { "bonus-1-treino-5-minutos": cincoMin, "bonus-2-calendario-28-dias": calendario, "bonus-3-roteiro-motivacao": motivacao, "order-bump-1-abdomen-postura": () => planoExtra("abdomen-postura", "prancha"), "order-bump-2-mini-band": () => planoExtra("mini-band", "band-agachamento"), "upsell-verao-completo": () => planoExtra("verao-completo", "soco-alternado"), "downsell-proximas-4-semanas": () => planoExtra("proximas-4-semanas", "desenvolvimento-garrafa") });
fs.mkdirSync(R("entregaveis"), { recursive: true });
const nav = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" });
const p = await nav.newPage(); let vazou = 0;
for (const [nome, f] of Object.entries(saidas)) {
  await p.setContent(f()); await p.evaluate(() => document.fonts.ready);
  const ruins = await p.evaluate(() => [...document.querySelectorAll(".pg")].flatMap((s, i) => {
    const lim = s.getBoundingClientRect().bottom - 50, out = [];
    if (!s.classList.contains("capa")) for (const x of s.children) if (!x.classList.contains("ft") && x.getBoundingClientRect().bottom > lim) { out.push(`pág. ${i + 1}: passa do rodapé`); break; }
    for (const x of s.querySelectorAll(".ex")) if (x.scrollHeight > x.clientHeight + 2) out.push(`pág. ${i + 1}: ${x.querySelector("h3").textContent}`);
    return out; }));
  if (ruins.length) { vazou++; console.warn("  TEXTO VAZANDO", nome, ruins); }
  await p.pdf({ path: R(`entregaveis/${nome}.pdf`).pathname, preferCSSPageSize: true, printBackground: true });
  console.log(nome, Math.round(fs.statSync(R(`entregaveis/${nome}.pdf`)).size / 1024) + " KB");
}
await nav.close(); if (vazou) process.exitCode = 1;

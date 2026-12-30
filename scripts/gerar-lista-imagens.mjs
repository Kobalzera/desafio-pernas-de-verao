// Gera IMAGENS-CHATGPT.md (com o status de cada imagem) e os placeholders de /criativos.
import fs from "node:fs";
import { IMAGENS, ESTILO_QUADROS } from "../data/lista-imagens.mjs";
const raiz = new URL("..", import.meta.url);
const tem = (p) => ["png", "jpg", "jpeg", "webp", "gif"].some((e) => fs.existsSync(new URL(`${p}.${e}`, raiz)));
const ler = (f) => JSON.parse(fs.readFileSync(new URL(`data/${f}`, raiz)));
const ok = (p) => (tem(p) ? "✅" : "⬜");
const feitas = IMAGENS.filter((i) => tem(`${i.pasta}/${i.nome}`)).length;
const linha = (x, mov) => `| ${ok(`public/img/exercicios/${x.id}`)} | \`${x.id}\` | ${x.nome} | ${x.passos[0]} | Metade do caminho até o quadro 3. | ${mov(x)} | Igual ao quadro 2, voltando. |`;
const tab = (l, mov) => `| Status | Arquivo | Exercício | Quadro 1 | Quadro 2 | Quadro 3 | Quadro 4 |\n|---|---|---|---|---|---|---|\n${l.map((x) => linha(x, mov)).join("\n")}`;
const md = `# Imagens para gerar no ChatGPT

Status: ${feitas} de ${IMAGENS.length} imagens prontas. ✅ pronta, ⬜ falta. Para atualizar os status: \`npm run lista-imagens\`.

## Como fazer

1. Abra uma conversa nova no ChatGPT e cole um prompt por vez.
2. Confira se o texto está legível e se não há rosto real nem logo. Se algo estiver errado, peça um ajuste.
3. Baixe e salve com o nome exato da tabela, em PNG ou JPG, na pasta indicada.
4. Rode \`npm run dev\` ou \`npm run build\`. O site converte para WebP e troca o placeholder sozinho.
5. O ChatGPT pode entregar em outra proporção. Corte para o tamanho indicado antes de salvar.

## Tabela geral

| Status | Arquivo | Pasta | Onde é usada | Tamanho |
|---|---|---|---|---|
${IMAGENS.map((i) => `| ${ok(`${i.pasta}/${i.nome}`)} | \`${i.nome}.png\` | \`${i.pasta}/\` | ${i.onde} | ${i.w}x${i.h} |`).join("\n")}

## Prompts prontos

${IMAGENS.map((i) => `### ${i.nome}.png\n\n\`\`\`text\n${i.prompt}\n\`\`\``).join("\n\n")}

## Animações do boneco 3D, quadro a quadro

O site já mostra um boneco animado em SVG em todos os exercícios. As animações abaixo são opcionais e substituem o SVG.

O ChatGPT gera imagens paradas, então cada animação é feita com 4 quadros. Salve em \`public/img/exercicios/quadros/\` com os nomes \`<arquivo>-1.png\` a \`<arquivo>-4.png\`. O projeto junta os quadros sozinho. Se você comprar GIFs prontos com licença comercial, salve direto como \`public/img/exercicios/<arquivo>.gif\`.

Prompt base (gere o quadro 1, depois peça os outros na mesma conversa):

\`\`\`text
Crie o quadro [1, 2, 3 ou 4] de uma animação do exercício "[NOME]". Posição: [DESCRIÇÃO DO QUADRO]. ${ESTILO_QUADROS}
\`\`\`

### Exercícios do desafio

${tab(ler("exercicios.json"), (x) => x.passos[1])}

### Alongamentos

${tab(ler("alongamentos.json"), (x) => x.passos[1])}

### Aquecimento

${tab(ler("aquecimentos.json"), (x) => x.passos[0])}

### Order bumps e upsell

${tab(ler("exercicios-extras.json"), (x) => x.passos[1])}
`;
fs.writeFileSync(new URL("IMAGENS-CHATGPT.md", raiz), md);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
for (const i of IMAGENS.filter((x) => x.pasta === "criativos"))
  fs.writeFileSync(new URL(`criativos/${i.nome}.placeholder.svg`, raiz), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${i.w} ${i.h}"><rect width="100%" height="100%" fill="#d9dfdb"/><text x="50%" y="50%" text-anchor="middle" font-family="sans-serif" font-size="44" fill="#38585a">${esc(i.nome)}.png<tspan x="50%" dy="64">${i.w}x${i.h}</tspan></text></svg>`);
console.log(`${feitas} de ${IMAGENS.length} prontas`);

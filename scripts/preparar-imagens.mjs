// Converte PNG/JPG de public/img para WebP e registra quais imagens existem.
// Roda sozinho antes de "npm run dev" e "npm run build".
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
const raiz = new URL("../public/img/", import.meta.url).pathname;
const saida = new URL("../data/imagens.json", import.meta.url);
const lista = {};
// Quadros em public/img/exercicios/quadros/<id>-1.png, -2.png, -3.png, -4.png viram uma animação <id>.webp.
const dq = path.join(raiz, "exercicios/quadros");
if (fs.existsSync(dq)) {
  const grupos = {};
  for (const f of fs.readdirSync(dq).sort()) { const m = /^(.+)-(\d)\.(png|jpe?g|webp)$/i.exec(f); if (m) (grupos[m[1]] ??= []).push(path.join(dq, f)); }
  for (const [id, fs4] of Object.entries(grupos)) {
    if (fs4.length < 2) { console.warn(`${id}: faltam quadros`); continue; }
    const quadros = await Promise.all(fs4.map((f) => sharp(f).resize(480, 360, { fit: "contain", background: "#F7E9D7" }).flatten({ background: "#F7E9D7" }).png().toBuffer()));
    await sharp(quadros, { join: { animated: true } }).webp({ quality: 75, loop: 0, delay: quadros.map((_, i) => (i === 0 || i === 2 ? 800 : 350)) }).toFile(path.join(raiz, "exercicios", id + ".webp"));
  }
}
for (const sub of ["", "exercicios/"]) {
  const dir = path.join(raiz, sub);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).sort()) {
    const { name, ext } = path.parse(f), e = ext.toLowerCase(), chave = sub + name;
    if ([".png", ".jpg", ".jpeg"].includes(e)) {
      const destino = path.join(dir, name + ".webp"), origem = path.join(dir, f);
      if (!fs.existsSync(destino) || fs.statSync(destino).mtimeMs < fs.statSync(origem).mtimeMs)
        await sharp(origem).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 78 }).toFile(destino);
      lista[chave] = `/img/${sub}${name}.webp`;
    } else if ([".webp", ".gif", ".avif"].includes(e) && !(chave in lista && e !== ".gif")) lista[chave] = `/img/${sub}${f}`;
  }
}
fs.writeFileSync(saida, JSON.stringify(lista, null, 1));
console.log(`Imagens encontradas: ${Object.keys(lista).length}`);

import { readFile } from "node:fs/promises";
import path from "node:path";
import type { NextRequest } from "next/server";
import { lerToken } from "../../../lib/token.ts";
import { PRODUTOS, arquivoPlano } from "../../../lib/produtos.ts";
import { lerNivel } from "../../../lib/quiz.ts";

export const runtime = "nodejs";
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const acesso = lerToken(q.get("token"));
  if (!acesso) return new Response("Acesso inválido.", { status: 401 });
  const id = q.get("arquivo") ?? "";
  // Só nomes da lista de produtos comprados: nada do usuário vira caminho de arquivo.
  if (!acesso.p.some((p) => PRODUTOS[p]?.arquivos.some((a) => a.id === id))) return new Response("Arquivo não disponível.", { status: 404 });
  const nome = id === "plano" ? arquivoPlano(lerNivel(q.get("nivel") ?? acesso.n), q.get("joelho") === "1") : id;
  try {
    const buf = await readFile(path.join(process.cwd(), "conteudo/pdfs", `${nome}.pdf`));
    return new Response(new Uint8Array(buf), { headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${nome}.pdf"`, "Cache-Control": "private, no-store" } });
  } catch { return new Response("Arquivo ainda não gerado.", { status: 404 }); }
}

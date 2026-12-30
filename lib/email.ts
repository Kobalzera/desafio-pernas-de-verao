import { PRODUTOS, type Produto } from "./produtos.ts";
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function montarEmail(nome: string, link: string, produtos: Produto[], suporte: string) {
  const temDesafio = produtos.includes("desafio");
  const assunto = temDesafio ? "O seu Desafio Pernas de Verão chegou" : `O seu acesso: ${PRODUTOS[produtos[0]].nome}`;
  const lista = produtos.map((p) => `<li style="margin:4px 0">${esc(PRODUTOS[p].nome)}</li>`).join("");
  const html = `<!doctype html><html lang="pt-BR"><body style="margin:0;background:#F7E9D7;font-family:Poppins,Arial,sans-serif;color:#0F3D3E"><div style="max-width:560px;margin:0 auto;padding:32px 20px">
<h1 style="font-size:26px;line-height:1.2;margin:0 0 12px">${nome ? `${esc(nome)}, o` : "O"} seu acesso está pronto</h1>
<p style="font-size:16px;line-height:1.6">Você recebeu:</p><ul style="font-size:16px;line-height:1.5;padding-left:20px">${lista}</ul>
<p style="margin:24px 0"><a href="${esc(link)}" style="background:#FF6B5B;color:#0F3D3E;font-weight:700;text-decoration:none;padding:16px 24px;border-radius:12px;display:inline-block">${temDesafio ? "Abrir o meu desafio" : "Abrir o meu material"}</a></p>
<p style="font-size:15px;line-height:1.6">Guarde este e-mail: o link é o seu acesso pessoal.${temDesafio ? " No dia 1, reserve uns 15 minutos para fazer o teste inicial e o primeiro treino." : ""}</p>
<p style="font-size:14px;line-height:1.6">Você tem 7 dias de garantia. Dúvidas ou reembolso: ${esc(suporte)}.</p>
<p style="font-size:12px;line-height:1.6;color:#46696A">Não substitui avaliação de profissional de educação física ou médica. Pare se sentir dor, tontura ou falta de ar.</p></div></body></html>`;
  const text = `O seu acesso está pronto: ${link}\n\nVocê recebeu: ${produtos.map((p) => PRODUTOS[p].nome).join(", ")}.\nGarantia de 7 dias. Suporte: ${suporte}.\nNão substitui avaliação de profissional de educação física ou médica.`;
  return { assunto, html, text };
}

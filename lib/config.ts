export const OFERTA = {
  nome: "Desafio Pernas de Verão",
  preco: 27,
  // Só mantenha o preço riscado se ele for realmente praticado. Use null para esconder.
  precoDe: 67 as number | null,
  garantiaDias: 7,
  upsell: { nome: "Verão Completo", preco: 27 },
  downsell: { nome: "As próximas 4 semanas", preco: 14.9 },
};
export const reais = (v: number) => "R$ " + (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(".", ","));

/** "#" ou vazio = link ainda não definido. */
const link = (v: string | undefined) => (v && v.trim() !== "#" ? v.trim() : "");
export const LINKS = {
  checkout: link(process.env.NEXT_PUBLIC_CHECKOUT_URL),
  upsell: link(process.env.NEXT_PUBLIC_UPSELL_URL),
  downsell: link(process.env.NEXT_PUBLIC_DOWNSELL_URL),
};
export const PARAM_QUIZ = process.env.NEXT_PUBLIC_PARAM_QUIZ || "src";
export const PIXEL_ID = process.env.NEXT_PUBLIC_PIXEL_ID ?? "";
export const PURCHASE_NO_OBRIGADO = process.env.NEXT_PUBLIC_PIXEL_PURCHASE_NO_OBRIGADO === "1";
export const EVENTO = { data: process.env.NEXT_PUBLIC_DATA_EVENTO ?? "", nome: process.env.NEXT_PUBLIC_NOME_EVENTO || "a sua data" };
export const EMPRESA = {
  razao: process.env.NEXT_PUBLIC_RAZAO_SOCIAL || "[RAZÃO SOCIAL]",
  cnpj: process.env.NEXT_PUBLIC_CNPJ || "[CNPJ]",
  email: process.env.NEXT_PUBLIC_EMAIL_SUPORTE || "[E-MAIL DE SUPORTE]",
};

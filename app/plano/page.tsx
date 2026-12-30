import type { Metadata } from "next";
import planos from "../../data/planos.json";
import exercicios from "../../data/exercicios.json";
import along from "../../data/alongamentos.json";
import aquec from "../../data/aquecimentos.json";
import bonus from "../../data/bonus.json";
import { lerToken } from "../../lib/token.ts";
import { PRODUTOS } from "../../lib/produtos.ts";
import { EMPRESA } from "../../lib/config.ts";
import { Area, type Dados } from "../../components/Area.tsx";
export const metadata: Metadata = { title: "O meu desafio", robots: { index: false, follow: false }, referrer: "no-referrer" };
export default async function Plano({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams, a = lerToken(token);
  if (!a) return <main className="cx venda"><h1>Este link não abriu</h1><p className="sub">Abra o desafio pelo botão do e-mail que você recebeu depois da compra. Se copiou o endereço, confira se ele veio inteiro.</p><p>Precisa de ajuda? Escreva para {EMPRESA.email}.</p></main>;
  const arquivos = a.p.flatMap((p) => PRODUTOS[p].arquivos);
  const temDesafio = a.p.includes("desafio");
  const dados = temDesafio ? ({ niveis: planos.niveis, exercicios, along, aquec, bonus } as unknown as Dados) : null;
  return <Area token={token!} id={a.i} nivelInicial={a.n} joelhoInicial={!!a.j} arquivos={arquivos} dados={dados} suporte={EMPRESA.email} />;
}

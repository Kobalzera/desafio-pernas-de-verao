"use client";
import Link from "next/link";
import { montarLink, rastrear } from "../lib/rastreio.ts";
/** Botões das páginas de upsell e downsell. */
export function BotoesOferta({ url, variavel, texto, recusar, para, nome, valor }: { url: string; variavel: string; texto: string; recusar: string; para: string; nome: string; valor: number }) {
  return <div className="acoes">
    <a className="btn" href={url || "#"} onClick={(e) => {
      if (!url) { e.preventDefault(); if (process.env.NODE_ENV !== "production") alert(`Defina ${variavel} para ativar este botão.`); return; }
      e.currentTarget.href = montarLink(url);
      rastrear("InitiateCheckout", { content_name: nome, value: valor, currency: "BRL" });
    }}>{texto}</a>
    <Link className="recusa" href={para}>{recusar}</Link>
  </div>;
}

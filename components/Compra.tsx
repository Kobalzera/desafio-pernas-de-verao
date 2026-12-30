"use client";
import { useEffect } from "react";
import { OFERTA, PURCHASE_NO_OBRIGADO } from "../lib/config.ts";
import { rastrear } from "../lib/rastreio.ts";
/** Só dispara Purchase se ligado no .env e se a plataforma mandar o número do pedido na URL. */
export function Compra() {
  useEffect(() => {
    const q = new URLSearchParams(location.search), pedido = q.get("pedido") ?? q.get("transaction_id");
    if (!PURCHASE_NO_OBRIGADO || !pedido) return;
    const k = `dpv:compra:${pedido}`;
    try { if (localStorage.getItem(k)) return; localStorage.setItem(k, "1"); } catch {}
    const v = Number(q.get("valor"));
    rastrear("Purchase", { content_name: OFERTA.nome, value: v > 0 ? v : OFERTA.preco, currency: "BRL" }, { eventID: pedido });
  }, []);
  return null;
}

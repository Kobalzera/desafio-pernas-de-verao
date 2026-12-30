"use client";
import { useEffect, useState } from "react";
import { EVENTO } from "../lib/config.ts";
/** Dias até uma data real. Some sozinha quando a data passa. Não é prazo de oferta. */
export function Contagem() {
  const [dias, setDias] = useState<number | null>(null);
  useEffect(() => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(EVENTO.data);
    if (!m) return;
    const h = new Date(), alvo = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    setDias(Math.round((alvo - Date.UTC(h.getFullYear(), h.getMonth(), h.getDate())) / 864e5));
  }, []);
  if (dias === null || dias < 1) return null;
  return <p className="contagem"><strong>{dias === 1 ? "Falta 1 dia" : `Faltam ${dias} dias`}</strong> para {EVENTO.nome}.{dias >= 28 && " Dá tempo de fazer os 28."}</p>;
}

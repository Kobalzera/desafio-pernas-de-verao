"use client";
import { useEffect, useRef } from "react";
import lista from "../data/imagens.json";
import { svgBoneco } from "../lib/boneco.ts";
/** Usa public/img/exercicios/<id>.gif (ou webp) se existir; senão, o boneco em SVG. */
export function Boneco({ id, nome }: { id: string; nome: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const src = (lista as Record<string, string>)[`exercicios/${id}`];
  useEffect(() => {
    const svg = ref.current?.querySelector("svg");
    if (!svg) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { svg.pauseAnimations(); return; }
    const o = new IntersectionObserver(([e]) => (e.isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations()));
    o.observe(svg);
    return () => o.disconnect();
  }, [id]);
  if (src) return <div className="boneco"><img src={src} alt={`Demonstração: ${nome}`} width={480} height={360} loading="lazy" /></div>;
  return <div className="boneco" ref={ref} dangerouslySetInnerHTML={{ __html: svgBoneco(id, "anim", `Demonstração: ${nome}`) }} />;
}

import lista from "../data/imagens.json";
/** Mostra public/img/<nome>.webp se existir; senão, um placeholder com o nome do arquivo. */
export function Imagem({ nome, alt, w, h, prioridade = false, className = "" }: { nome: string; alt: string; w: number; h: number; prioridade?: boolean; className?: string }) {
  const src = (lista as Record<string, string>)[nome];
  if (src) return <img src={src} alt={alt} width={w} height={h} loading={prioridade ? "eager" : "lazy"} fetchPriority={prioridade ? "high" : "auto"} decoding="async" className={`img ${className}`} />;
  return <div className={`ph ${className}`} style={{ aspectRatio: `${w}/${h}` }} role="img" aria-label={`Imagem pendente: ${alt}`}><span>{nome}.png<br />{w}×{h}</span></div>;
}

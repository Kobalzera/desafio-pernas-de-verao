import Link from "next/link";
import { EMPRESA } from "../lib/config.ts";
export function Rodape() {
  return <footer className="rodape"><div className="cx">
    <p><strong>Aviso de saúde:</strong> Não substitui avaliação de profissional de educação física ou médica. Se você está grávida, no pós-parto, tem lesão, pressão alta ou problema no coração, fale com um profissional antes de começar. Pare se sentir dor, tontura ou falta de ar. Cada corpo responde de um jeito.</p>
    <p>{EMPRESA.razao} · CNPJ {EMPRESA.cnpj}<br />Suporte: {EMPRESA.email}</p>
    <p><Link href="/privacidade">Política de privacidade</Link> <Link href="/termos">Termos de uso</Link></p>
    <p>Este site não faz parte do Facebook nem da Meta.</p>
  </div></footer>;
}

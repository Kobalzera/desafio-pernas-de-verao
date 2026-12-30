import type { Metadata } from "next";
import { LINKS, OFERTA, reais } from "../../lib/config.ts";
import { BotoesOferta } from "../../components/Oferta2.tsx";
import { Imagem } from "../../components/Imagem.tsx";
import { Rodape } from "../../components/Rodape.tsx";
export const metadata: Metadata = { title: "As próximas 4 semanas", robots: { index: false } };
export default function Downsell() {
  return <><main className="cx venda"><h1>Prefere um passo menor?</h1>
    <p className="sub">Leve só as próximas 4 semanas: 28 dias para continuar depois do desafio, com pernas, braços e core.</p>
    <Imagem nome="mockup-proximas-4-semanas" alt="Plano das próximas 4 semanas em PDF" w={1600} h={1200} prioridade />
    <ul className="lista"><li>20 treinos de 10 minutos e 8 dias de descanso com alongamento</li><li>É a primeira metade do Verão Completo</li></ul>
    <p className="preco"><strong>{reais(OFERTA.downsell.preco)}</strong><span>pagamento único</span></p>
    <BotoesOferta url={LINKS.downsell} variavel="NEXT_PUBLIC_DOWNSELL_URL" texto="QUERO AS 4 SEMANAS" recusar="Não, obrigada. Ir para o meu desafio" para="/obrigado" nome={OFERTA.downsell.nome} valor={OFERTA.downsell.preco} />
    <p className="miudo">Garantia de 7 dias.</p></main><Rodape /></>;
}

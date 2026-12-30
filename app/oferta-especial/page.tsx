import type { Metadata } from "next";
import { LINKS, OFERTA, reais } from "../../lib/config.ts";
import { BotoesOferta } from "../../components/Oferta2.tsx";
import { Imagem } from "../../components/Imagem.tsx";
import { Rodape } from "../../components/Rodape.tsx";
export const metadata: Metadata = { title: "Verão Completo", robots: { index: false } };
export default function Upsell() {
  return <><main className="cx venda"><p className="marca">Antes de abrir o seu desafio</p>
    <h1>E depois do dia 28?</h1>
    <p className="sub">O Verão Completo continua de onde o desafio para: mais 8 semanas de treino de 10 minutos, com pernas, braços e core.</p>
    <Imagem nome="mockup-verao-completo" alt="Plano Verão Completo em PDF" w={1600} h={1200} prioridade />
    <ul className="lista"><li>56 dias planejados: 40 treinos e 16 dias de descanso com alongamento</li><li>Um dia para cada parte: pernas, braços, core e corpo todo</li><li>Só pede duas garrafas de água e uma cadeira firme</li></ul>
    <p className="preco"><strong>{reais(OFERTA.upsell.preco)}</strong><span>pagamento único</span></p>
    <BotoesOferta url={LINKS.upsell} variavel="NEXT_PUBLIC_UPSELL_URL" texto="QUERO MAIS 8 SEMANAS" recusar="Não, quero só o desafio de 28 dias" para="/ultima-chance" nome={OFERTA.upsell.nome} valor={OFERTA.upsell.preco} />
    <p className="miudo">Garantia de 7 dias. Dizer não aqui não muda nada na sua compra.</p></main><Rodape /></>;
}

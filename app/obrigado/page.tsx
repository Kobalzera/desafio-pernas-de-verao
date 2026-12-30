import type { Metadata } from "next";
import { EMPRESA } from "../../lib/config.ts";
import { Boneco } from "../../components/Boneco.tsx";
import { Compra } from "../../components/Compra.tsx";
import { Rodape } from "../../components/Rodape.tsx";
export const metadata: Metadata = { title: "Obrigada pela compra", robots: { index: false } };
export default function Obrigado() {
  return <><Compra /><main className="cx venda"><h1>O seu acesso vai para o seu e-mail</h1>
    <p className="sub">Assim que o pagamento é aprovado, você recebe o link do desafio e o plano em PDF.</p>
    <div className="cena"><Boneco id="bracos-cima" nome="Braços para cima" /></div>
    <ol className="passos"><li>Abra o e-mail com o assunto “O seu Desafio Pernas de Verão chegou”.</li><li>Não achou? Olhe na caixa de spam e na aba Promoções.</li><li>Toque em “Abrir o meu desafio” e faça o teste do dia 1. Reserve uns 15 minutos.</li></ol>
    <p>Se não chegar em 15 minutos após a aprovação, escreva para {EMPRESA.email}.</p></main><Rodape /></>;
}

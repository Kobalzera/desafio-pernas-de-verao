import { EMPRESA } from "../../lib/config.ts";
import { Rodape } from "../../components/Rodape.tsx";
export const metadata = { title: "Termos de uso" };
export default function T() {
  return <><main className="cx texto"><h1>Termos de uso</h1>
    <p>Produto digital vendido por {EMPRESA.razao}, CNPJ {EMPRESA.cnpj}.</p>
    <h2>O que você compra</h2><p>Plano de exercícios em PDF e página com timer, para uso pessoal. É proibido revender ou distribuir.</p>
    <h2>Saúde</h2><p>O conteúdo é educativo e não substitui avaliação de profissional de educação física ou médica. Fale com um profissional antes de começar se você está grávida, no pós-parto, tem lesão, pressão alta, problema no coração ou qualquer condição em tratamento. Pare se sentir dor, tontura ou falta de ar.</p>
    <h2>Resultados</h2><p>Cada corpo responde de um jeito. Não prometemos mudança corporal nem prazo de resultado.</p>
    <h2>Garantia e reembolso</h2><p>Você pode pedir o reembolso integral em até 7 dias da compra, sem explicar o motivo, pelo e-mail {EMPRESA.email} ou pela plataforma de pagamento.</p>
    <h2>Acesso</h2><p>O link recebido por e-mail é pessoal. O acesso pode ser encerrado em caso de reembolso.</p></main><Rodape /></>;
}

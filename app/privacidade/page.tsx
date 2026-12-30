import { EMPRESA } from "../../lib/config.ts";
import { Rodape } from "../../components/Rodape.tsx";
export const metadata = { title: "Política de privacidade" };
export default function P() {
  return <><main className="cx texto"><h1>Política de privacidade</h1>
    <p>Responsável pelos dados: {EMPRESA.razao}, CNPJ {EMPRESA.cnpj}. Contato: {EMPRESA.email}.</p>
    <h2>Quiz</h2><p>As respostas ficam guardadas no seu navegador e servem para montar o plano. O quiz não pede nome nem e-mail. Se você comprar, um código com o nível e a versão do treino segue para o checkout, para o acesso chegar certo.</p>
    <p>A resposta sobre dor no joelho serve só para trocar exercícios. Ela não é enviada como evento para a Meta.</p>
    <h2>Compra</h2><p>O pagamento é feito na plataforma de pagamento, que recebe os seus dados de compra e nos informa nome, e-mail e produtos comprados. Usamos isso para enviar o acesso e atender o suporte. O envio do e-mail é feito por um serviço contratado.</p>
    <h2>Área do aluno</h2><p>Dias concluídos e resultados dos testes ficam só no seu aparelho.</p>
    <h2>Medição de anúncios</h2><p>Usamos o Pixel da Meta para saber quais anúncios trazem visitas e compras. Ele usa cookies. Você pode bloqueá-los no navegador e nas preferências de anúncios da sua conta na Meta. A área do aluno não usa o pixel.</p>
    <h2>Os seus direitos</h2><p>Pela LGPD (Lei 13.709/2018), você pode pedir acesso, correção ou exclusão dos seus dados pelo e-mail de contato.</p></main><Rodape /></>;
}

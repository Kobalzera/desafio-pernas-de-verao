import { Quiz } from "../components/Quiz.tsx";
import { Boneco } from "../components/Boneco.tsx";
import { Rodape } from "../components/Rodape.tsx";
import { Contagem } from "../components/Contagem.tsx";
export default function Inicio() {
  return <><main><Quiz>
    <header className="abre"><div className="cx">
      <p className="marca">Desafio Pernas de Verão</p>
      <h1>10 minutos por dia, na sala, por 28 dias.</h1>
      <p>Treino sem equipamento para pernas e glúteos mais fortes. Responda 8 perguntas e veja o seu.</p>
      <Contagem />
      <div className="cena"><Boneco id="agachamento-livre" nome="Agachamento livre" /></div>
    </div></header>
  </Quiz><p className="cx miudo centro">O quiz é grátis e não pede e-mail. O desafio completo custa R$ 27, pagamento único.</p></main><Rodape /></>;
}

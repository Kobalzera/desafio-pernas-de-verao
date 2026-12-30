# Estratégia: referências, oferta, público, voz e revisão da página

## 1. O que as referências mostram (vistas em 30/12/2026)

| Referência | O que vi | Situação |
|---|---|---|
| funil-calistenia-africana.vercel.app | Tela inicial no navegador. Perguntas e oferta lidas no código público da página | O quiz não avançou no meu navegador |
| desafiobatista.online (vai para metododobaptista.xpages.co) | Quiz completo, 22 telas, até o vídeo final | Percorrido com respostas genéricas |
| portalevolua.online/bumbum-africano | Página direta completa, com planos | Lida inteira |
| truquedacavala.site | Nada | O site bloqueia acesso automatizado |
| Biblioteca de Anúncios da Meta | Nada | Bloqueada pela rede deste ambiente. Os números de anúncios são os do seu briefing |

### Estrutura do quiz (os dois funis são quase iguais)

1. Promessa corporal em 28 dias, 8 ou 12 minutos por dia, um botão, "apenas um teste gratuito por pessoa".
2. Tela de autoridade do treinador.
3. Perguntas de insatisfação: satisfação com o corpo, o que incomoda no espelho, roupa que deixou de usar.
4. Perguntas de crença: acredita que é possível, tentaria um método assim.
5. Rotina: minutos por dia, frequência, refeições, idade.
6. Tela informativa sobre "glúteo adormecido", depois "diagnóstico concluído".
7. Escolha do "bumbum dos sonhos", maior obstáculo, compromisso.
8. Carregamento de 28 dias, vídeo de vendas e a oferta.

O quiz não pediu nome nem e-mail.

### Ofertas

| Funil | Preço real | Âncora | Bônus | Checkout |
|---|---|---|---|---|
| Família de 28 dias | R$ 37,90 | "De R$ 297" | 4 bônus com valores declarados de R$ 95, R$ 67, R$ 37 e R$ 219 | Kirvano em um, Payt em outro. O código cita teste com dois order bumps (R$ 19,90 e R$ 29,90) e cupom de 50% para quem tenta sair |
| Portal Evolua (21 dias) | R$ 3,99 (básico) e R$ 10 (completo) | Nenhuma | 6 bônus e aplicativo | Oferta de R$ 7,99 para quem escolhe o básico |

**Ajuste no briefing:** o preço ativo que vi é R$ 37,90. R$ 95 e R$ 219 são valores atribuídos a bônus. R$ 37 e R$ 67 aparecem como valor de bônus e também em nomes de eventos de planos no código, o que sugere uma versão com dois planos.

### Onde a nossa versão é melhor

| Eles | Nós |
|---|---|
| Preço só depois do vídeo | Preço na primeira tela e no topo do resultado |
| 16 perguntas, várias sobre insegurança | 8 perguntas sobre rotina, força e joelho |
| O plano não mostra diferença pelas respostas | Nível calculado, versão para o joelho e prévia do dia 1 |
| Promessa de mudança corporal | Teste de força no dia 1 e no dia 28 |
| "Só resta 1 vaga" em produto digital | Nenhuma escassez. A contagem usa uma data real |
| Autoridade e depoimentos difíceis de checar | Espaço para depoimento real e revisão com CREF |

## 2. Validação da oferta

**Veredito: a oferta se sustenta, com risco médio.** Promessa clara, prazo curto, entrega em minutos e conta que fecha.

| Critério | Avaliação |
|---|---|
| Promessa entendida em 3 segundos | Sim: "10 minutos por dia, na sala, por 28 dias" |
| Prazo e mecanismo | Sim: 28 dias, plano por nível e teste no fim |
| Bônus quebram objeções | Sim: tempo, desistência e ânimo |
| Preço | Abaixo dos R$ 37,90 da família e acima dos R$ 3,99 a R$ 10 do Portal Evolua |
| Back-end | Continuação natural do desafio |

**Conta do CPA:** refiz e fecha. Ticket médio de R$ 35,10, receita líquida de R$ 28,52, ROAS de empate de 1,23 e CPA alvo de R$ 19,96 (70%). Dois pontos de atenção:

- O downsell não entrou na conta. Com a sua hipótese, soma cerca de R$ 2 por venda.
- A conta não reserva reembolso. Com 3% de reserva, o CPA máximo cai para cerca de R$ 27,50.

As taxas de aceitação são hipóteses. Troque pelos números reais depois das primeiras 30 vendas.

### O que ajustei, e por quê

1. **Dias de descanso.** Dos 28 dias, 20 são de treino, 7 de descanso com alongamento e 1 de teste final. O briefing já previa alongamentos nos dias de descanso; deixei isso claro no FAQ.
2. **"Às vezes" no joelho também recebe a versão adaptada.** O briefing pedia só no "Sim". É mais seguro.
3. **Dia 1 leva cerca de 15 minutos**, por causa do teste. O plano avisa.
4. **Tempo das semanas por nível.** O 40/20 da semana 3 vale para todos. Nas outras, iniciantes têm mais pausa. Todo treino fecha em 10 minutos.
5. **"Faltam 6 semanas" já não é exato.** Em 30/12 faltam 38 dias para o sábado de carnaval (06/02/2027). Os criativos usam o número de dias.
6. **Criei o conteúdo dos order bumps, do upsell e do downsell**, para você não vender algo sem entrega.

### Decisão sua: o preço riscado

Mantive "R$ 67" riscado porque está na sua copy. Se o produto nunca foi vendido por R$ 67, isso pode ser tratado como propaganda enganosa (CDC, art. 37). Para esconder, troque `precoDe` por `null` em `lib/config.ts`. **Recomendo esconder até existir venda real a R$ 67.**

## 3. Público

Hipóteses, sem dado de compradora ainda.

**Quem é:** mulher de 25 a 50 anos, rotina cheia, que já tentou academia ou treino de vídeo e parou. Compra agora porque o verão e o carnaval dão uma data.

| Persona | Contexto | O que precisa ouvir | Objeção |
|---|---|---|---|
| Carla, 34, trabalha fora e tem filho pequeno | Sobra o fim da noite, na sala | "10 minutos, sem sair de casa" | "Não tenho tempo" |
| Renata, 45, parada há anos | Sente o joelho e tem receio de se machucar | "Tem versão sem agachamento profundo" | "Não é para a minha idade" |
| Bia, 28, começa e para | Já salvou dezenas de vídeos | "O plano diz o que fazer hoje" | "Vou desistir de novo" |

**Frases prováveis (exemplos, valide nos comentários):** "eu começo e não continuo", "academia não cabe no meu dia", "não sei que exercício fazer", "queria chegar no carnaval com mais disposição".

**Para quem não é:** quem tem lesão em tratamento, quem busca mudança corporal com prazo, quem treina pesado, gestantes sem liberação médica.

## 4. Voz da marca

Uma amiga organizada que treina na sala: direta, animada, sem bronca.

| Usamos | Evitamos |
|---|---|
| "Hoje são só 10 minutos." | "Sem desculpas!" |
| forte, firme, constante, dia feito | seca, empina, corpo dos sonhos |
| "Compare só com o seu dia 1." | antes e depois, comparação com outras |
| "Cinco minutos contam." | "Última chance", "só hoje" |

Frases curtas, números concretos, no máximo uma exclamação por texto. Emojis só no Instagram.

## 5. Revisão da página de resultado

**Nota geral: 7,5.** Os três maiores limites:

1. **Falta prova.** Sem depoimento, a página depende da prévia do dia 1. Consiga de 5 a 10 testadoras antes de aumentar a verba.
2. **Imagens ainda são placeholders.** Coloque pelo menos o mockup e os três bônus antes de anunciar.
3. **Falta quem assina.** Nome e CREF do profissional que revisar o plano ajudam muito.

| Item | Nota | Correção |
|---|---|---|
| Primeira tela | 9 | Preço e garantia agora aparecem abaixo do botão |
| Coerência com o anúncio | 8 | Os criativos usam as mesmas frases |
| Promessa | 9 | Específica e sem promessa corporal |
| Linguagem | 8 | Bloco "Pelo que você respondeu" usa as respostas do quiz |
| Entregáveis | 7 | Falta o mockup |
| Prova | 2 | [DEPOIMENTO REAL] pendente |
| Oferta | 8 | Rever o preço riscado |
| Garantia | 9 | 7 dias, com explicação |
| FAQ | 9 | Somei "Tem treino pesado todo dia?" e "Por quanto tempo tenho acesso?" |
| Botões | 9 | Botão fixo no celular |
| Celular | 9 | Conferido em 390 px, sem estouro lateral |
| Checkout | Sem nota | Ainda não existe |

**Testes A/B, um por vez:** (1) R$ 27 contra R$ 19,90, medindo receita por visitante; (2) prévia do dia 1 antes ou depois da oferta, medindo início de checkout; (3) primeira tela com promessa ou direto na pergunta 1, medindo quiz concluído.

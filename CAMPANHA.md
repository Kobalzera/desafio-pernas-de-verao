# Campanha de teste no Meta Ads

## Números que mandam

| Número | Valor |
|---|---|
| Preço do front | R$ 27 |
| CPA alvo | R$ 19,96 |
| CPA máximo (empate) | R$ 28,52 |
| ROAS de empate | 1,23 |

O CPA máximo depende das suas taxas de order bump e upsell. Se só o front vender, a receita líquida é de cerca de R$ 21,70, e esse passa a ser o teto.

### Quanto a página precisa converter

| Custo por clique | Para o CPA alvo | Para empatar |
|---|---|---|
| R$ 0,60 | 3,0% dos cliques | 2,1% |
| R$ 1,00 | 5,0% | 3,5% |
| R$ 1,50 | 7,5% | 5,3% |

Com clique acima de R$ 1,50, a conta fica muito difícil. Troque o criativo antes de mexer na página.

## Antes de ligar

- [ ] Plano revisado por profissional com CREF
- [ ] Mockup e bônus no lugar dos placeholders
- [ ] Bloco de depoimentos preenchido ou retirado
- [ ] Compra de teste feita por você: pagamento, e-mail, acesso e PDF
- [ ] Domínio verificado na Meta
- [ ] Pixel no site e na plataforma de pagamento, com o mesmo ID
- [ ] Um só `Purchase` por venda no Gerenciador de Eventos
- [ ] API de Conversões ligada na plataforma de pagamento
- [ ] Razão social, CNPJ e e-mail no rodapé

## Estrutura

```
Campanha: DPV | Vendas | Teste 01
  Objetivo: Vendas. Evento: Compra. Orçamento no conjunto.
└── Conjunto: BR | Mulheres 25-50 | Aberto | R$ 60 por dia
    ├── C01 Dez minutos no cronômetro (tempo)
    ├── C05 Contagem para o carnaval (data)
    └── C07 Teste do agachamento (teste)
```

- **Público:** Brasil, mulheres, 25 a 50 anos, sem interesses. O criativo faz a segmentação.
- **Posicionamentos:** Facebook e Instagram. Tire Audience Network e Messenger.
- **Orçamento:** R$ 60 por dia, cerca de 2 vezes o CPA máximo. Fica na sua faixa de R$ 50 a R$ 100.
- **Limite do primeiro teste:** R$ 180 em 3 dias.
- **Aprimoramentos automáticos do criativo:** desligados, para a Meta não alterar textos nem gerar corpos.
- **Início:** 7h, sem pausar à noite.

Os seus dois métodos divergem aqui. Um pede uma campanha por criativo; o outro aceita três no mesmo conjunto. Com até R$ 100 por dia, um conjunto com três é o que cabe. Se um criativo tomar mais de 70% da verba no primeiro dia, coloque os outros em conjuntos próprios de R$ 30.

### Segundo conjunto, só se o primeiro não entregar

BR, mulheres 25-50, interesses em exercício em casa e treino funcional, R$ 40 por dia, com os mesmos criativos.

### Remarketing, só depois de 1.000 visitas

Quem concluiu o quiz ou iniciou checkout nos últimos 7 dias, sem compra. R$ 15 a R$ 20 por dia, com os criativos 4 e 8.

## Regras de corte

| Situação | Decisão |
|---|---|
| Criativo gastou R$ 28,50 sem venda | Pausar |
| Criativo gastou R$ 57 com 1 venda | Pausar. O CPA está em 2 vezes o máximo |
| Gastou R$ 100 no total, nenhuma venda | Parar a campanha e achar o vazamento na tabela abaixo |
| CPA entre R$ 20 e R$ 28,50 | Manter. Melhorar order bump e checkout antes do criativo |
| CPA até R$ 20 com 3 vendas ou mais | Vencedor. Escalar |
| CPA acima de R$ 28,50 depois de R$ 180 | Encerrar o teste. Trocar os três criativos |

Uma venda é sinal, não é validação. Mude uma coisa por vez.

## Onde está o vazamento

Referências aproximadas. O que decide é o seu CPA.

| Etapa | Onde ver | Ponto de atenção | O que mexer |
|---|---|---|---|
| Anúncio para clique | CTR do link | Abaixo de 1% | Gancho dos 3 primeiros segundos |
| Clique para página | Visualizações da página ÷ cliques | Abaixo de 60% | Velocidade, link, domínio |
| Página para quiz | `QuizIniciado` ÷ PageView | Abaixo de 50% | Primeira tela |
| Quiz até o fim | `QuizConcluido` ÷ `QuizIniciado` | Abaixo de 60% | Pergunta em que a pessoa para |
| Resultado para checkout | `InitiateCheckout` ÷ `ViewContent` | Abaixo de 10% | Prova, mockup, preço |
| Checkout para compra | `Purchase` ÷ `InitiateCheckout` | Abaixo de 40% | Pix em destaque, menos campos |

## Escala

1. Aumente 20% a 30% a cada 2 ou 3 dias enquanto o CPA ficar abaixo de R$ 20.
2. Passou de R$ 28,50 por dois dias? Volte ao orçamento anterior.
3. Suba dois criativos novos por semana, partindo do vencedor.

## Calendário

| Período | Foco |
|---|---|
| Até 09/01 | Ângulo da data. É a última janela para terminar antes do carnaval |
| 10/01 a 05/02 | Tempo e teste. Na data, só "comece hoje" |
| De 06/02 em diante | Sai o carnaval. Entram os criativos 11 e 12, e a contagem do site muda ou some |

Janeiro e as semanas antes do carnaval costumam ter mais concorrência neste nicho. O briefing já mostra a família de anúncios crescendo em dezembro.

## Risco de política da Meta

- Anúncios de treino podem ser restritos por imagem corporal negativa. Use só o boneco.
- A resposta sobre dor no joelho não vai para o pixel. Não crie evento nem público com ela.

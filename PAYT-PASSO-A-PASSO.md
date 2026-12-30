# Payt: o que será criado

**Nada foi criado na sua conta.** Este é o plano para você aprovar. Para eu executar, preciso do seu "sim" e do seu Chrome conectado e logado na Payt.

## 1. Produtos

Todos: produto digital, categoria Educacional, garantia de 7 dias, imagem 1024x1024 (`produto-checkout`). A Payt pede descrição com pelo menos 200 caracteres.

| Nome na Payt (use exatamente este) | Preço | Descrição na fatura |
|---|---|---|
| Desafio Pernas de Verão | R$ 27,00 | PERNASVERAO |
| Abdômen e postura em 7 minutos | R$ 9,90 | ABDOMEN7MIN |
| Treino com mini band por 28 dias | R$ 12,90 | MINIBAND28 |
| Verão Completo: mais 8 semanas | R$ 27,00 | VERAOCOMPL |
| As próximas 4 semanas | R$ 14,90 | PROX4SEMANAS |

**Descrições**

- **Desafio Pernas de Verão:** Plano de treino de 28 dias para pernas e glúteos, com 10 minutos por dia, em casa e sem equipamento. Vem em 3 níveis, com timer, teste no dia 1 e no dia 28, 7 alongamentos, treino de 5 minutos, calendário e roteiro de motivação. Não substitui avaliação profissional.
- **Abdômen e postura em 7 minutos:** Plano de 28 dias em PDF com treinos de 7 minutos para abdômen e postura, sem equipamento. Traz circuitos ilustrados, versão mais fácil e mais difícil de cada exercício e dias de descanso com alongamento. Não substitui avaliação profissional.
- **Treino com mini band por 28 dias:** Plano de 28 dias em PDF com treinos de 10 minutos usando um elástico circular (mini band), que não está incluso. Traz 8 exercícios ilustrados para pernas, glúteos e costas, com versões mais fáceis e mais difíceis. Não substitui avaliação profissional.
- **Verão Completo: mais 8 semanas:** Continuação do Desafio Pernas de Verão com 56 dias planejados: 40 treinos de 10 minutos para pernas, braços e core e 16 dias de descanso com alongamento. Plano em PDF ilustrado. Pede duas garrafas de água e uma cadeira. Não substitui avaliação profissional.
- **As próximas 4 semanas:** Continuação do Desafio Pernas de Verão com 28 dias planejados: 20 treinos de 10 minutos para pernas, braços e core e 8 dias de descanso com alongamento. Plano em PDF ilustrado. Pede duas garrafas de água e uma cadeira. Não substitui avaliação profissional.

## 2. Order bumps

Ligue Cartão, Pix e Boleto em cada bump. Sem isso a Payt não salva. No checkout, o boleto fica desligado.

| Título | Texto | Botão |
|---|---|---|
| SIM! Quero Abdômen e postura por R$ 9,90 | 7 minutos por dia, por 28 dias, para fazer junto com o desafio. Sem equipamento. | Sim, eu quero! |
| SIM! Quero o treino com mini band por R$ 12,90 | 28 dias com elástico para variar o treino de pernas e glúteos. O elástico não está incluso. | Sim, eu quero! |

## 3. Upsell e downsell

O site já tem `/oferta-especial`, `/ultima-chance` e `/obrigado`.

- **Compra com um clique:** use a página de upsell da própria Payt, com o texto abaixo.
- **Páginas do site:** redirecione o pós-compra para `https://desafio-pernas-de-verao.vercel.app/oferta-especial` e coloque os checkouts em `NEXT_PUBLIC_UPSELL_URL` e `NEXT_PUBLIC_DOWNSELL_URL`. A pessoa paga de novo, o que costuma reduzir a aceitação.

Upsell na Payt: "{first_name}, e depois do dia 28? O Verão Completo traz mais 8 semanas de treinos de 10 minutos, com pernas, braços e core. R$ 27, pagamento único. O acesso chega por e-mail."

Downsell: "Prefere um passo menor? Leve só as próximas 4 semanas por R$ 14,90."

Tirei do modelo da skill a frase "oferta liberada só nesta página". Só use se for verdade.

## 4. Checkout

O modelo é o último checkout criado na conta. Estude e anote a configuração dele antes, sem editar nada, e duplique se a Payt permitir. A lista abaixo é a reserva, para o que o modelo não definir:

- Layout BlackWhite no computador e no celular
- Cartão e Pix ligados, boleto desligado, Pix com 24 horas
- Tema branco e banner 980x360 (`banner-checkout` em IMAGENS-CHATGPT.md)
- Os dois order bumps e o upsell ligados
- Campo de Pixel vazio por enquanto. Quando tiver o ID, cole no campo de Pixel do checkout, com o evento Compra ligado. Não use o Pixel do modelo
- Sem contador, sem notificação de compra e sem prova social falsa
- O script do checkout da Vó esconde nome e CPF. O nosso e-mail funciona sem o nome

Depois de salvar, recarregue e confira tudo.

## 5. Webhook (postback)

1. Em `.env`, defina `WEBHOOK_SECRET` com uma chave longa. Gere com `openssl rand -hex 32`.
2. Na Payt, crie o postback do evento de compra paga para:
   `https://desafio-pernas-de-verao.vercel.app/api/webhook?chave=SUA_CHAVE`
3. Preencha `PRODUTOS_MAP` com os códigos dos produtos.
4. Faça uma compra de teste com o seu cartão e confira no e-mail: link, nível, PDF e order bumps.

**A confirmar no teste:** escrevi a leitura do postback de forma tolerante, mas não tive um postback real da Payt para validar os campos. Confira dois pontos:

- **O nível do quiz.** O site manda um código no parâmetro `src` da URL do checkout. Se ele não voltar no postback, a aluna escolhe o nível ao abrir o desafio. Nada quebra. Para tentar outro parâmetro, mude `NEXT_PUBLIC_PARAM_QUIZ`.
- **Os order bumps.** Se eles vierem em um campo diferente, o acesso chega só com o desafio. Guarde o postback de teste para eu ajustar.

## 6. Área de membros da Payt

É opcional: o site já entrega timer, plano e PDFs. Se quiser usar as duas, crie um curso por produto e suba os PDFs de `entregaveis/`. Todos têm menos de 3,8 MB. Como a Payt tem um arquivo por aula, suba os 3 níveis e as 3 versões para o joelho em aulas separadas.

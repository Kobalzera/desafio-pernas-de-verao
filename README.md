# Desafio Pernas de Verão

Funil completo: quiz, resultado com oferta, upsell, downsell, obrigado, área da aluna com timer, webhook e PDFs. Feito em Next.js, sem banco de dados.

## Rodar no seu computador

Precisa do Node 22.18 ou mais novo.

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Abra http://localhost:3000. Para ver a área da aluna sem comprar, rode em outro terminal e abra o link que aparecer (nível 2, sem dor no joelho):

```bash
node --env-file-if-exists=.env.local scripts/token-demo.mjs 2 0
```

## Páginas

| Rota | O que é |
|---|---|
| `/` | Quiz: 8 perguntas e o carregamento |
| `/resultado?nivel=1`, `2` ou `3` | Página de vendas |
| `/oferta-especial` (upsell), `/ultima-chance` (downsell), `/obrigado` | Pós-compra |
| `/plano?token=...` | Área da aluna |
| `/privacidade`, `/termos` | Modelos. Peça revisão jurídica |
| `/api/webhook` | Recebe a venda e envia o e-mail |
| `/api/pdf` | Entrega os PDFs só para quem comprou |

## Variáveis

Todas estão explicadas em `.env.example`. As que começam com `NEXT_PUBLIC_` entram no site durante o build: **mudou, faça um novo deploy**.

| Variável | Para quê | Obrigatória para vender |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Endereço do site, usado no link do e-mail | Sim |
| `NEXT_PUBLIC_CHECKOUT_URL` | Botões de compra | Sim |
| `NEXT_PUBLIC_UPSELL_URL`, `NEXT_PUBLIC_DOWNSELL_URL` | Ofertas pós-compra | Se usar as páginas do site |
| `NEXT_PUBLIC_PIXEL_ID` | Meta Pixel | Para anunciar |
| `NEXT_PUBLIC_RAZAO_SOCIAL`, `NEXT_PUBLIC_CNPJ`, `NEXT_PUBLIC_EMAIL_SUPORTE` | Rodapé, termos e e-mails | Sim |
| `NEXT_PUBLIC_DATA_EVENTO`, `NEXT_PUBLIC_NOME_EVENTO` | Contagem regressiva | Não |
| `TOKEN_SECRET` | Assina os acessos. Se mudar, os links antigos param | Sim |
| `WEBHOOK_SECRET` | Protege o webhook | Sim |
| `RESEND_API_KEY`, `EMAIL_REMETENTE` | Envio do e-mail pelo Resend | Sim |
| `PRODUTOS_MAP` | Liga o código da plataforma ao produto | Recomendada |
| `PEDIDOS_REVOGADOS` | Corta o acesso de pedidos reembolsados | Não |

## Editar o conteúdo

| Quero mudar | Arquivo | Depois |
|---|---|---|
| Preços e preço riscado | `lib/config.ts` | Mude também na plataforma |
| Perguntas do quiz e regra de nível | `lib/quiz.ts` | |
| Texto da página de vendas | `app/resultado/page.tsx` | |
| Depoimentos | `data/depoimentos.json` | Formato: `[{"texto":"...","nome":"..."}]` |
| Instruções dos exercícios | `data/exercicios.json` | `npm run pdfs` |
| Alongamentos, aquecimento, bônus | `data/alongamentos.json`, `data/aquecimentos.json`, `data/bonus.json` | `npm run pdfs` |
| Um dia do plano | `data/planos.json` | `npm run pdfs` |
| A lógica das semanas | `scripts/gerar-planos.mjs` | `npm run planos` e `npm run pdfs` |
| Order bumps e upsell | `data/exercicios-extras.json`, `data/planos-extras.json` | `npm run pdfs` |

`npm run planos` refaz `planos.json` e `planos-extras.json` e apaga o que você editou neles à mão.

Os PDFs ficam em `entregaveis/`. `npm run pdfs` usa o Google Chrome instalado e avisa se algum texto vazar da página. Se ele não achar o Chrome, defina `CHROME_PATH`.

## Imagens

Gere as imagens no ChatGPT com os prompts de IMAGENS-CHATGPT.md, salve com os nomes indicados nas pastas indicadas e rode o projeto de novo.

O projeto converte para WebP e troca os placeholders sozinho. Para atualizar os ✅ da lista: `npm run lista-imagens`. A capa do PDF exige `npm run pdfs`.

## Pixel

| Evento | Quando |
|---|---|
| `PageView` | Em cada página, menos na área da aluna |
| `QuizIniciado`, `QuizConcluido` | Primeira resposta e fim do quiz (eventos próprios) |
| `ViewContent` | Página de resultado |
| `InitiateCheckout` | Clique nos botões de compra |
| `Purchase` | Enviado pela plataforma de pagamento |

Para o site enviar o `Purchase`, use `NEXT_PUBLIC_PIXEL_PURCHASE_NO_OBRIGADO=1` e faça a plataforma redirecionar para `/obrigado?pedido=NUMERO&valor=27`. Não ligue os dois ao mesmo tempo.

A resposta sobre dor no joelho nunca vai para o pixel nem para a URL da página. No link do checkout ela vira uma letra dentro de um código neutro (`dpv2b10`).

## Deploy na Vercel

No ar em https://desafio-pernas-de-verao.vercel.app (projeto `desafio-pernas-de-verao`).

O projeto **ainda não está ligado ao GitHub**: enviar código não publica nada. O deploy atual baixa um commit fixo do repositório público, então deixa de compilar do zero se o repositório ficar privado. Para resolver os dois pontos:

1. Na Vercel, abra o projeto, depois Settings, Git.
2. Instale o app da Vercel no GitHub e conecte `Kobalzera/desafio-pernas-de-verao`.
3. Em Settings, Build and Deployment, desligue o Install Command personalizado (`sh baixar.sh`).

Depois disso, cada envio para `main` publica sozinho.

### Trocar o Pixel de exemplo

1. Na Vercel: projeto, Settings, Environment Variables, `NEXT_PUBLIC_PIXEL_ID`. Troque `000000000000000` pelo seu ID e salve.
2. Em Deployments, abra o menu do último deploy e clique em Redeploy. Sem isso o ID antigo continua no site.
3. Na Payt, cole o mesmo ID no campo de Pixel do checkout.

## Testes

```bash
npm run teste
```

## Limites que vale conhecer

- O progresso fica no aparelho da aluna. Trocou de celular, começa a marcar de novo.
- O reembolso não corta o acesso sozinho. Coloque o número do pedido em `PEDIDOS_REVOGADOS`.
- Cada compra gera um link próprio. O upsell chega em outro e-mail.

## Outros arquivos

`ESTRATEGIA.md` (referências, oferta, público, voz, revisão), `CRIATIVOS.md`, `CAMPANHA.md`, `IMAGENS-CHATGPT.md`, `PAYT-PASSO-A-PASSO.md`.

# Imagens para gerar no ChatGPT

Status: 0 de 26 imagens prontas. ✅ pronta, ⬜ falta. Para atualizar os status: `npm run lista-imagens`.

## Como fazer

1. Abra uma conversa nova no ChatGPT e cole um prompt por vez.
2. Confira se o texto está legível e se não há rosto real nem logo. Se algo estiver errado, peça um ajuste.
3. Baixe e salve com o nome exato da tabela, em PNG ou JPG, na pasta indicada.
4. Rode `npm run dev` ou `npm run build`. O site converte para WebP e troca o placeholder sozinho.
5. O ChatGPT pode entregar em outra proporção. Corte para o tamanho indicado antes de salvar.

## Tabela geral

| Status | Arquivo | Pasta | Onde é usada | Tamanho |
|---|---|---|---|---|
| ⬜ | `mockup-produto.png` | `public/img/` | Resultado, “O que você recebe” | 1600x1200 |
| ⬜ | `mockup-celular.png` | `public/img/` | Checkout e anúncios (reserva) | 1600x1200 |
| ⬜ | `mockup-tablet.png` | `public/img/` | Checkout e anúncios (reserva) | 1600x1200 |
| ⬜ | `mockup-impresso.png` | `public/img/` | Checkout e anúncios (reserva) | 1600x1200 |
| ⬜ | `capa-pdf.png` | `public/img/` | Capa dos planos em PDF (rode npm run pdfs depois) | 1240x1754 |
| ⬜ | `bonus-treino-5min.png` | `public/img/` | Bônus 1 | 600x600 |
| ⬜ | `bonus-calendario.png` | `public/img/` | Bônus 2 | 600x600 |
| ⬜ | `bonus-motivacao.png` | `public/img/` | Bônus 3 | 600x600 |
| ⬜ | `secao-semanas.png` | `public/img/` | Resultado, “Como são as 4 semanas” | 1600x700 |
| ⬜ | `mockup-verao-completo.png` | `public/img/` | Upsell | 1600x1200 |
| ⬜ | `mockup-proximas-4-semanas.png` | `public/img/` | Downsell | 1600x1200 |
| ⬜ | `bump-abdomen.png` | `public/img/` | Order bump 1, no checkout | 600x600 |
| ⬜ | `bump-mini-band.png` | `public/img/` | Order bump 2, no checkout | 600x600 |
| ⬜ | `produto-checkout.png` | `public/img/` | Imagem do produto na Payt | 1024x1024 |
| ⬜ | `banner-checkout.png` | `public/img/` | Topo do checkout da Payt | 980x360 |
| ⬜ | `compartilhamento.png` | `public/img/` | Prévia do link (WhatsApp, redes) | 1200x630 |
| ⬜ | `c01-dez-minutos-feed.png` | `criativos/` | Criativo 1, estático | 1080x1350 |
| ⬜ | `c01-dez-minutos-reels.png` | `criativos/` | Criativo 1, capa de Reels | 1080x1920 |
| ⬜ | `c05-carnaval-feed.png` | `criativos/` | Criativo 5, estático (troque o número de dias) | 1080x1350 |
| ⬜ | `c05-carnaval-reels.png` | `criativos/` | Criativo 5, capa de Reels (troque o número de dias) | 1080x1920 |
| ⬜ | `c03-quanto-tempo-feed.png` | `criativos/` | Criativo 3, estático | 1080x1350 |
| ⬜ | `c03-quanto-tempo-reels.png` | `criativos/` | Criativo 3, capa de Reels | 1080x1920 |
| ⬜ | `c07-agachamentos-feed.png` | `criativos/` | Criativo 7, estático | 1080x1350 |
| ⬜ | `c07-agachamentos-reels.png` | `criativos/` | Criativo 7, capa de Reels | 1080x1920 |
| ⬜ | `c09-dia-1-feed.png` | `criativos/` | Criativo 9, estático | 1080x1350 |
| ⬜ | `c09-dia-1-reels.png` | `criativos/` | Criativo 9, capa de Reels | 1080x1920 |

## Prompts prontos

### mockup-produto.png

```text
Crie uma imagem na proporção 1600x1200. Mockup do produto sobre uma mesa clara cor de areia, visto de frente e um pouco de cima: um celular com um timer de treino grande, um tablet com um calendário de 28 quadrados e um caderno impresso A4 com capa azul-piscina. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. O boneco aparece na capa impressa, agachando. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “Desafio Pernas de Verão” na capa impressa, “40” na tela do celular. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### mockup-celular.png

```text
Crie uma imagem na proporção 1600x1200. Um celular em pé, sem marca, em fundo azul-piscina liso. Na tela, um timer de treino com número grande e o boneco em posição de ponte de glúteo. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “29” na tela. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### mockup-tablet.png

```text
Crie uma imagem na proporção 1600x1200. Um tablet deitado, sem marca, em fundo areia. Na tela, um calendário de 28 quadrados, com os cinco primeiros pintados de verde-petróleo. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “28 dias” no topo da tela. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### mockup-impresso.png

```text
Crie uma imagem na proporção 1600x1200. Plano impresso em A4, encadernado com espiral, sobre um tapete de treino coral, com uma garrafa de água ao lado. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. O boneco aparece na capa, agachando. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “Desafio Pernas de Verão” na capa. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### capa-pdf.png

```text
Crie uma imagem na proporção 1240x1754. Capa vertical de caderno de treino. Fundo azul-piscina liso, com um grande sol cor de areia na metade de baixo. Na frente do sol, o boneco agachando com os braços à frente. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. Deixe o terço de cima totalmente vazio e liso: o título entra depois. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Não escreva nenhum texto na imagem. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### bonus-treino-5min.png

```text
Crie uma imagem na proporção 600x600. Ícone 3D: um cronômetro coral redondo, de pé, sobre um tapete de treino enrolado azul-piscina, em fundo areia. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “5” no mostrador. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### bonus-calendario.png

```text
Crie uma imagem na proporção 600x600. Ícone 3D: uma porta de geladeira clara, com um calendário de 28 quadrados preso por um ímã coral em forma de sol. Alguns quadrados estão riscados. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “28 dias” no topo do calendário. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### bonus-motivacao.png

```text
Crie uma imagem na proporção 600x600. Ícone 3D: fones de ouvido coral com duas notas musicais e algumas serpentinas azul-piscina, em fundo areia. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Não escreva nenhum texto na imagem. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### secao-semanas.png

```text
Crie uma imagem na proporção 1600x700. Quatro bonecos iguais lado a lado sobre um piso cor de areia, cada um em um exercício: ponte de glúteo no chão, agachamento sumô de frente, afundo para trás de lado, prancha de lado. Espaço livre entre eles. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Não escreva nenhum texto na imagem. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### mockup-verao-completo.png

```text
Crie uma imagem na proporção 1600x1200. Mockup de um plano impresso em A4, grosso, em pé, ao lado de duas garrafas de água e uma cadeira de madeira. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. O boneco aparece na capa, dando um soco à frente. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “Verão Completo” e “+8 semanas” na capa. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### mockup-proximas-4-semanas.png

```text
Crie uma imagem na proporção 1600x1200. Mockup de um plano impresso em A4, fino, sobre um tapete de treino. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. O boneco aparece na capa, com os braços para cima. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “As próximas 4 semanas” na capa. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### bump-abdomen.png

```text
Crie uma imagem na proporção 600x600. O boneco em prancha com os antebraços no chão, visto de lado, em fundo areia. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “7 min”. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### bump-mini-band.png

```text
Crie uma imagem na proporção 600x600. O boneco de frente, em agachamento, com um elástico circular verde-petróleo acima dos joelhos, em fundo azul-piscina claro. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “Mini band”. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### produto-checkout.png

```text
Crie uma imagem na proporção 1024x1024. O boneco agachando com os braços à frente, centralizado, na frente de um grande sol cor de areia, em fundo azul-piscina liso. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “Desafio Pernas de Verão” no topo. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### banner-checkout.png

```text
Crie uma imagem na proporção 980x360. Banner horizontal. À esquerda, espaço para o título em fundo azul-piscina. À direita, o boneco agachando na frente de um sol cor de areia. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “Desafio Pernas de Verão” e “28 dias, 10 minutos por dia”. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### compartilhamento.png

```text
Crie uma imagem na proporção 1200x630. Fundo azul-piscina, com um grande sol cor de areia à direita e o boneco agachando na frente dele. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “10 minutos por dia, na sala, por 28 dias.” à esquerda. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### c01-dez-minutos-feed.png

```text
Crie uma imagem na proporção 1080x1350. Grade 2x2 com o boneco em quatro exercícios: agachamento, ponte, afundo e prancha. Um cronômetro redondo no centro. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “10:00” no cronômetro, “10 minutos. Sala. Sem equipamento.” embaixo. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### c01-dez-minutos-reels.png

```text
Crie uma imagem na proporção 1080x1920. O boneco em agachamento em uma sala com sofá e tapete. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. Deixe livres os 14% de cima e os 35% de baixo. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “10 minutos. Sala. Sem equipamento.”. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### c05-carnaval-feed.png

```text
Crie uma imagem na proporção 1080x1350. Calendário de parede grande, com serpentinas e confetes nas bordas e o boneco apontando para ele. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “Faltam 35 dias para o carnaval”. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### c05-carnaval-reels.png

```text
Crie uma imagem na proporção 1080x1920. O boneco amarrando o tênis em um tapete de treino, com confetes no chão. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. Deixe livres os 14% de cima e os 35% de baixo. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “Faltam 35 dias para o carnaval”. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### c03-quanto-tempo-feed.png

```text
Crie uma imagem na proporção 1080x1350. Celular sem marca, grande, no centro, em fundo coral. Na tela, uma pergunta de quiz com três botões claros. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “Quanto tempo você tem por dia?” e, nos botões, “5 min”, “10 min” e “15 min”. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### c03-quanto-tempo-reels.png

```text
Crie uma imagem na proporção 1080x1920. Três cronômetros 3D em fila, do menor para o maior, em fundo azul-piscina. Deixe livres os 14% de cima e os 35% de baixo. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “Quanto tempo você tem por dia?”. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### c07-agachamentos-feed.png

```text
Crie uma imagem na proporção 1080x1350. O boneco em agachamento, com um contador digital grande ao lado. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “Quantos agachamentos você faz sem parar?” e “12” no contador. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### c07-agachamentos-reels.png

```text
Crie uma imagem na proporção 1080x1920. O boneco em pé, pronto para agachar, com um contador digital zerado acima. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. Deixe livres os 14% de cima e os 35% de baixo. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “Teste agora” e “0” no contador. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### c09-dia-1-feed.png

```text
Crie uma imagem na proporção 1080x1350. Calendário de 28 quadrados preso em uma geladeira clara. Só o primeiro quadrado está riscado, com um canetão coral encostado ao lado. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “Dia 1 de 28” no topo. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### c09-dia-1-reels.png

```text
Crie uma imagem na proporção 1080x1920. Close de um calendário de 28 quadrados em uma geladeira, com um X coral no primeiro quadrado. Deixe livres os 14% de cima e os 35% de baixo. Ilustração 3D limpa, com luz suave de fim de tarde vinda da esquerda e sombra leve. Paleta: coral #FF6B5B, areia #F7E9D7, azul-piscina #2EC4B6 e verde-petróleo escuro #0F3D3E. Texto na imagem, em português, com fonte sem serifa bem grossa e legível: “Dia 1 de 28”. Não escreva mais nada. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

## Animações do boneco 3D, quadro a quadro

O site já mostra um boneco animado em SVG em todos os exercícios. As animações abaixo são opcionais e substituem o SVG.

O ChatGPT gera imagens paradas, então cada animação é feita com 4 quadros. Salve em `public/img/exercicios/quadros/` com os nomes `<arquivo>-1.png` a `<arquivo>-4.png`. O projeto junta os quadros sozinho. Se você comprar GIFs prontos com licença comercial, salve direto como `public/img/exercicios/<arquivo>.gif`.

Prompt base (gere o quadro 1, depois peça os outros na mesma conversa):

```text
Crie o quadro [1, 2, 3 ou 4] de uma animação do exercício "[NOME]". Posição: [DESCRIÇÃO DO QUADRO]. Boneco 3D articulado, de corpo neutro e cabeça lisa sem rosto, com regata azul-piscina, bermuda coral e tênis escuro. Fundo liso cor de areia #F7E9D7, mesma câmera, mesmo tamanho e mesma posição em todos os quadros. Proporção 4:3 (480x360 ou maior). Não escreva nenhum texto na imagem. Sem rostos de pessoas reais, sem logos de marcas, sem marca d'água. Não mostre comparação de corpos.
```

### Exercícios do desafio

| Status | Arquivo | Exercício | Quadro 1 | Quadro 2 | Quadro 3 | Quadro 4 |
|---|---|---|---|---|---|---|
| ⬜ | `agachamento-livre` | Agachamento livre | Pés na largura do quadril, pontas levemente para fora. | Metade do caminho até o quadro 3. | Leve o quadril para trás e para baixo, como quem vai sentar. | Igual ao quadro 2, voltando. |
| ⬜ | `ponte-gluteo` | Ponte de glúteo | Deite de costas, joelhos dobrados e pés no chão. | Metade do caminho até o quadro 3. | Contraia os glúteos e suba o quadril até alinhar joelho, quadril e ombro. | Igual ao quadro 2, voltando. |
| ⬜ | `abducao-deitada` | Abdução deitada | Deite de lado, com o corpo em linha reta e a cabeça apoiada no braço. | Metade do caminho até o quadro 3. | Suba a perna de cima com o pé apontado para a frente. | Igual ao quadro 2, voltando. |
| ⬜ | `panturrilha` | Elevação de panturrilha | Em pé, com as pontas dos dedos na parede. | Metade do caminho até o quadro 3. | Suba na ponta dos pés, com o peso no dedão. | Igual ao quadro 2, voltando. |
| ⬜ | `prancha` | Prancha | Apoie os antebraços no chão, com os cotovelos abaixo dos ombros. | Metade do caminho até o quadro 3. | Alinhe cabeça, quadril e calcanhares. | Igual ao quadro 2, voltando. |
| ⬜ | `agachamento-sumo` | Agachamento sumô | Afaste bem os pés, com as pontas para fora. | Metade do caminho até o quadro 3. | Desça com o tronco reto e os joelhos na direção dos pés. | Igual ao quadro 2, voltando. |
| ⬜ | `afundo-tras` | Afundo para trás | Em pé, dê um passo longo para trás. | Metade do caminho até o quadro 3. | Desça com o tronco reto, com o peso na perna da frente. | Igual ao quadro 2, voltando. |
| ⬜ | `ponte-unilateral` | Ponte unilateral | Na posição da ponte, estenda uma perna. | Metade do caminho até o quadro 3. | Suba o quadril com a força do pé que ficou no chão. | Igual ao quadro 2, voltando. |
| ⬜ | `coice` | Coice (donkey kick) | Em quatro apoios, mãos abaixo dos ombros e joelhos abaixo do quadril. | Metade do caminho até o quadro 3. | Com o joelho dobrado, empurre a sola do pé para o teto. | Igual ao quadro 2, voltando. |
| ⬜ | `isometria-parede` | Agachamento isométrico na parede | Encoste as costas na parede e dê dois passos à frente. | Metade do caminho até o quadro 3. | Escorregue para baixo até a altura do seu nível. | Igual ao quadro 2, voltando. |
| ⬜ | `afundo-alternado` | Afundo alternado | Dê um passo para trás com a perna direita e desça. | Metade do caminho até o quadro 3. | Volte ao centro. | Igual ao quadro 2, voltando. |
| ⬜ | `agachamento-pausa` | Agachamento com pausa | Desça como no agachamento livre. | Metade do caminho até o quadro 3. | Pare embaixo, sem relaxar. | Igual ao quadro 2, voltando. |
| ⬜ | `fire-hydrant` | Fire hydrant | Em quatro apoios, com o abdômen firme. | Metade do caminho até o quadro 3. | Abra o joelho para o lado, mantendo-o dobrado. | Igual ao quadro 2, voltando. |
| ⬜ | `agachamento-cadeira` | Sentar e levantar da cadeira | Fique de costas para uma cadeira firme, encostada na parede. | Metade do caminho até o quadro 3. | Sente devagar, sem se jogar. | Igual ao quadro 2, voltando. |
| ⬜ | `ponte-isometrica` | Ponte isométrica | Suba o quadril na posição da ponte. | Metade do caminho até o quadro 3. | Segure com os glúteos contraídos. | Igual ao quadro 2, voltando. |
| ⬜ | `ponte-marcha` | Ponte com marcha | Suba o quadril e segure. | Metade do caminho até o quadro 3. | Tire um pé do chão, trazendo o joelho para cima. | Igual ao quadro 2, voltando. |
| ⬜ | `abducao-em-pe` | Abdução em pé | Em pé, com a mão na parede. | Metade do caminho até o quadro 3. | Leve a perna para o lado, sem inclinar o tronco. | Igual ao quadro 2, voltando. |
| ⬜ | `extensao-em-pe` | Extensão de quadril em pé | De frente para a parede, com as duas mãos apoiadas. | Metade do caminho até o quadro 3. | Leve a perna estendida para trás, contraindo o glúteo. | Igual ao quadro 2, voltando. |
| ⬜ | `aducao-deitada` | Adução deitada | Deite de lado e passe a perna de cima à frente, com o pé no chão. | Metade do caminho até o quadro 3. | Suba a perna de baixo, estendida. | Igual ao quadro 2, voltando. |
| ⬜ | `ostra` | Ostra (clamshell) | Deite de lado, joelhos dobrados e pés juntos. | Metade do caminho até o quadro 3. | Abra o joelho de cima, com os pés colados. | Igual ao quadro 2, voltando. |
| ⬜ | `bom-dia` | Bom-dia | Em pé, mãos na cintura e joelhos destravados. | Metade do caminho até o quadro 3. | Leve o quadril para trás, com as costas retas. | Igual ao quadro 2, voltando. |
| ⬜ | `aviao` | Avião | Fique em um pé só, com o joelho destravado. | Metade do caminho até o quadro 3. | Incline o tronco enquanto a outra perna sobe para trás. | Igual ao quadro 2, voltando. |
| ⬜ | `passada-lateral` | Passada lateral | Dê um passo largo para o lado. | Metade do caminho até o quadro 3. | Dobre o joelho desse lado e leve o quadril para trás. | Igual ao quadro 2, voltando. |
| ⬜ | `perdigueiro` | Perdigueiro (bird dog) | Em quatro apoios, com as costas retas. | Metade do caminho até o quadro 3. | Estenda um braço e a perna oposta. | Igual ao quadro 2, voltando. |
| ⬜ | `extensao-lombar` | Extensão lombar curta | Deite de barriga para baixo, braços ao lado do corpo. | Metade do caminho até o quadro 3. | Suba o peito poucos centímetros, olhando para o chão. | Igual ao quadro 2, voltando. |
| ⬜ | `prancha-lateral` | Prancha lateral | De lado, com o antebraço no chão abaixo do ombro. | Metade do caminho até o quadro 3. | Suba o quadril até alinhar o corpo. | Igual ao quadro 2, voltando. |
| ⬜ | `panturrilha-sumo` | Panturrilha em base aberta | Afaste os pés, com as pontas para fora. | Metade do caminho até o quadro 3. | Dobre levemente os joelhos e fique parada. | Igual ao quadro 2, voltando. |
| ⬜ | `agachamento-curto` | Agachamento curto pulsado | Desça até a metade do agachamento. | Metade do caminho até o quadro 3. | Faça movimentos curtos, de um palmo. | Igual ao quadro 2, voltando. |
| ⬜ | `ponte-abertura` | Ponte com abertura | Suba o quadril na posição da ponte. | Metade do caminho até o quadro 3. | Abra os joelhos para os lados. | Igual ao quadro 2, voltando. |
| ⬜ | `inseto-morto` | Inseto morto (dead bug) | Deite de costas, braços para o teto e joelhos a 90 graus. | Metade do caminho até o quadro 3. | Estenda um braço para trás e a perna oposta para a frente. | Igual ao quadro 2, voltando. |

### Alongamentos

| Status | Arquivo | Exercício | Quadro 1 | Quadro 2 | Quadro 3 | Quadro 4 |
|---|---|---|---|---|---|---|
| ⬜ | `along-quadriceps` | Frente da coxa em pé | Com a mão na parede, segure o pé atrás do corpo. | Metade do caminho até o quadro 3. | Aproxime os joelhos e mantenha o tronco reto. | Igual ao quadro 2, voltando. |
| ⬜ | `along-posterior` | Parte de trás da coxa com toalha | Deitada de costas, passe uma toalha na sola do pé. | Metade do caminho até o quadro 3. | Suba a perna até sentir alongar, sem dor. | Igual ao quadro 2, voltando. |
| ⬜ | `along-figura4` | Glúteo em figura 4 | Deitada de costas, cruze um tornozelo sobre a outra coxa. | Metade do caminho até o quadro 3. | Traga a coxa de baixo na direção do peito. | Igual ao quadro 2, voltando. |
| ⬜ | `along-flexor` | Flexor do quadril | Um joelho no chão, sobre uma toalha, e o outro pé à frente. | Metade do caminho até o quadro 3. | Contraia o glúteo de trás e leve o quadril um pouco à frente. | Igual ao quadro 2, voltando. |
| ⬜ | `along-panturrilha` | Panturrilha na parede | Mãos na parede, uma perna atrás, estendida. | Metade do caminho até o quadro 3. | Pressione o calcanhar de trás no chão. | Igual ao quadro 2, voltando. |
| ⬜ | `along-borboleta` | Borboleta | Sentada, junte as solas dos pés. | Metade do caminho até o quadro 3. | Alongue a coluna para cima e deixe os joelhos descerem sozinhos. | Igual ao quadro 2, voltando. |
| ⬜ | `along-lombar` | Joelhos ao peito | Deitada de costas, abrace as pernas por trás das coxas. | Metade do caminho até o quadro 3. | Respire fundo e solte a lombar no chão. | Igual ao quadro 2, voltando. |

### Aquecimento

| Status | Arquivo | Exercício | Quadro 1 | Quadro 2 | Quadro 3 | Quadro 4 |
|---|---|---|---|---|---|---|
| ⬜ | `marcha` | Marcha no lugar | Marche no lugar, balançando os braços. | Metade do caminho até o quadro 3. | Marche no lugar, balançando os braços. | Igual ao quadro 2, voltando. |
| ⬜ | `circulo-quadril` | Círculos com o quadril | Mãos na cintura, faça círculos lentos. Inverta na metade. | Metade do caminho até o quadro 3. | Mãos na cintura, faça círculos lentos. Inverta na metade. | Igual ao quadro 2, voltando. |
| ⬜ | `balanco-perna` | Balanço de perna | Mão na parede, balance uma perna para a frente e para trás. Troque na metade. | Metade do caminho até o quadro 3. | Mão na parede, balance uma perna para a frente e para trás. Troque na metade. | Igual ao quadro 2, voltando. |
| ⬜ | `bracos-cima` | Braços para cima | Suba os braços puxando o ar e desça soltando. | Metade do caminho até o quadro 3. | Suba os braços puxando o ar e desça soltando. | Igual ao quadro 2, voltando. |

### Order bumps e upsell

| Status | Arquivo | Exercício | Quadro 1 | Quadro 2 | Quadro 3 | Quadro 4 |
|---|---|---|---|---|---|---|
| ⬜ | `abdominal-curto` | Abdominal curto | Deitada, joelhos dobrados e mãos atrás da cabeça. | Metade do caminho até o quadro 3. | Tire só os ombros do chão, soltando o ar. | Igual ao quadro 2, voltando. |
| ⬜ | `toque-calcanhar` | Toque de calcanhar alternado | Deitada, joelhos a 90 graus no ar. | Metade do caminho até o quadro 3. | Desça um calcanhar até o chão e volte. Troque. | Igual ao quadro 2, voltando. |
| ⬜ | `inclinacao-pelvica` | Inclinação pélvica | Deitada, joelhos dobrados. | Metade do caminho até o quadro 3. | Aperte a lombar contra o chão, soltando o ar, e relaxe. | Igual ao quadro 2, voltando. |
| ⬜ | `toque-ombro` | Prancha com toque no ombro | Na prancha alta, afaste os pés. | Metade do caminho até o quadro 3. | Toque o ombro oposto com a mão, sem girar o quadril. | Igual ao quadro 2, voltando. |
| ⬜ | `escalador-lento` | Escalador lento | Na prancha alta, traga um joelho na direção do peito. | Metade do caminho até o quadro 3. | Volte e troque, sem pular. | Igual ao quadro 2, voltando. |
| ⬜ | `gato-vaca` | Gato e vaca | Em quatro apoios, arredonde as costas soltando o ar. | Metade do caminho até o quadro 3. | Inverta devagar, abrindo o peito. | Igual ao quadro 2, voltando. |
| ⬜ | `nadador` | Nadador | De barriga para baixo, braços estendidos à frente. | Metade do caminho até o quadro 3. | Suba um braço e a perna oposta poucos centímetros. Troque. | Igual ao quadro 2, voltando. |
| ⬜ | `anjo-parede` | Anjo na parede | Costas na parede e cotovelos dobrados ao lado do corpo. | Metade do caminho até o quadro 3. | Deslize os braços para cima e volte, sem forçar. | Igual ao quadro 2, voltando. |
| ⬜ | `flexao-parede` | Flexão na parede | Mãos na parede, na altura do peito, e um passo para trás. | Metade do caminho até o quadro 3. | Dobre os cotovelos e empurre de volta. | Igual ao quadro 2, voltando. |
| ⬜ | `flexao-joelhos` | Flexão com joelhos apoiados | Joelhos sobre uma toalha e mãos um pouco mais abertas que os ombros. | Metade do caminho até o quadro 3. | Desça o peito e empurre o chão. | Igual ao quadro 2, voltando. |
| ⬜ | `triceps-parede` | Tríceps na parede | Mãos próximas na parede, na altura do peito. | Metade do caminho até o quadro 3. | Dobre os cotovelos perto do corpo e estenda. | Igual ao quadro 2, voltando. |
| ⬜ | `soco-alternado` | Soco alternado | Joelhos destravados e punhos na altura do queixo. | Metade do caminho até o quadro 3. | Estenda um braço de cada vez, com o abdômen firme. | Igual ao quadro 2, voltando. |
| ⬜ | `circulo-bracos` | Círculos com os braços | Abra os braços na altura dos ombros. | Metade do caminho até o quadro 3. | Faça círculos pequenos. Inverta na metade do tempo. | Igual ao quadro 2, voltando. |
| ⬜ | `rosca-garrafa` | Rosca com garrafas | Uma garrafa de água em cada mão, cotovelos colados no corpo. | Metade do caminho até o quadro 3. | Dobre os cotovelos e desça devagar. | Igual ao quadro 2, voltando. |
| ⬜ | `desenvolvimento-garrafa` | Desenvolvimento com garrafas | Garrafas na altura dos ombros, abdômen firme. | Metade do caminho até o quadro 3. | Empurre para cima e volte devagar. | Igual ao quadro 2, voltando. |
| ⬜ | `remada-curvada` | Remada com garrafas | Incline o tronco com as costas retas. | Metade do caminho até o quadro 3. | Puxe as garrafas até a cintura e desça devagar. | Igual ao quadro 2, voltando. |
| ⬜ | `band-passo-lateral` | Passo lateral com elástico | Elástico acima dos joelhos e joelhos levemente dobrados. | Metade do caminho até o quadro 3. | Dê passos curtos para o lado e volte, sem deixar o elástico soltar. | Igual ao quadro 2, voltando. |
| ⬜ | `band-agachamento` | Agachamento com elástico | Elástico acima dos joelhos, pés na largura do quadril. | Metade do caminho até o quadro 3. | Desça empurrando o elástico para fora e suba. | Igual ao quadro 2, voltando. |
| ⬜ | `band-ponte` | Ponte com elástico | Elástico acima dos joelhos, na posição da ponte. | Metade do caminho até o quadro 3. | Suba empurrando os joelhos para fora. | Igual ao quadro 2, voltando. |
| ⬜ | `band-ostra` | Ostra com elástico | De lado, elástico acima dos joelhos. | Metade do caminho até o quadro 3. | Abra o joelho de cima com os pés juntos. | Igual ao quadro 2, voltando. |
| ⬜ | `band-coice` | Coice com elástico | Em quatro apoios, elástico acima dos joelhos. | Metade do caminho até o quadro 3. | Empurre a sola do pé para o teto, sem arquear a lombar. | Igual ao quadro 2, voltando. |
| ⬜ | `band-abducao` | Abdução em pé com elástico | Elástico nos tornozelos e mão na parede. | Metade do caminho até o quadro 3. | Leve a perna para o lado e volte devagar. | Igual ao quadro 2, voltando. |
| ⬜ | `band-extensao` | Extensão em pé com elástico | Elástico nos tornozelos e mãos na parede. | Metade do caminho até o quadro 3. | Leve a perna para trás, contraindo o glúteo. | Igual ao quadro 2, voltando. |
| ⬜ | `band-puxada` | Abertura de braços com elástico | Segure o elástico à frente do peito, braços quase estendidos. | Metade do caminho até o quadro 3. | Abra os braços, juntando as escápulas, e volte devagar. | Igual ao quadro 2, voltando. |

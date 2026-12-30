export type Produto = "desafio" | "abdomen" | "miniband" | "verao" | "proximas";
export const PRODUTOS: Record<Produto, { nome: string; nomeRegex: RegExp; arquivos: { id: string; nome: string }[] }> = {
  // A ordem importa: nomes específicos antes do desafio.
  abdomen: { nome: "Abdômen e postura em 7 minutos", nomeRegex: /abd[oô]men/i, arquivos: [{ id: "order-bump-1-abdomen-postura", nome: "Abdômen e postura em 7 minutos" }] },
  miniband: { nome: "Treino com mini band por 28 dias", nomeRegex: /mini\s?-?band|el[aá]stico/i, arquivos: [{ id: "order-bump-2-mini-band", nome: "Treino com mini band" }] },
  verao: { nome: "Verão Completo: mais 8 semanas", nomeRegex: /ver[aã]o completo|8 semanas/i, arquivos: [{ id: "upsell-verao-completo", nome: "Verão Completo: mais 8 semanas" }] },
  proximas: { nome: "As próximas 4 semanas", nomeRegex: /pr[oó]ximas 4|4 semanas/i, arquivos: [{ id: "downsell-proximas-4-semanas", nome: "As próximas 4 semanas" }] },
  desafio: {
    nome: "Desafio Pernas de Verão", nomeRegex: /pernas de ver[aã]o/i,
    arquivos: [
      { id: "plano", nome: "Plano de 28 dias (no seu nível)" },
      { id: "bonus-1-treino-5-minutos", nome: "Bônus 1: treino de 5 minutos" },
      { id: "bonus-2-calendario-28-dias", nome: "Bônus 2: calendário para a geladeira" },
      { id: "bonus-3-roteiro-motivacao", nome: "Bônus 3: playlist e roteiro de motivação" },
    ],
  },
};
export const arquivoPlano = (nivel: number, joelho: boolean) => `desafio-pernas-de-verao-nivel-${nivel}${joelho ? "-joelho" : ""}`;

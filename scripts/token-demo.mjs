// Cria um link de teste da área do aluno. Uso: node --env-file-if-exists=.env.local scripts/token-demo.mjs [nivel] [joelho 0|1]
import { criarToken } from "../lib/token.ts";
const [n = "0", j = "0"] = process.argv.slice(2);
console.log(`${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/plano?token=${criarToken({ i: "demo", n: Number(n), j: Number(j), p: ["desafio", "abdomen", "miniband", "verao"] })}`);

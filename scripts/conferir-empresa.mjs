// Impede publicar a política de privacidade e a página de exclusão com dados da empresa faltando ou de rascunho.
// Chamado pelo next.config.mjs em todo `next build`. Também roda sozinho: `node scripts/conferir-empresa.mjs`.
import { pathToFileURL } from "node:url";
import { empresa } from "../empresa.config.mjs";

const CAMPOS = {
  razaoSocial: "nome jurídico da empresa (o do CNPJ)",
  cnpj: "CNPJ da empresa",
  endereco: "endereço da empresa",
  encarregado: "quem responde pelos dados pessoais",
  politicaPublicadaEm: "data de publicação da política (AAAA-MM-DD)",
  prazoExclusao: "prazo para concluir a exclusão da conta",
  "guarda.comprasEVendas": "por quanto tempo guarda compras e vendas",
  "guarda.atendimento": "por quanto tempo guarda chamados e conversas",
  "guarda.seguranca": "por quanto tempo guarda registros de segurança e IP",
  "guarda.copiasDeSeguranca": "por quanto tempo guarda cópias de segurança",
  "textos.papelDaLojaEDoShopEasy": "papel da loja e do ShopEasy sobre os dados do comprador",
  "textos.dadosForaDoBrasil": "tratamento de dados fora do Brasil",
  "textos.idadeMinima": "idade mínima do painel e do bot",
};

// Diferencia maiúsculas: "confirmar" e "todo" são palavras comuns no texto.
const RASCUNHO = /[[\]]|\bCONFIRMAR\b|\bPREENCHER\b|X{3,}/;

export function cnpjValido(valor) {
  const d = valor.replace(/[.\-/\s]/g, "").toUpperCase();
  // O CNPJ pode ter letras nas 12 primeiras posições (formato novo da Receita): vale o código do caractere menos 48.
  if (!/^[0-9A-Z]{12}\d{2}$/.test(d) || /^(.)\1+$/.test(d)) return false;
  const digito = (base) => {
    let soma = 0;
    for (let i = base.length - 1, peso = 2; i >= 0; i--, peso = peso === 9 ? 2 : peso + 1) soma += (base.charCodeAt(i) - 48) * peso;
    return soma % 11 < 2 ? 0 : 11 - (soma % 11);
  };
  const primeiro = digito(d.slice(0, 12));
  return d.slice(12) === `${primeiro}${digito(d.slice(0, 12) + primeiro)}`;
}

function dataValida(valor) {
  const data = new Date(`${valor}T00:00:00Z`);
  return /^\d{4}-\d{2}-\d{2}$/.test(valor) && !Number.isNaN(data.getTime()) && data.toISOString().startsWith(valor);
}

/** Lista de problemas, um por campo. Vazia = pode publicar. */
export function problemas(dados) {
  const lista = [];
  for (const [campo, descricao] of Object.entries(CAMPOS)) {
    const valor = campo.split(".").reduce((alvo, chave) => alvo?.[chave], dados);
    if (typeof valor !== "string" || !valor.trim()) lista.push(`${campo}: vazio (${descricao})`);
    else if (RASCUNHO.test(valor)) lista.push(`${campo}: ainda parece rascunho (${descricao})`);
    else if (campo === "cnpj" && !cnpjValido(valor)) lista.push(`${campo}: CNPJ inválido, confira os dígitos`);
    else if (campo === "politicaPublicadaEm" && !dataValida(valor)) lista.push(`${campo}: use uma data real no formato AAAA-MM-DD`);
  }
  return lista;
}

export function exigirEmpresa() {
  const lista = problemas(empresa);
  if (lista.length === 0) return;
  throw new Error(
    `Política de privacidade incompleta: preencha ${lista.length} campo(s) em empresa.config.mjs antes de publicar.\n` +
      lista.map((item) => `  - ${item}`).join("\n"),
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    exigirEmpresa();
    console.log("empresa.config.mjs completo: pode publicar.");
  } catch (erro) {
    console.error(erro.message);
    process.exit(1);
  }
}

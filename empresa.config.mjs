/**
 * Dados da empresa e prazos que aparecem em /privacidade e /excluir-conta.
 *
 * Só o dono do ShopEasy (ou o jurídico) sabe estes valores: nada aqui pode ser inventado. Enquanto um campo
 * obrigatório estiver vazio, `npm run build` para e diz o que falta (scripts/conferir-empresa.mjs).
 * Tudo o que for escrito aqui fica PÚBLICO no site. Não coloque senha, chave ou documento pessoal.
 */
export const empresa = {
  /** Nome jurídico, igual ao do CNPJ e ao da conta de desenvolvedor na Google Play. */
  razaoSocial: "",
  /** Só números ou formatado. */
  cnpj: "",
  /** Endereço completo da empresa, em uma linha. */
  endereco: "",
  /** Quem responde pelos dados pessoais (encarregado, art. 41 da LGPD): nome da pessoa ou da área. */
  encarregado: "",
  /** Data em que a política entra no ar, no formato AAAA-MM-DD. */
  politicaPublicadaEm: "",

  /** Prazo para concluir um pedido de exclusão. Completa a frase "O pedido é concluído em até ...". Ex. de formato: "N dias". */
  prazoExclusao: "",

  /** Por quanto tempo cada dado fica guardado. Texto livre, exibido na tabela da política. */
  guarda: {
    /** Pedidos, vendas, pagamentos e reembolsos, contando de quando. */
    comprasEVendas: "",
    /** Mensagens dos chamados e das conversas de atendimento. */
    atendimento: "",
    /** Registro de quem mudou o quê no painel e endereços IP nos registros do servidor. */
    seguranca: "",
    /** Cópias de segurança do banco. */
    copiasDeSeguranca: "",
  },

  /** Frases completas, revisadas pelo jurídico. */
  textos: {
    /** Quem é controlador e quem é operador dos dados do comprador: a loja, o ShopEasy ou os dois. */
    papelDaLojaEDoShopEasy: "",
    /** Se há dados tratados fora do Brasil, em que países e com que garantias (art. 33 da LGPD). */
    dadosForaDoBrasil: "",
    /** Idade mínima para usar o painel e o bot. O aplicativo já é declarado para maiores de 18 anos. */
    idadeMinima: "",
  },
}

/**
 * Parceiro em destaque na home ("Quem vende com o ShopEasy").
 * Foto: coloque o arquivo em public/parceiros/ e preencha `photo` (ex.: "/parceiros/talisson.jpg").
 * Links sem `href` aparecem como etiqueta, sem link.
 */
export interface Partner {
  name: string
  role: string
  photo: string | null
  quote: string[]
  facts: { title: string; text: string }[]
  links: { label: string; href: string | null }[]
}

export const FEATURED_PARTNER: Partner = {
  name: "Talisson Souza",
  role: "Parceiro ShopEasy, Recife (PE)",
  photo: null,
  quote: [
    "Comecei na tecnologia em 2018 criando bots para Discord, então sei bem o trabalho que dá montar uma loja do zero. Com o ShopEasy, coloquei meu livro à venda no meu próprio servidor em poucos minutos.",
    "O leitor escolhe a versão, paga no Pix e recebe na hora, sem eu precisar responder ninguém. É a ferramenta que indico para quem quer vender no Discord com cara de loja de verdade.",
  ],
  facts: [
    { title: "8+ anos", text: "construindo sistemas, automações e bots" },
    { title: "Autor", text: "de Superando Limites da Rejeição ao Sucesso" },
    { title: "CEO", text: "e fundador da Cheetah Solutions Network" },
  ],
  links: [
    { label: "LinkedIn", href: null },
    { label: "Livro na Amazon", href: null },
    { label: "Cheetah Solutions", href: null },
  ],
}

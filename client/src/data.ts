/* SITY Creative Agency — single source of truth for assets, contacts and content.
   Edit here: the carousel, work grid and services all read from this file. */

export const A = {
  logoBlack: "/sity/logos/SITY_Horizontal_Black@3x.png",
  logoColor: "/sity/logos/SITY_Horizontal_Principal@3x.png",
  logoWhite: "/sity/logos/SITY_Horizontal_White@3x.png",
  symbol: "/sity/logos/SITY_Symbol_Principal@3x.png",
  symbolWhite: "/sity/logos/SITY_Symbol_White@3x.png",
  symbolBlack: "/sity/logos/SITY_Symbol_Black@3x.png",
};

export const WHATSAPP = "258848783203";
export const waLink = (text = "Olá! Gostaria de falar com a Sity Creative Agency.") =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
export const INSTAGRAM = "https://www.instagram.com/sity_creative_agency/";
export const EMAIL = "geral@sity.co.mz"; /* TODO: brief says "a disponibilizar pela agência" */

export const partners = [
  { name: "WIM — A Arte de Moderar Eventos", src: "/sity/partners/p1.png" },
  { name: "Oliveira Skin", src: "/sity/partners/p2.png" },
  { name: "Túlio Domingos", src: "/sity/partners/p3.png" },
  { name: "Chonguile School", src: "/sity/partners/p4.png" },
  { name: "BP", src: "/sity/partners/p5.png" },
  { name: "Bordina Muala", src: "/sity/partners/p6.png" },
];

export type Work = {
  slug: string; title: string; client: string; cat: string;
  kind: "video" | "image";
  video?: string; poster?: string; logo?: string;
  tone: 0 | 1 | 2;
  summary: string;
  details?: [string, string][]; /* only real, confirmed copy is shown in the case sheet */
};

/* TODO: categories and summaries for the logo-based projects are placeholders — confirm with the agency.
   The two videos are the only footage supplied; they are recordings of the agency's previous website.
   Swap `video` / `poster` for real showreel clips when available. */
export const works: Work[] = [
  { slug: "website-equipa", title: "Website · Equipa", client: "Sity Creative Agency", cat: "Web", kind: "video", tone: 0,
    video: "/sity/video/reel-1872.mp4", poster: "/sity/video/poster-1872.webp", summary: "Apresentação da equipa no website da agência." },
  { slug: "website-servicos", title: "Website · Serviços", client: "Sity Creative Agency", cat: "Web", kind: "video", tone: 1,
    video: "/sity/video/reel-1873.mp4", poster: "/sity/video/poster-1873.webp", summary: "Catálogo de serviços no website da agência." },
  { slug: "oliveira-skin", title: "Oliveira Skin", client: "Oliveira Skin", cat: "Marketing Digital", kind: "image", logo: partners[1].src, tone: 0,
    summary: "Comunicação digital & direcção criativa.",
    details: [
      ["O desafio", "Fortalecer a comunicação digital da marca através de conteúdos visualmente consistentes e orientados para a apresentação dos seus produtos."],
      ["A estratégia", "Combinar direcção criativa, design gráfico e produção audiovisual para desenvolver uma comunicação alinhada com o posicionamento da marca."],
      ["A execução", "Desenvolvimento de conteúdos promocionais, materiais gráficos e vídeos publicitários para plataformas digitais."],
    ] },
  { slug: "wim", title: "WIM", client: "WIM — A Arte de Moderar Eventos", cat: "Branding", kind: "image", logo: partners[0].src, tone: 1, summary: "Identidade e presença de marca para moderação de eventos." },
  { slug: "tulio-domingos", title: "Túlio Domingos", client: "Túlio Domingos", cat: "Redes Sociais", kind: "image", logo: partners[2].src, tone: 2, summary: "Conteúdo e comunicação para o MC «O teu MC, a tua voz»." },
  { slug: "chonguile", title: "Chonguile School", client: "Chonguile School", cat: "Design Gráfico", kind: "image", logo: partners[3].src, tone: 0, summary: "Materiais gráficos institucionais." },
  { slug: "bp", title: "BP", client: "BP", cat: "Produção Audiovisual", kind: "image", logo: partners[4].src, tone: 1, summary: "Conteúdos audiovisuais para plataformas digitais." },
  { slug: "bordina-muala", title: "Bordina Muala", client: "Bordina Muala", cat: "Fotografia", kind: "image", logo: partners[5].src, tone: 2, summary: "Fotografia e imagem de marca." },
];

export const services = [
  { no: "01", name: "Branding", text: "Identidade, posicionamento e direcção criativa." },
  { no: "02", name: "Digital", text: "Redes sociais, marketing e presença online." },
  { no: "03", name: "Audiovisual", text: "Vídeo, fotografia e conteúdo com narrativa." },
  { no: "04", name: "Design", text: "Design gráfico e web, claro e consistente." },
];

export const team = [
  { name: "Cristiano Matias Sitoe", role: "Fundador & Director Geral" },
  { name: "Sílvia Queco", role: "Assistente Executiva & Gestora de Redes Sociais" },
];

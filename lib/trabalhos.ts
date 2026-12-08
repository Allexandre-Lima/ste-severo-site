// Trabalhos da prévia. Fotos do Instagram da Ste (provisórias até chegarem os originais).
// As linhas de significado são textos de exemplo: a versão final vem da Ste, com permissão de cada cliente.

export type Categoria = "costas" | "florais" | "raminhos" | "minis" | "escritas" | "fe" | "homenagens" | "animais";

export type Trabalho = {
  slug: string;
  img: string;
  w: number;
  h: number;
  titulo: string;
  categoria: Categoria;
  regiao: string;
  linha: string;
};

export const categorias: { id: Categoria; nome: string }[] = [
  { id: "costas", nome: "costas" },
  { id: "florais", nome: "florais" },
  { id: "raminhos", nome: "raminhos" },
  { id: "minis", nome: "minis" },
  { id: "escritas", nome: "escritas" },
  { id: "fe", nome: "fé" },
  { id: "homenagens", nome: "homenagens" },
  { id: "animais", nome: "animais" },
];

const t = (n: string, arq: string, w: number, h: number, titulo: string, categoria: Categoria, regiao: string, linha: string, slug: string): Trabalho => ({
  slug, img: `/img/trabalhos/${n}_${arq}.webp`, w, h, titulo, categoria, regiao, linha,
});

export const trabalhos: Trabalho[] = [
  t("006", "hero-costas", 1080, 1440, "Jardim na coluna", "costas", "coluna", "Um jardim que sobe pela coluna e termina numa lua.", "jardim-na-coluna"),
  t("077", "costas", 900, 1600, "Buquê das costas", "costas", "costas inteiras", "Flores que ela escolheu uma a uma, cada uma por alguém.", "buque-das-costas"),
  t("080", "costas", 900, 1600, "Primeira tattoo", "costas", "coluna", "Primeira tattoo, nova versão dela mesma.", "primeira-tattoo-coluna"),
  t("120", "costas", 1080, 1440, "Flores soltas", "costas", "ombro e costas", "Flores espalhadas como quem colhe pelo caminho.", "flores-soltas"),
  t("030", "costas", 1080, 1440, "Escrita e ramo", "costas", "lateral das costas", "Uma frase que acompanha o desenho do corpo.", "escrita-e-ramo"),
  t("286", "florais", 1080, 1350, "Peônia nas costas", "florais", "escápula", "Uma peônia grande, para lembrar de florescer.", "peonia-nas-costas"),
  t("036", "florais", 1080, 1439, "Mandala floral", "florais", "ombro", "Rosas e mandala fechando o ombro inteiro.", "mandala-floral"),
  t("043", "florais", 1080, 1439, "Peônias no braço", "florais", "braço", "Peônias em sombra suave, quase um desenho a lápis.", "peonias-no-braco"),
  t("045", "florais", 1080, 1440, "Ramo do ombro", "florais", "ombro", "Um ramo que abraça o ombro.", "ramo-do-ombro"),
  t("041", "florais", 900, 1600, "Braço fechado", "florais", "braço inteiro", "Um braço inteiro de flores, feito em várias sessões.", "braco-fechado"),
  t("194", "florais", 900, 1600, "Floral da Ana", "florais", "braço", "Pra combinar com quem está comigo desde o começo.", "floral-da-ana"),
  t("222", "florais", 1080, 1350, "Flores da clavícula", "florais", "clavícula", "Flores que aparecem só quando ela quer.", "flores-da-clavicula"),
  t("241", "florais", 1080, 1350, "Rosto e flores", "florais", "ombro", "Um rosto entre flores, a força e a delicadeza juntas.", "rosto-e-flores"),
  t("274", "florais", 1080, 1350, "Antebraço floral", "florais", "antebraço", "Do pulso ao cotovelo, um caminho de folhas.", "antebraco-floral"),
  t("170", "florais", 900, 1600, "Floral da coxa", "florais", "coxa", "Uma peça longa que acompanha o movimento da perna.", "floral-da-coxa"),
  t("020", "raminhos", 1080, 1439, "Raminho do antebraço", "raminhos", "antebraço", "Um raminho fino, para começar.", "raminho-do-antebraco"),
  t("072", "raminhos", 1080, 1440, "Ramo do punho", "raminhos", "punho", "Folhas que contornam o punho.", "ramo-do-punho"),
  t("237", "raminhos", 1080, 1350, "Folhagem", "raminhos", "antebraço", "Folhas leves, desenhadas no sentido do braço.", "folhagem"),
  t("253", "raminhos", 900, 1600, "Ramo e borboleta", "raminhos", "braço", "Um ramo comprido com uma borboleta de passagem.", "ramo-e-borboleta"),
  t("273", "raminhos", 1080, 1350, "Ramo do quadril", "raminhos", "quadril", "Um segredo que só aparece às vezes.", "ramo-do-quadril"),
  t("062", "minis", 1080, 1440, "Borboleta", "minis", "braço", "Pequena, como um lembrete.", "borboleta"),
  t("075", "minis", 1080, 1440, "Libélula e lua", "minis", "antebraço", "Libélula, estrelas e lua: leveza.", "libelula-e-lua"),
  t("095", "minis", 1080, 1440, "Libélula", "minis", "antebraço", "Libélula em traço fino.", "libelula"),
  t("204", "minis", 1080, 1350, "Libélula e estrela", "minis", "antebraço", "Uma libélula seguindo uma estrela.", "libelula-e-estrela"),
  t("266", "minis", 1080, 1350, "Borboleta no peito", "minis", "peito", "Uma borboleta no centro de tudo.", "borboleta-no-peito"),
  t("109", "escritas", 1080, 1440, "A mesma, outra", "escritas", "antebraço", "Uma frase escrita à mão, na letra que ela escolheu.", "a-mesma-outra"),
  t("190", "escritas", 1080, 1079, "Life is worth living", "escritas", "braço", "Uma frase para os dias difíceis.", "life-is-worth-living"),
  t("008", "fe", 1080, 1437, "Nossa Senhora", "fe", "braço", "Proteção que vai junto pra todo lugar.", "nossa-senhora"),
  t("261", "fe", 1080, 1350, "Cruz e ramo", "fe", "braço", "Fé desenhada com delicadeza.", "cruz-e-ramo"),
  t("287", "fe", 1080, 1350, "Cruz florida", "fe", "nuca", "Uma cruz que floresce.", "cruz-florida"),
  t("023", "homenagens", 1080, 1440, "Família", "homenagens", "antebraço", "Os rostos de quem ela mais ama, num só desenho.", "familia"),
  t("069", "homenagens", 1080, 1440, "Coração e data", "homenagens", "antebraço", "Uma data e uma letra que contam uma história inteira.", "coracao-e-data"),
  t("122", "homenagens", 1080, 1440, "Mãe", "homenagens", "antebraço", "Uma rosa e uma palavra: mãe.", "mae"),
  t("140", "homenagens", 900, 1600, "Leãozinho", "homenagens", "antebraço", "Um leãozinho com nome e data de nascimento.", "leaozinho"),
  t("151", "homenagens", 1080, 1350, "Buquê de nascimento", "homenagens", "braço", "As flores do mês de quem chegou.", "buque-de-nascimento"),
  t("049", "animais", 900, 1600, "Tigre", "animais", "braço", "Um tigre que estava perdido na galeria.", "tigre"),
  t("181", "animais", 720, 1280, "Beija-flor", "animais", "braço", "Feita para a rifa de doações ao Rio Grande do Sul.", "beija-flor"),
  t("257", "animais", 1080, 1350, "Abelha e flores", "animais", "antebraço", "Uma abelha entre flores.", "abelha-e-flores"),
  t("259", "animais", 1080, 1350, "Onça e lua", "animais", "antebraço", "Força e noite no mesmo desenho.", "onca-e-lua"),
];

export const destaques = ["familia", "nossa-senhora", "primeira-tattoo-coluna", "floral-da-ana", "leaozinho", "peonia-nas-costas"];

export const porSlug = (slug: string) => trabalhos.find((x) => x.slug === slug);

// Contato provisório: sem número, o WhatsApp abre para escolher o contato. Trocar pelo número da Ste.
export const WHATSAPP = "";
export const waLink = (texto: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

/**
 * ============================================================
 * FONTE ÚNICA DA MARCA
 * ============================================================
 * Para trocar o nome da loja, edite APENAS `name` abaixo.
 * Todo o resto (e-mail, título, footer, metadata) deriva daqui.
 * ============================================================
 */
export const BRAND = {
  name: '{{MARCA}}',
  legalName: '{{MARCA}} SpA',

  tagline: 'Accesorios esenciales para tu día a día',
  description:
    'Relojes, pulseras, billeteras, lentes de sol y mochilas. Precios en pesos chilenos con IVA incluido, sin letra chica.',

  // Mercado
  country: 'Chile',
  locale: 'es-CL',
  currency: 'CLP',
  timezone: 'America/Santiago',
  vatRate: 0.19, // IVA chileno, sempre incluso no preço exibido

  // Contato — atualizar junto com `name` (mesmo arquivo)
  contact: {
    email: 'contacto@tu-marca.cl',
    whatsapp: '+56900000000',
    instagram: 'https://instagram.com/tu-marca',
  },

  // Navegação principal (header e menu mobile)
  nav: [
    { label: 'Catálogo', href: '/catalogo' },
    { label: 'Categorías', href: '/#categorias' },
  ],

  /**
   * Propuestas de valor exibidas no hero e no footer.
   * IMPORTANTE: cada frase precisa refletir uma política real da operação.
   * Nenhuma promessa de prazo, desconto ou estoque sem confirmação.
   */
  valueProps: [
    {
      title: 'Precios claros',
      description: 'Todo en pesos chilenos y con IVA (19%) incluido. Lo que ves es lo que pagas.',
    },
    {
      title: 'Sin letra chica',
      description: 'Si hay un precio anterior, fue el precio real. Sin contadores ni urgencias inventadas.',
    },
    {
      title: 'Compra protegida',
      description: 'Pagas en una pasarela certificada. Nunca guardamos los datos de tu tarjeta.',
    },
  ],

  /** Catálogo inicial (5 categorias). Os slugs espelham `supabase/seed.sql`. */
  categories: [
    { slug: 'relojes-hombre', name: 'Relojes de hombre' },
    { slug: 'pulseras-cadenas', name: 'Pulseras y cadenas' },
    { slug: 'billeteras-compactas', name: 'Billeteras compactas' },
    { slug: 'lentes-sol', name: 'Lentes de sol' },
    { slug: 'mochilas', name: 'Mochilas' },
  ],
} as const;

export type BrandValueProp = (typeof BRAND.valueProps)[number];

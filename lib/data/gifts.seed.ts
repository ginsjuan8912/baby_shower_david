export type GiftStatus = "available" | "reserved" | "purchased";

export interface Gift {
  id: string;
  name: string;
  category: string;
  price: number;
  link: string;
  imageUrl: string | null;
  status: GiftStatus;
  reservedBy?: string;
}

interface RawGift {
  id: string;
  name: string;
  category: string;
  price: number;
  link: string;
  image: string;
}

const RAW_GIFTS: RawGift[] = [
  // Higiene y Cuidado del Bebé
  { id: "1",  name: "Bañera Plegable Para Bebé Con Termómetro Y Cojín",        category: "Higiene y Cuidado del Bebé",         price: 128957, image: "1.png",  link: "https://articulo.mercadolibre.com.co/MCO-1478137467-banera-plegable-para-bebe-con-termometro-y-cojin-_JM" },
  { id: "2",  name: "Jabón/Champú líquido 2 en 1 (Neutro)",                    category: "Higiene y Cuidado del Bebé",         price:  28000, image: "2.png",  link: "https://www.larebajavirtual.com/jabon-dove-baby-liquido-pies-a-cabeza-he-118549/p" },
  { id: "3",  name: "Toalla Con Capucha Carestino 70x140cm",                   category: "Higiene y Cuidado del Bebé",         price:  63000, image: "3.png",  link: "https://www.mercadolibre.com.co/toalla-con-capucha-carestino-70x140cm/up/MCOU3799903257" },
  { id: "4",  name: "Set de toallas pequeñas",                                  category: "Higiene y Cuidado del Bebé",         price:  32000, image: "4.png",  link: "https://www.mercadolibre.com.co/limpia-babitas-toalla-toallitas-bebe-semanario-5-pieza-23-cm/up/MCOU3968386632" },
  { id: "5",  name: "Kit de aseo (cortaúñas, cepillo, lima)",                  category: "Higiene y Cuidado del Bebé",         price:  37500, image: "5.png",  link: "https://www.mercadolibre.com.co/set-manicura-para-bebes-carestino/p/MCO64833667" },
  { id: "6",  name: "Termómetro Digital Pediátrico",                            category: "Higiene y Cuidado del Bebé",         price:  22000, image: "6.png",  link: "https://www.mercadolibre.com.co/termometro-digital-pediatrico/up/MCOU2417939165" },
  { id: "7",  name: "Cambiador portátil acolchado",                             category: "Higiene y Cuidado del Bebé",         price:  60000, image: "7.png",  link: "https://www.ikea.com/co/es/p/groenfink-cambiador-para-bebe-plegable-verde-60572398/" },

  // Alimentación y Lactancia
  { id: "8",  name: "Extractor de leche inalámbrico MomCozy M5 Smart",         category: "Alimentación y Lactancia",           price: 587000, image: "8.png",  link: "https://www.amazon.com/Momcozy-inteligente-controlado-aplicaci%C3%B3n-inal%C3%A1mbrica/dp/B0DNQVPDGV" },
  { id: "9",  name: "Colector de leche materna - MomCozy",                      category: "Alimentación y Lactancia",           price:  83000, image: "9.png",  link: "https://www.amazon.com/Momcozy-Colector-colectores-lactancia-reutilizables/dp/B0D9JVL1HN" },
  { id: "10", name: "Enfriador portátil de leche - GROWNSY",                   category: "Alimentación y Lactancia",           price: 208000, image: "10.png", link: "https://www.amazon.com/dp/B0FF98HT2K/" },
  { id: "11", name: "Calentador de biberones 8 en 1 - GROWNSY",               category: "Alimentación y Lactancia",           price: 139000, image: "11.png", link: "https://www.amazon.com/Calentador-esterilizador-temporizador-descongelar-temperatura/dp/B0C2YVKRHN" },
  { id: "12", name: "Bolsas de almacenamiento leche materna",                  category: "Alimentación y Lactancia",           price:  70000, image: "12.png", link: "https://www.cruzverde.com.co/Bolsa-Para-Leche-Materna-Dr-Browns-Caja-25Bol-6Onz/COCV_578947.html" },
  { id: "13", name: "Biberones de 5 oz en vidrio - Anticólico Dr Brown",       category: "Alimentación y Lactancia",           price:  88500, image: "13.png", link: "https://www.amazon.com/-/es/Dr-Browns-Natural-Anti-Colic-Biberones/dp/B07M6QQP9Z/" },
  { id: "14", name: "Bastidor / Escurridor de teteros",                         category: "Alimentación y Lactancia",           price:  30000, image: "14.png", link: "https://mundobebeoficial.com/products/escurridor-de-teteros-plegable-only" },
  { id: "15", name: "Baberos de tela de algodón",                               category: "Alimentación y Lactancia",           price:  20000, image: "15.png", link: "https://www.ikea.com/co/es/p/guldvaevare-babero-verde-blanco-30573752/" },
  { id: "16", name: "Baberos de silicona con bolsillo",                         category: "Alimentación y Lactancia",           price:  30000, image: "16.png", link: "https://www.ikea.com/co/es/p/guldvaevare-babero-verde-90573754/" },
  { id: "17", name: "Manta para lactancia materna",                             category: "Alimentación y Lactancia",           price:  35000, image: "17.png", link: "https://www.amazon.com/-/es/MUGVELL-lactancia-muselina-transpirable-privacidad/dp/B0DJWK5Z3G/" },
  { id: "18", name: "Silla comedor portátil",                                   category: "Alimentación y Lactancia",           price: 150000, image: "18.png", link: "https://www.falabella.com.co/falabella-co/product/883546341/Silla-para-bebe-didactica-Winfun:-Silla-Musical-3-en-1-adaptable/883546341" },
  { id: "19", name: "Crema para lactancia",                                     category: "Alimentación y Lactancia",           price: 122000, image: "19.png", link: "https://www.mercadolibre.com.co/lansinoh-lanolin-nipple-cream-para-la-lactancia-materna-14/p/MCO2091105610" },

  // Ropa y Textiles
  { id: "20", name: "Bodys manga corta x3 (talla 3 meses en adelante)",        category: "Ropa y Textiles",                    price:  90000, image: "20.png", link: "https://www.offcorss.com/body-manga-corta-x-3-para-bebe-nino-31201962/p?skuId=1121627" },
  { id: "21", name: "Bodys manga larga (Pack) (talla 3 meses en adelante)",    category: "Ropa y Textiles",                    price:  90000, image: "21.png", link: "https://co.hm.com/0694298058-1590/p" },
  { id: "22", name: "Conjunto bebé sudadera 3 piezas (3 meses en adelante)",   category: "Ropa y Textiles",                    price:  90000, image: "22.png", link: "https://www.offcorss.com/conjunto-largo-tres-piezas-para-bebe-nino-31126501/p" },
  { id: "23", name: "Conjunto bebé niño 2 piezas (3 meses en adelante)",       category: "Ropa y Textiles",                    price:  72000, image: "23.png", link: "https://www.offcorss.com/conjunto-largo-dos-piezas-para-bebe-nino-31126441/p?skuId=1119074" },
  { id: "24", name: "Conjunto bebé niña 2 piezas (3 meses en adelante)",       category: "Ropa y Textiles",                    price:  90000, image: "24.png", link: "https://www.offcorss.com/conjunto-largo-dos-piezas-para-bebe-nina-31126331/p" },
  { id: "25", name: "Saco de dormir o pijama térmica",                          category: "Ropa y Textiles",                    price:  70000, image: "25.png", link: "https://www.falabella.com.co/falabella-co/product/129048348/Sleeping-ovejero-termico-pijama-saco-dormir-para-bebe-Gris/129048349" },
  { id: "26", name: "Pijama (talla 3 meses en adelante)",                       category: "Ropa y Textiles",                    price:  90000, image: "26.png", link: "https://www.falabella.com.co/falabella-co/product/883596233/pijamas-para-bebe-nino-pack-de-2-unidades-con-estampado-yamp/883596254" },
  { id: "27", name: "Pantalones con/sin taloneras x5 (6 meses en adelante)",   category: "Ropa y Textiles",                    price:  90000, image: "27.png", link: "https://www.exito.com/pantalones-bebe-para-nio-be-carters-x5-unidades-102843964/p" },
  { id: "28", name: "Gorritos de algodón (3 meses en adelante)",                category: "Ropa y Textiles",                    price:  60000, image: "28.png", link: "https://www.babyfresh.co/products/726125-009912" },
  { id: "29", name: "Medias para bebé (3 meses en adelante)",                   category: "Ropa y Textiles",                    price:  40000, image: "29.png", link: "https://www.babyfresh.co/products/719013-025564" },
  { id: "30", name: "Mantas / Cobijas delgadas de muselina",                   category: "Ropa y Textiles",                    price:  60000, image: "30.png", link: "https://www.ikea.com/co/es/p/guldvaevare-manta-infantil-azul-blanco-lunares-20530292/" },
  { id: "31", name: "Cobija térmica",                                            category: "Ropa y Textiles",                    price:  60000, image: "31.png", link: "https://www.mercadolibre.com.co/manta-termica-ultra-suave-lulumoon-para-bebes/up/MCOU3800746790" },

  // Dormitorio y Descanso
  { id: "32", name: "Protector impermeable para cuna",                          category: "Dormitorio y Descanso",              price:  45000, image: "32.png", link: "https://www.ikea.com/co/es/p/lenast-protector-de-colchon-blanco-70373100/" },
  { id: "33", name: "Organizador de pañales colgante",                          category: "Dormitorio y Descanso",              price:  63000, image: "33.png", link: "https://www.mercadolibre.com.co/bicyclestore-organizador-de-panales-para-colgar-organizador-portatil-para-guarderia-de-bebe-almacenamiento-multifuncion-bolsa-de-almacenamiento-para-cambiadores-cuna-corralito-cochecito-de-bebe/p/MCO37629307" },

  // Entretenimiento, Viajes y Seguridad
  { id: "34", name: "Pañalera Mochila XL BabbleRoo",                            category: "Entretenimiento, Viajes y Seguridad", price: 198000, image: "34.png", link: "https://www.amazon.com/BabbleRoo-art%C3%ADculos-esenciales-multifunci%C3%B3n-resistente/dp/B0DPQM6XYZ" },
  { id: "35", name: "Fular o Cargador ergonómico",                              category: "Entretenimiento, Viajes y Seguridad", price:  86000, image: "35.png", link: "https://www.mercadolibre.com.co/cargador-silla-ergonomico-multiposiciones-para-bebes-baby-on-color-azul-oscuro/p/MCO32396607" },
  { id: "36", name: "Espejo retrovisor para el carro",                          category: "Entretenimiento, Viajes y Seguridad", price:  46000, image: "36.png", link: "https://www.mercadolibre.com.co/espejo-retrovisor-para-bebe-de-gran-angular-de-asiento-carro/up/MCOU4081037742" },
  { id: "37", name: "Sonajeros suaves para muñeca o manos",                     category: "Entretenimiento, Viajes y Seguridad", price:  20000, image: "37.png", link: "https://www.ikea.com/co/es/p/gulligast-sonajero-para-bebe-gris-azul-90484263/" },
  { id: "38", name: "Libros de tela o de alto contraste",                       category: "Entretenimiento, Viajes y Seguridad", price:  27000, image: "38.png", link: "https://www.mercadolibre.com.co/libros-de-estimulacion-temprana-para-bebes-juguete-sensorial-color-verde-lima-diseno-selva/p/MCO52280328" },
  { id: "39", name: "Organizador para el carro",                                category: "Entretenimiento, Viajes y Seguridad", price:  23000, image: "39.png", link: "https://www.mercadolibre.com.co/organizador-de-vehiculo-carro-asiento-trasero-coche-bolsillo/up/MCOU2411496156" },
  { id: "40", name: "Tapete de juego",                                           category: "Entretenimiento, Viajes y Seguridad", price: 120000, image: "40.png", link: "https://www.coccoylolo.com/products/tapete-didactico-gateo" },
];

export const GIFTS: Gift[] = RAW_GIFTS.map((g) => ({
  id: g.id,
  name: g.name,
  category: g.category,
  price: g.price,
  link: g.link,
  imageUrl: `/images/products/${g.image}`,
  status: "available",
}));

export const CATEGORIES = Array.from(new Set(GIFTS.map((g) => g.category)));

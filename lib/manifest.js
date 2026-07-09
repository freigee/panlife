/* ==========================================================================
   PANLIFE — datos editables del sitio
   Abrí este archivo con el Bloc de notas para cambiar textos, productos,
   teléfono, dirección u horarios. Guardá el archivo (Ctrl+S) y listo.
   No borres las comillas ni las comas — solo cambiá lo que está entre comillas.
   ========================================================================== */
(function () {
  "use strict";

  window.__PANLIFE__ = {

    brand: {
      name: "PANLIFE",
      slogan: "Abastece tu local de panificados.",
      since: "EST. 1970 · BSAS",
      whatsapp: "5491139103726",
      whatsappDisplay: "+54 11 3910-3726",
      phoneDisplay: "+54 11 3910-3726",
      instagram: "@panlife.arg",
      instagramUrl: "https://instagram.com/panlife.arg",
      address: "Río Turbio 3769, Florencio Varela, Buenos Aires",
      hours: "Lunes a domingo · 07:00 → 19:30",
      mapEmbed: "https://www.google.com/maps?q=Rio+Turbio+3769,+Florencio+Varela,+Buenos+Aires&output=embed"
    },

    /* Los 10 productos del catálogo. "cat" agrupa el producto en el marquee. */
    products: [
      {
        id: "baguette",
        name: "Baguette",
        category: "Panificados",
        presentation: "Unidad",
        subtitle: "El clásico de todos los días",
        composition: "Harina de trigo, agua, levadura y sal",
        description: "Corteza crocante, miga liviana y elaboración diaria. Ideal para acompañar comidas o preparar sándwiches de calidad.",
        color: "#C78B3C",
        accent: "#C89B3C",
        photo: "assets/img/baguette.jpg"
      },
      {
        id: "pan-panini",
        name: "Pan Panini",
        category: "Panificados",
        presentation: "Unidad",
        subtitle: "Pensado para el mejor sándwich",
        composition: "Harina de trigo, agua, levadura y sal",
        description: "Pan de textura firme y suave por dentro, desarrollado para lograr un tostado uniforme y un excelente rendimiento gastronómico.",
        color: "#B87937",
        accent: "#8A6A4A",
        photo: "assets/img/pan-panini-producto.jpg"
      },
      {
        id: "pan-campo",
        name: "Pan de Campo",
        category: "Panes Especiales",
        presentation: "Kilo",
        subtitle: "Tradición en cada hogaza",
        composition: "Harina de trigo, masa madre y sal",
        description: "Pan de gran volumen, corteza rústica y miga aireada. Inspirado en la panadería tradicional con calidad industrial.",
        color: "#8B5A2B",
        accent: "#66785F",
        photo: "assets/img/pan-campo.jpg"
      },
      {
        id: "bagel-salvado",
        name: "Bagel de Salvado",
        category: "Panes Especiales",
        presentation: "Kilo",
        subtitle: "Una opción diferente",
        composition: "Harina integral, salvado, agua y levadura",
        description: "Textura consistente y sabor equilibrado. Ideal para desayunos, brunch o propuestas gastronómicas.",
        color: "#B88A45",
        accent: "#C89B3C",
        photo: "assets/img/bagel-salvado.jpg"
      },
      {
        id: "prepizza-tomate",
        name: "Prepizza de Tomate",
        category: "Prepizzas",
        presentation: "Docena",
        subtitle: "Lista para terminar y servir",
        composition: "Masa artesanal y salsa de tomate",
        description: "Base de pizza elaborada con materias primas seleccionadas, diseñada para ofrecer rapidez y calidad constante.",
        color: "#C34A36",
        accent: "#B96A45",
        photo: "assets/img/prepizza-tomate.jpg"
      },
      {
        id: "croissant",
        name: "Croissant",
        category: "Medialunas",
        presentation: "Docena",
        subtitle: "Laminado de inspiración francesa",
        composition: "Harina de trigo, manteca y levadura",
        description: "Capas finas y doradas con un interior liviano, ideal para cafeterías y desayunos premium.",
        color: "#D8A04B",
        accent: "#C89B3C",
        photo: "assets/img/croissant-baked.webp"
      },
      {
        id: "medialuna-manteca",
        name: "Medialuna de Manteca",
        category: "Medialunas",
        presentation: "Docena",
        subtitle: "El sabor más tradicional",
        composition: "Harina de trigo, manteca, leche y azúcar",
        description: "Elaborada con un proceso que garantiza suavidad, aroma y un dorado uniforme en cada pieza.",
        color: "#D79A3E",
        accent: "#8A6A4A",
        photo: "assets/img/medialuna-manteca.jpg"
      },
      {
        id: "plancha-hojaldre",
        name: "Plancha de Hojaldre",
        category: "Facturas",
        presentation: "Docena",
        subtitle: "Capas que hacen la diferencia",
        composition: "Masa hojaldrada y manteca",
        description: "Hojaldre liviano y crocante, pensado para múltiples aplicaciones en panadería y pastelería.",
        color: "#C68B42",
        accent: "#C89B3C",
        photo: "assets/img/plancha-hojaldre.jpg"
      },
      {
        id: "panal-pastelera",
        name: "Pañal de Membrillo",
        category: "Facturas",
        presentation: "Docena",
        subtitle: "Un clásico de la pastelería",
        composition: "Masa hojaldrada y dulce de membrillo",
        description: "Producto de elaboración tradicional con relleno de membrillo y terminación dorada.",
        color: "#D8B16A",
        accent: "#B96A45",
        photo: "assets/img/panal-pastelera.jpg"
      },
      {
        id: "chipa-queso",
        name: "Chipá de Queso",
        category: "Panes Especiales",
        presentation: "Docena",
        subtitle: "Sabor que siempre acompaña",
        composition: "Almidón de mandioca y queso",
        description: "Exterior apenas crocante e interior suave y húmedo, ideal para desayunos, meriendas o acompañamientos.",
        color: "#DDB878",
        accent: "#66785F",
        photo: "assets/img/chipa-queso.jpg"
      }
    ],

    production: [
      {
        title: "Elaboración",
        meta: "Producción diaria",
        text: "Panificados elaborados con procesos controlados y materias primas seleccionadas.",
        icon: "factory",
        accent: "#C89B3C"
      },
      {
        title: "Calidad",
        meta: "Estándares de producción",
        text: "Compromiso con la calidad en cada etapa de fabricación.",
        icon: "check",
        accent: "#66785F"
      },
      {
        title: "Distribución",
        meta: "Atención mayorista",
        text: "Abastecemos comercios, distribuidores y empresas desde Florencio Varela hacia toda la región.",
        icon: "truck",
        accent: "#8A6A4A"
      },
      {
        title: "Trayectoria",
        meta: "Desde 1970",
        text: "Más de cinco décadas elaborando panificados con calidad y compromiso.",
        icon: "bread",
        accent: "#C89B3C"
      }
    ],

    /* Galería — SOLO fotos reales de PANLIFE (nada de stock/inventado). */
    gallery: [
      { src: "assets/img/fabrica-planta.jpg", alt: "Equipo de trabajo PANLIFE en planta" },
      { src: "assets/img/produccion-medialunas-crudas.jpg", alt: "Carros con medialunas crudas antes de hornear" },
      { src: "assets/img/produccion-bandejas-1.jpg", alt: "Carro con bandejas de producción" },
      { src: "assets/img/produccion-bandejas-2.jpg", alt: "Carro con bandejas de producción industrial" },
      { src: "assets/img/pan-panini.jpg", alt: "Pan Panini recién horneado" },
      { src: "assets/img/deposito-distribucion.jpg", alt: "Depósito y distribución mayorista PANLIFE" },
      { src: "assets/img/baguette.jpg", alt: "Baguette PANLIFE" },
      { src: "assets/img/chipa-queso.jpg", alt: "Chipá de Queso PANLIFE" },
      { src: "assets/img/pan-campo.jpg", alt: "Pan de Campo PANLIFE" },
      { src: "assets/img/panal-pastelera.jpg", alt: "Pañal de Membrillo PANLIFE" },
      { src: "assets/img/plancha-hojaldre.jpg", alt: "Plancha de Hojaldre PANLIFE" },
      { src: "assets/img/pan-panini-producto.jpg", alt: "Pan Panini PANLIFE" },
      { src: "assets/img/produccion-pancito-glaseado.jpg", alt: "Pancito recién horneado y glaseado PANLIFE" },
      { src: "assets/img/produccion-prepizza-real.jpg", alt: "Carro con prepizzas de tomate PANLIFE" },
      { src: "assets/img/logo-panlife.jpg", alt: "Logo PANLIFE" }
    ],

    contact: {
      whatsappMessage: "Hola PANLIFE, quisiera solicitar una cotización de productos."
    }
  };
})();

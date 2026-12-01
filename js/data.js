// CONFIG — Gabriel López Amoblamientos (demo Vigolo Web Studio)
// Todo el contenido editable vive acá. Lo marcado PENDIENTE CLIENTE hay que confirmarlo.

const CONFIG = {
  negocio: {
    nombre: "Gabriel López Amoblamientos",
    rubro: "Muebles odontológicos y amoblamientos a medida",
    localidad: "Córdoba",
    eslogan: "Diseño y calidad a medida",
    anios: 25,
  },

  contacto: {
    whatsapp: "5493518132083",
    mensajeWhatsapp: "¡Hola Gabriel! Vi tu web y quería consultar por un mueble.",
    telefono: "+54 9 351 813-2083",
    telefonoLink: "+5493518132083",
    instagram: "https://instagram.com/nlamoblar",
    instagramUser: "@nlamoblar",
    direccion: "Córdoba, Argentina", // PENDIENTE CLIENTE: dirección exacta del taller
    mapsEmbed: "https://www.google.com/maps?q=C%C3%B3rdoba%2C+Argentina&output=embed", // PENDIENTE CLIENTE: ubicación real
    mapsLink: "https://www.google.com/maps/search/?api=1&query=C%C3%B3rdoba%2C+Argentina",
    horarios: "Atención por WhatsApp las 24 horas, todos los días",
  },

  seo: {
    titulo: "Muebles odontológicos a medida en Córdoba | Gabriel López Amoblamientos",
    descripcion: "Fabricamos muebles para consultorios odontológicos y amoblamientos a medida en Córdoba. 25 años de experiencia, envíos a todo el país. Pedí tu presupuesto por WhatsApp.",
    url: "https://gabriellopezamoblamientos.com.ar", // PENDIENTE CLIENTE: dominio
  },

  // Cada producto se dibuja en 3D con js/mueble3d.js (campo "modelo").
  productos: [
    {
      id: "rodante-1-cajon",
      modelo: "rodante1",
      categoria: "Unidades rodantes",
      nombre: "Unidad rodante odontológica",
      subtitulo: "1 cajón + espacio abierto",
      etiqueta: "Compacta",
      precio: 132000,
      medidas: { ancho: 45, profundidad: 30, altura: 80 },
      descripcion: "Compacta y funcional, pensada para aprovechar cada centímetro del consultorio. Un cajón para instrumental y accesorios, y compartimientos abiertos para guardar más.",
      caracteristicas: [
        ["1 cajón", "Espacio ideal para instrumental y accesorios"],
        ["Espacio abierto", "Compartimiento inferior amplio para mayor capacidad"],
        ["Fácil de mover", "Con ruedas: liviana y práctica para trasladar"],
        ["Melamina de 18 mm", "Alta resistencia"],
        ["Fácil de limpiar", "Superficies lisas, higiénicas y duraderas"],
      ],
      acciones: [{ label: "Abrir cajón", clase: "open" }],
    },
    {
      id: "rodante-4-cajones",
      modelo: "rodante4",
      categoria: "Unidades rodantes",
      nombre: "Unidad rodante odontológica",
      subtitulo: "4 cajones + puerta inferior",
      etiqueta: "Precio de oferta",
      precio: 325000,
      medidas: { ancho: 45, profundidad: 30, altura: 80 },
      descripcion: "La más completa para el día a día: cuatro cajones amplios con correderas metálicas suaves y una puerta inferior con espacio extra de guardado.",
      caracteristicas: [
        ["4 cajones amplios", "Correderas metálicas suaves"],
        ["Puerta inferior", "Espacio extra de guardado"],
        ["Con ruedas", "Fácil de mover y posicionar"],
        ["Melamina de 18 mm", "Resistente y durable"],
        ["Diseño profesional", "Funcional y resistente"],
      ],
      acciones: [
        { label: "Abrir cajones", clase: "open" },
        { label: "Abrir puerta", clase: "door-open" },
      ],
    },
    {
      id: "rodante-quirurgica",
      modelo: "quirurgica",
      categoria: "Unidades rodantes",
      nombre: "Unidad rodante quirúrgica",
      subtitulo: "Mesa con laterales extensibles",
      etiqueta: "Consultorios y quirófanos",
      precio: 445000,
      medidas: { ancho: 45, profundidad: 30, altura: 80, extendida: 90 },
      descripcion: "Ideal para consultorios y quirófanos. Cuatro cajones, puerta inferior y una mesa que se extiende hasta 90 cm con sus laterales rebatibles. Máxima higiene y alta resistencia.",
      caracteristicas: [
        ["Mesa extendida de 90 cm", "Laterales extensibles"],
        ["4 cajones amplios", "Correderas metálicas suaves y resistentes"],
        ["Puerta inferior", "Espacio extra de guardado"],
        ["Con ruedas", "Fácil de mover y posicionar"],
        ["Fácil de limpiar y desinfectar", "Melamina de 18 mm de alta resistencia"],
      ],
      acciones: [
        { label: "Extender laterales", clase: "wings" },
        { label: "Abrir cajones", clase: "open" },
        { label: "Abrir puerta", clase: "door-open" },
      ],
    },
    {
      id: "mueble-3-cuerpos",
      modelo: "tres",
      categoria: "Muebles de consultorio",
      nombre: "Mueble odontológico 3 cuerpos",
      subtitulo: "Incluye unidad rodante",
      etiqueta: "Incluye unidad rodante",
      precio: 527000,
      medidas: { ancho: 120, profundidad: 40, altura: 80 },
      descripcion: "El mueble completo para tu consultorio: dos puertas, un cajón y una unidad rodante de 5 cajones con ruedas que se guarda dentro del mueble y se saca cuando la necesitás.",
      caracteristicas: [
        ["2 puertas", "Amplio espacio de guardado"],
        ["1 cajón", "Ideal para utensilios y accesorios"],
        ["Unidad rodante", "5 cajones amplios con ruedas"],
        ["Melamina de 18 mm", "Resistente y durable"],
        ["Fácil de limpiar", "Superficies lisas y resistentes"],
      ],
      acciones: [
        { label: "Sacar unidad rodante", clase: "pull" },
        { label: "Abrir cajones", clase: "open" },
        { label: "Abrir puertas", clase: "door-open" },
      ],
    },
  ],

  // Otras líneas que fabrica (salen del logo del perfil de Instagram)
  lineas: [
    { icono: "placard", titulo: "Placares a medida", texto: "Diseñados para tu ambiente: puertas corredizas o batientes, interiores a tu gusto." },
    { icono: "escritorio", titulo: "Escritorios a medida", texto: "Para casa u oficina, con cajoneras y la medida justa de tu espacio." },
    { icono: "tv", titulo: "Muebles de TV", texto: "Racks y paneles a medida, con guardado y terminaciones en madera o melamina." },
    { icono: "luz", titulo: "Mesas de luz", texto: "Funcionales y prolijas, a juego con el resto de tu dormitorio." },
    { icono: "consultorio", titulo: "Muebles para consultorios", texto: "Nuestra especialidad: unidades rodantes y amoblamientos para odontólogos y quirófanos." },
  ],

  ventajas: [
    { titulo: "Fabricación propia", texto: "Del diseño a la entrega, lo hacemos nosotros. Sin intermediarios." },
    { titulo: "Diseños a medida", texto: "Si no encontrás la medida que necesitás, lo fabricamos para vos." },
    { titulo: "Garantía de calidad", texto: "Melamina de 18 mm, correderas metálicas y terminaciones prolijas." },
    { titulo: "Atención personalizada", texto: "Hablás directo con Gabriel, por WhatsApp, a cualquier hora." },
  ],

  pasos: [
    { titulo: "Elegí tu mueble", texto: "Mirá los modelos en 3D o contanos qué necesitás y con qué medidas." },
    { titulo: "Escribinos por WhatsApp", texto: "Te confirmamos precio, plazos y detalles. Respondemos rápido." },
    { titulo: "Lo fabricamos y te lo enviamos", texto: "Embalaje seguro y protegido, con envíos a todo el país." },
  ],

  resenas: [
    // PENDIENTE CLIENTE: sumar reseñas reales de clientes (Google o Instagram)
    // { autor: "Dra. Laura M.", texto: "Excelente calidad.", estrellas: 5 },
  ],
};

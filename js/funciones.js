// --- DATOS INICIALES ---
const categoriasPorDefecto = [
    "Accesorios Tecnológicos",
    "Papelería y Suministros",
    "Equipos de Computación",
    "Servicios de Impresión",
    "Conectividad y Redes"
];

// 15 PRODUCTOS POR CATEGORÍA (75 TOTAL) CON DESCRIPCIÓN
const productosPorDefecto = [
    // 1. ACCESORIOS TECNOLÓGICOS (1 - 15)
    { id: 1, nombre: "Mouse Inalámbrico Óptico 1600 DPI", descripcion: "Conexión 2.4 GHz estable, diseño ergonómico y desplazamiento preciso.", categoria: "Accesorios Tecnológicos", precio: 12.50, stock: 15, oferta: "no", imagen: "imagen/prod-1.jpg" },
    { id: 2, nombre: "Teclado Multimedia USB Español", descripcion: "Distribución en español con teclas suaves y accesos directos multimedia.", categoria: "Accesorios Tecnológicos", precio: 15.00, stock: 10, oferta: "si", imagen: "imagen/prod-2.jpg" },
    { id: 3, nombre: "Audífonos Diadema con Micrófono", descripcion: "Almohadillas acolchadas y micrófono claro para clases y videollamadas.", categoria: "Accesorios Tecnológicos", precio: 18.50, stock: 8, oferta: "no", imagen: "imagen/prod-3.jpg" },
    { id: 4, nombre: "Memoria USB 64GB 3.0 Alta Velocidad", descripcion: "Transferencia rápida de archivos, documentos y respaldos portátiles.", categoria: "Accesorios Tecnológicos", precio: 11.00, stock: 25, oferta: "no", imagen: "imagen/prod-4.jpg" },
    { id: 5, nombre: "Webcam Full HD 1080p con Micrófono", descripcion: "Imagen nítida en alta definición con micrófono integrado Plug & Play.", categoria: "Accesorios Tecnológicos", precio: 28.00, stock: 6, oferta: "si", imagen: "imagen/prod-5.jpg" },
    { id: 6, nombre: "Hub USB 4 Puertos 3.0", descripcion: "Expande un puerto USB en cuatro conexiones de alta velocidad.", categoria: "Accesorios Tecnológicos", precio: 14.50, stock: 12, oferta: "no", imagen: "imagen/prod-6.jpg" },
    { id: 7, nombre: "Base Enfriadora para Laptop 2 Ventiladores", descripcion: "Mejora el flujo de aire y ofrece inclinación cómoda para trabajar.", categoria: "Accesorios Tecnológicos", precio: 22.00, stock: 9, oferta: "no", imagen: "imagen/prod-7.jpg" },
    { id: 8, nombre: "Mousepad Ergonómico con Reposamuñecas", descripcion: "Almohadilla de gel suave que reduce la tensión en la muñeca.", categoria: "Accesorios Tecnológicos", precio: 7.50, stock: 20, oferta: "no", imagen: "imagen/prod-8.jpg" },
    { id: 9, nombre: "Combo Teclado y Mouse Inalámbrico", descripcion: "Conjunto inalámbrico compacto con un solo receptor nano USB.", categoria: "Accesorios Tecnológicos", precio: 26.50, stock: 11, oferta: "si", imagen: "imagen/prod-9.jpg" },
    { id: 10, nombre: "Parlantes Estéreo USB para PC", descripcion: "Sonido claro y compacto alimentado por USB para escritorio.", categoria: "Accesorios Tecnológicos", precio: 16.00, stock: 14, oferta: "no", imagen: "imagen/prod-10.jpg" },
    { id: 11, nombre: "Adaptador HDMI a VGA con Audio", descripcion: "Convierte señal digital HDMI a monitor o proyector VGA con audio.", categoria: "Accesorios Tecnológicos", precio: 9.50, stock: 18, oferta: "no", imagen: "imagen/prod-11.jpg" },
    { id: 12, nombre: "Cable HDMI 2.0 Alta Velocidad 3 Metros", descripcion: "Soporta resolución 4K y audio envolvente sin pérdida de señal.", categoria: "Accesorios Tecnológicos", precio: 8.75, stock: 22, oferta: "no", imagen: "imagen/prod-12.jpg" },
    { id: 13, nombre: "Funda Protectora para Laptop 15.6\"", descripcion: "Interior acolchado resistente a golpes y salpicaduras ligeras.", categoria: "Accesorios Tecnológicos", precio: 17.00, stock: 10, oferta: "no", imagen: "imagen/prod-13.jpg" },
    { id: 14, nombre: "Kit de Limpieza para Pantallas y Teclados", descripcion: "Incluye solución segura, brocha y paño de microfibra reutilizable.", categoria: "Accesorios Tecnológicos", precio: 6.50, stock: 30, oferta: "no", imagen: "imagen/prod-14.jpg" },
    { id: 15, nombre: "Memoria MicroSD 128GB Clase 10 con Adaptador", descripcion: "Ideal para cámaras, teléfonos y tablets con adaptador SD incluido.", categoria: "Accesorios Tecnológicos", precio: 19.50, stock: 16, oferta: "si", imagen: "imagen/prod-15.jpg" },

    // 2. PAPELERÍA Y SUMINISTROS (16 - 30)
    { id: 16, nombre: "Resma de Papel Bond Carta 500 Hojas", descripcion: "Papel blanco uniforme de 75 g/m² ideal para impresión diaria y copias.", categoria: "Papelería y Suministros", precio: 5.75, stock: 40, oferta: "no", imagen: "imagen/prod-16.jpg" },
    { id: 17, nombre: "Caja de Bolígrafos Azules Punta Media (12 un)", descripcion: "Tinta fluida de secado rápido para escritura limpia sin manchas.", categoria: "Papelería y Suministros", precio: 3.50, stock: 35, oferta: "no", imagen: "imagen/prod-17.jpg" },
    { id: 18, nombre: "Cuaderno Espiral 100 Hojas Rayado", descripcion: "Encuadernación resistente con hojas rayadas para clases y apuntes.", categoria: "Papelería y Suministros", precio: 2.25, stock: 50, oferta: "si", imagen: "imagen/prod-18.jpg" },
    { id: 19, nombre: "Paquete de Carpetas Manila Carta (25 un)", descripcion: "Cartulina resistente para organizar documentos y expedientes.", categoria: "Papelería y Suministros", precio: 4.50, stock: 28, oferta: "no", imagen: "imagen/prod-19.jpg" },
    { id: 20, nombre: "Engrapadora Metálica Estándar + Grapas", descripcion: "Cuerpo metálico duradero para uso constante en oficina o estudio.", categoria: "Papelería y Suministros", precio: 8.25, stock: 15, oferta: "no", imagen: "imagen/prod-20.jpg" },
    { id: 21, nombre: "Set de Resaltadores Fluorescentes (6 colores)", descripcion: "Colores vivos de alta visibilidad que no traspasan la mayoría del papel.", categoria: "Papelería y Suministros", precio: 4.75, stock: 24, oferta: "no", imagen: "imagen/prod-21.jpg" },
    { id: 22, nombre: "Bloc de Notas Adhesivas Post-it (400 hojas)", descripcion: "Adhesivo reposicionable práctico para recordatorios y marcadores.", categoria: "Papelería y Suministros", precio: 3.90, stock: 32, oferta: "no", imagen: "imagen/prod-22.jpg" },
    { id: 23, nombre: "Perforadora de 2 Huecos Metálica", descripcion: "Perforación alineada y precisa para carpetas y archivadores.", categoria: "Papelería y Suministros", precio: 7.00, stock: 14, oferta: "no", imagen: "imagen/prod-23.jpg" },
    { id: 24, nombre: "Archivador de Palanca Tamaño Oficio", descripcion: "Lomo ancho con mecanismo de palanca firme para gran volumen de hojas.", categoria: "Papelería y Suministros", precio: 4.25, stock: 45, oferta: "si", imagen: "imagen/prod-24.jpg" },
    { id: 25, nombre: "Tijera de Oficina Acero Inoxidable 8\"", descripcion: "Hojas de acero afiladas con mango ergonómico para cortes precisos.", categoria: "Papelería y Suministros", precio: 3.25, stock: 20, oferta: "no", imagen: "imagen/prod-25.jpg" },
    { id: 26, nombre: "Cinta Adhesiva Transparente Empaque (3 rollos)", descripcion: "Alta adherencia para sellar cajas, paquetes y sobres con firmeza.", categoria: "Papelería y Suministros", precio: 4.80, stock: 19, oferta: "no", imagen: "imagen/prod-26.jpg" },
    { id: 27, nombre: "Caja de Clips Metálicos N°1 (100 un)", descripcion: "Sujeción práctica de hojas sin perforar ni dañar el papel.", categoria: "Papelería y Suministros", precio: 1.50, stock: 60, oferta: "no", imagen: "imagen/prod-27.jpg" },
    { id: 28, nombre: "Marcadores Permanentes Negros (Caja 12 un)", descripcion: "Trazo firme sobre cartón, plástico, metal y superficies variadas.", categoria: "Papelería y Suministros", precio: 9.50, stock: 16, oferta: "no", imagen: "imagen/prod-28.jpg" },
    { id: 29, nombre: "Calculadora Científica 240 Funciones", descripcion: "Funciones trigonométricas, estadísticas y fracciones en pantalla clara.", categoria: "Papelería y Suministros", precio: 13.50, stock: 12, oferta: "si", imagen: "imagen/prod-29.jpg" },
    { id: 30, nombre: "Sobres Manila Tamaño Carta (Paquete 25 un)", descripcion: "Ideales para envío y resguardo seguro de documentos tamaño carta.", categoria: "Papelería y Suministros", precio: 3.75, stock: 30, oferta: "no", imagen: "imagen/prod-30.jpg" },

    // 3. EQUIPOS DE COMPUTACIÓN (31 - 45)
    { id: 31, nombre: "Tablet Educativa 10.1\" 64GB Wi-Fi", descripcion: "Pantalla amplia de 10.1\" ideal para lectura, tareas y plataformas educativas.", categoria: "Equipos de Computación", precio: 115.00, stock: 7, oferta: "si", imagen: "imagen/prod-31.jpg" },
    { id: 32, nombre: "Monitor LED 22\" Full HD 75Hz", descripcion: "Resolución 1080p con tasa de refresco de 75Hz para trabajo fluido.", categoria: "Equipos de Computación", precio: 98.00, stock: 5, oferta: "no", imagen: "imagen/prod-32.jpg" },
    { id: 33, nombre: "Disco Duro Externo Portátil 1TB USB 3.0", descripcion: "1TB de almacenamiento portátil para respaldos, videos y proyectos.", categoria: "Equipos de Computación", precio: 62.00, stock: 9, oferta: "no", imagen: "imagen/prod-33.jpg" },
    { id: 34, nombre: "Unidad Estado Sólido SSD 480GB SATA", descripcion: "Acelera el arranque del sistema y la apertura de programas en PC o laptop.", categoria: "Equipos de Computación", precio: 42.00, stock: 14, oferta: "si", imagen: "imagen/prod-34.jpg" },
    { id: 35, nombre: "Impresora Multifuncional Sistema Continuo", descripcion: "Imprime, escanea y copia con bajo costo por página gracias a su tanque.", categoria: "Equipos de Computación", precio: 185.00, stock: 4, oferta: "no", imagen: "imagen/prod-35.jpg" },
    { id: 36, nombre: "Regulador de Voltaje 8 Tomas 1200VA", descripcion: "Protege tus equipos electrónicos contra picos y variaciones de voltaje.", categoria: "Equipos de Computación", precio: 24.50, stock: 12, oferta: "no", imagen: "imagen/prod-36.jpg" },
    { id: 37, nombre: "UPS Respaldo de Energía 650VA", descripcion: "Batería de respaldo para mantener tu equipo encendido ante apagones.", categoria: "Equipos de Computación", precio: 54.00, stock: 8, oferta: "no", imagen: "imagen/prod-37.jpg" },
    { id: 38, nombre: "Memoria RAM DDR4 8GB 3200MHz Laptop", descripcion: "Módulo SO-DIMM DDR4 a 3200MHz para mejorar la multitarea en portátil.", categoria: "Equipos de Computación", precio: 29.00, stock: 11, oferta: "no", imagen: "imagen/prod-38.jpg" },
    { id: 39, nombre: "Memoria RAM DDR4 16GB 3200MHz PC", descripcion: "Módulo de escritorio de 16GB a 3200MHz para mayor fluidez y rendimiento.", categoria: "Equipos de Computación", precio: 48.00, stock: 7, oferta: "si", imagen: "imagen/prod-39.jpg" },
    { id: 40, nombre: "Monitor Curvo 24\" Full HD Sin Bordes", descripcion: "Diseño curvo inmersivo de 24\" con marcos delgados y resolución Full HD.", categoria: "Equipos de Computación", precio: 135.00, stock: 4, oferta: "no", imagen: "imagen/prod-40.jpg" },
    { id: 41, nombre: "Lector de Código de Barras Láser USB", descripcion: "Lectura rápida y precisa para punto de venta, cajas e inventarios.", categoria: "Equipos de Computación", precio: 36.00, stock: 9, oferta: "no", imagen: "imagen/prod-41.jpg" },
    { id: 42, nombre: "Impresora Térmica de Recibos 80mm USB", descripcion: "Impresión térmica rápida sin tinta para recibos, tickets y comprobantes.", categoria: "Equipos de Computación", precio: 68.00, stock: 6, oferta: "no", imagen: "imagen/prod-42.jpg" },
    { id: 43, nombre: "Cargador Universal para Laptop 90W", descripcion: "Incluye puntas intercambiables y protecciones contra sobrecarga.", categoria: "Equipos de Computación", precio: 25.00, stock: 15, oferta: "no", imagen: "imagen/prod-43.jpg" },
    { id: 44, nombre: "Case Externo para Disco Duro 2.5\" USB 3.0", descripcion: "Convierte un disco o SSD SATA de 2.5\" en unidad externa portátil.", categoria: "Equipos de Computación", precio: 11.50, stock: 18, oferta: "no", imagen: "imagen/prod-44.jpg" },
    { id: 45, nombre: "Disco Duro Externo 2TB USB 3.0", descripcion: "Amplia capacidad de 2TB para archivos pesados, respaldos y multimedia.", categoria: "Equipos de Computación", precio: 84.00, stock: 6, oferta: "si", imagen: "imagen/prod-45.jpg" },

    // 4. SERVICIOS DE IMPRESIÓN (46 - 60)
    { id: 46, nombre: "Pack 100 Copias Blanco y Negro Carta", descripcion: "100 copias o impresiones en blanco y negro tamaño carta listas al instante.", categoria: "Servicios de Impresión", precio: 5.00, stock: 99, oferta: "no", imagen: "imagen/prod-46.jpg" },
    { id: 47, nombre: "Impresión a Color Alta Calidad (25 páginas)", descripcion: "25 páginas a color con excelente definición para presentaciones y guías.", categoria: "Servicios de Impresión", precio: 6.50, stock: 99, oferta: "si", imagen: "imagen/prod-47.jpg" },
    { id: 48, nombre: "Anillado Espiral con Portada Transparente", descripcion: "Acabado ordenado y resistente con tapa frontal transparente y contraportada.", categoria: "Servicios de Impresión", precio: 2.50, stock: 99, oferta: "no", imagen: "imagen/prod-48.jpg" },
    { id: 49, nombre: "Plastificado / Laminado Tamaño Carta", descripcion: "Protección térmica rígida tamaño carta contra humedad y desgaste.", categoria: "Servicios de Impresión", precio: 1.50, stock: 99, oferta: "no", imagen: "imagen/prod-49.jpg" },
    { id: 50, nombre: "Plastificado Tamaño Carnet / Cédula", descripcion: "Laminado compacto ideal para carnets, identificaciones y tarjetas.", categoria: "Servicios de Impresión", precio: 1.00, stock: 99, oferta: "no", imagen: "imagen/prod-50.jpg" },
    { id: 51, nombre: "Impresión de Fotos Brillantes 4x6\" (10 un)", descripcion: "10 fotografías en papel fotográfico brillante tamaño 4x6 pulgadas.", categoria: "Servicios de Impresión", precio: 4.50, stock: 99, oferta: "no", imagen: "imagen/prod-51.jpg" },
    { id: 52, nombre: "Escaneo y Digitalización a PDF (20 páginas)", descripcion: "Digitalización nítida de hasta 20 páginas entregada en archivo PDF.", categoria: "Servicios de Impresión", precio: 3.00, stock: 99, oferta: "no", imagen: "imagen/prod-52.jpg" },
    { id: 53, nombre: "Diseño e Impresión de Tarjetas de Presentación (100 un)", descripcion: "100 tarjetas personalizadas con diseño profesional para tu negocio o marca.", categoria: "Servicios de Impresión", precio: 15.00, stock: 99, oferta: "si", imagen: "imagen/prod-53.jpg" },
    { id: 54, nombre: "Impresión de Volantes Publicitarios (100 un)", descripcion: "100 volantes promocionales ideales para anunciar servicios o eventos.", categoria: "Servicios de Impresión", precio: 18.00, stock: 99, oferta: "no", imagen: "imagen/prod-54.jpg" },
    { id: 55, nombre: "Empastado Térmico de Tesis o Informes", descripcion: "Presentación formal y firme para proyectos finales, informes y tesis.", categoria: "Servicios de Impresión", precio: 8.50, stock: 99, oferta: "no", imagen: "imagen/prod-55.jpg" },
    { id: 56, nombre: "Impresión en Papel Adhesivo / Sticker (10 hojas)", descripcion: "10 hojas adhesivas impresas para etiquetas, empaques y calcomanías.", categoria: "Servicios de Impresión", precio: 7.50, stock: 99, oferta: "no", imagen: "imagen/prod-56.jpg" },
    { id: 57, nombre: "Impresión de Planos / Afiche Tabloide 11x17\"", descripcion: "Impresión en formato tabloide 11x17\" para planos, carteles o afiches.", categoria: "Servicios de Impresión", precio: 2.00, stock: 99, oferta: "no", imagen: "imagen/prod-57.jpg" },
    { id: 58, nombre: "Redacción e Impresión de Currículum Vitae", descripcion: "Estructura limpia y moderna con impresión lista para postulaciones.", categoria: "Servicios de Impresión", precio: 4.00, stock: 99, oferta: "si", imagen: "imagen/prod-58.jpg" },
    { id: 59, nombre: "Impresión de Diplomas en Papel Opalina (5 un)", descripcion: "5 diplomas impresos en papel opalina de textura elegante y firme.", categoria: "Servicios de Impresión", precio: 5.50, stock: 99, oferta: "no", imagen: "imagen/prod-59.jpg" },
    { id: 60, nombre: "Pack 500 Copias Blanco y Negro Económico", descripcion: "Paquete de 500 copias a precio económico para alto volumen.", categoria: "Servicios de Impresión", precio: 20.00, stock: 99, oferta: "si", imagen: "imagen/prod-60.jpg" },

    // 5. CONECTIVIDAD Y REDES (61 - 75)
    { id: 61, nombre: "Cable de Red Patch Cord Cat6 5 Metros", descripcion: "Cable de red de 5 metros listo para conectar PC, consola o router.", categoria: "Conectividad y Redes", precio: 4.50, stock: 30, oferta: "no", imagen: "imagen/prod-61.jpg" },
    { id: 62, nombre: "Router Wi-Fi Doble Banda AC1200 4 Antenas", descripcion: "Doble banda (2.4 GHz y 5 GHz) con 4 antenas para mejor cobertura.", categoria: "Conectividad y Redes", precio: 34.00, stock: 10, oferta: "si", imagen: "imagen/prod-62.jpg" },
    { id: 63, nombre: "Adaptador USB Wi-Fi Nano 300Mbps", descripcion: "Receptor inalámbrico ultracompacto hasta 300Mbps para PC o portátil.", categoria: "Conectividad y Redes", precio: 9.75, stock: 22, oferta: "no", imagen: "imagen/prod-63.jpg" },
    { id: 64, nombre: "Repetidor Amplificador de Señal Wi-Fi", descripcion: "Extiende el alcance de tu red inalámbrica hacia zonas con poca señal.", categoria: "Conectividad y Redes", precio: 21.50, stock: 14, oferta: "no", imagen: "imagen/prod-64.jpg" },
    { id: 65, nombre: "Switch de Red Gigabit 8 Puertos", descripcion: "8 puertos Gigabit Ethernet para conectar múltiples equipos sin demoras.", categoria: "Conectividad y Redes", precio: 26.00, stock: 8, oferta: "no", imagen: "imagen/prod-65.jpg" },
    { id: 66, nombre: "Cable de Red Cat6 15 Metros Armado", descripcion: "Cable Cat6 de 15 metros ponchado de fábrica con conectores RJ45.", categoria: "Conectividad y Redes", precio: 9.50, stock: 18, oferta: "no", imagen: "imagen/prod-66.jpg" },
    { id: 67, nombre: "Bolsa de Conectores RJ45 Cat6 (50 unidades)", descripcion: "50 conectores modulares RJ45 para cableado de red estructurado.", categoria: "Conectividad y Redes", precio: 6.50, stock: 25, oferta: "no", imagen: "imagen/prod-67.jpg" },
    { id: 68, nombre: "Pinza Ponchadora Crimpadora RJ45 / RJ11", descripcion: "Herramienta de acero para ponchar, cortar y pelar cables de red.", categoria: "Conectividad y Redes", precio: 14.00, stock: 9, oferta: "no", imagen: "imagen/prod-68.jpg" },
    { id: 69, nombre: "Probador Tester de Cables de Red RJ45", descripcion: "Verifica continuidad y conexión correcta de pares en cables RJ45/RJ11.", categoria: "Conectividad y Redes", precio: 11.50, stock: 11, oferta: "no", imagen: "imagen/prod-69.jpg" },
    { id: 70, nombre: "Adaptador USB a Ethernet Gigabit RJ45", descripcion: "Añade conexión de red cableada estable y rápida mediante puerto USB.", categoria: "Conectividad y Redes", precio: 13.50, stock: 16, oferta: "si", imagen: "imagen/prod-70.jpg" },
    { id: 71, nombre: "Switch de Red 5 Puertos 10/100Mbps", descripcion: "5 puertos Ethernet compactos para expandir red doméstica u oficina.", categoria: "Conectividad y Redes", precio: 15.50, stock: 12, oferta: "no", imagen: "imagen/prod-71.jpg" },
    { id: 72, nombre: "Cable de Red Cat6 30 Metros Exterior", descripcion: "30 metros de cable Cat6 resistente para tendidos largos o exteriores.", categoria: "Conectividad y Redes", precio: 16.50, stock: 10, oferta: "no", imagen: "imagen/prod-72.jpg" },
    { id: 73, nombre: "Router Wi-Fi 6 AX1800 Alta Cobertura", descripcion: "Wi-Fi 6 de nueva generación con mayor velocidad, capacidad y estabilidad.", categoria: "Conectividad y Redes", precio: 58.00, stock: 5, oferta: "si", imagen: "imagen/prod-73.jpg" },
    { id: 74, nombre: "Adaptador USB Wi-Fi Doble Banda AC600 con Antena", descripcion: "Antena externa de ganancia para mejorar recepción inalámbrica en PC.", categoria: "Conectividad y Redes", precio: 16.00, stock: 15, oferta: "no", imagen: "imagen/prod-74.jpg" },
    { id: 75, nombre: "Acoplador Unión Hembra-Hembra RJ45 Cat6", descripcion: "Une dos cables de red RJ45 fácilmente sin necesidad de empalmes.", categoria: "Conectividad y Redes", precio: 2.50, stock: 40, oferta: "no", imagen: "imagen/prod-75.jpg" }
];

const cuponesPorDefecto = [
    { codigo: "POLAR10", descuento: 10 },
    { codigo: "INFOPLAZA15", descuento: 15 }
];

const nosotrosPorDefecto = {
    titulo: "Sobre Polar Infoplaza",
    intro: "Tu aliado tecnológico y centro de soluciones digitales, papelería y equipamiento para estudiantes, hogares y oficinas en Panamá.",
    mision: "Facilitar el acceso a herramientas tecnológicas y suministros de calidad impulsando la productividad.",
    vision: "Consolidarnos como la tienda virtual de referencia en Panamá Oeste.",
    sedes: "Sede Chorrera: Plaza Panamá Oeste.\nSede Panamá: Vista Hermosa."
};

const faqPorDefecto = [
    { pregunta: "¿Cuáles son los métodos de pago?", respuesta: "Aceptamos Yappy, transferencia ACH, tarjetas y efectivo al retirar." },
    { pregunta: "¿Realizan entregas a domicilio?", respuesta: "Sí, realizamos entregas en Panamá Oeste y Área Metropolitana, o retiro en sucursal." }
];

const contactoPorDefecto = {
    telPanama: "229-0028",
    telChorrera: "350-1150",
    email: "info@polarinfoplaza.com",
    whatsapp: "50760000000",
    dirChorrera: "Chorrera, Plaza Panamá Oeste",
    dirPanama: "Vista Hermosa, Calle 66A Oeste"
};

const sliderPorDefecto = [
    {
        titulo: "¿Te domina el caos?",
        texto: "Organiza tu espacio con nuestros suministros de tecnología y papelería.",
        btnText: "Ver Soluciones",
        btnLink: "productos.html",
        imagen: "imagen/prod-32.jpg"
    },
    {
        titulo: "Equipos y Redes de Alto Rendimiento",
        texto: "Routers Wi-Fi 6, SSD y monitores con garantía local en Panamá Oeste.",
        btnText: "Explorar Equipos",
        btnLink: "productos.html?categoria=Equipos%20de%20Computaci%C3%B3n",
        imagen: "imagen/prod-73.jpg"
    },
    {
        titulo: "Centro de Impresión y Papelería",
        texto: "Todo para tus trabajos universitarios, oficina y emprendimiento.",
        btnText: "Ver Servicios",
        btnLink: "productos.html?categoria=Servicios%20de%20Impresi%C3%B3n",
        imagen: "imagen/prod-35.jpg"
    }
];

// --- GESTIÓN LOCALSTORAGE ---
function obtenerProductos() {
    const versionActual = 'v3_75_productos_desc';
    if (localStorage.getItem('polar_catalogo_version') !== versionActual) {
        localStorage.setItem('polar_productos', JSON.stringify(productosPorDefecto));
        localStorage.setItem('polar_categorias', JSON.stringify(categoriasPorDefecto));
        localStorage.setItem('polar_catalogo_version', versionActual);
        return productosPorDefecto;
    }
    const guardados = localStorage.getItem('polar_productos');
    if (guardados) return JSON.parse(guardados);
    localStorage.setItem('polar_productos', JSON.stringify(productosPorDefecto));
    return productosPorDefecto;
}
function guardarProductos(l) { localStorage.setItem('polar_productos', JSON.stringify(l)); }

function obtenerCategorias() {
    const g = localStorage.getItem('polar_categorias');
    if (g) return JSON.parse(g);
    localStorage.setItem('polar_categorias', JSON.stringify(categoriasPorDefecto));
    return categoriasPorDefecto;
}
function guardarCategorias(l) { localStorage.setItem('polar_categorias', JSON.stringify(l)); }

function obtenerCupones() {
    const g = localStorage.getItem('polar_cupones');
    if (g) return JSON.parse(g);
    localStorage.setItem('polar_cupones', JSON.stringify(cuponesPorDefecto));
    return cuponesPorDefecto;
}
function guardarCupones(l) { localStorage.setItem('polar_cupones', JSON.stringify(l)); }

function obtenerPedidos() { return JSON.parse(localStorage.getItem('polar_pedidos')) || []; }
function guardarPedidos(l) { localStorage.setItem('polar_pedidos', JSON.stringify(l)); }

function obtenerNosotros() {
    const g = localStorage.getItem('polar_nosotros');
    if (g) return JSON.parse(g);
    localStorage.setItem('polar_nosotros', JSON.stringify(nosotrosPorDefecto));
    return nosotrosPorDefecto;
}
function guardarNosotros(d) { localStorage.setItem('polar_nosotros', JSON.stringify(d)); }

function obtenerFaqs() {
    const g = localStorage.getItem('polar_faqs');
    if (g) return JSON.parse(g);
    localStorage.setItem('polar_faqs', JSON.stringify(faqPorDefecto));
    return faqPorDefecto;
}
function guardarFaqs(l) { localStorage.setItem('polar_faqs', JSON.stringify(l)); }

function obtenerContacto() {
    const g = localStorage.getItem('polar_contacto');
    if (g) return JSON.parse(g);
    localStorage.setItem('polar_contacto', JSON.stringify(contactoPorDefecto));
    return contactoPorDefecto;
}
function guardarContacto(d) { localStorage.setItem('polar_contacto', JSON.stringify(d)); }

function obtenerSlider() {
    const g = localStorage.getItem('polar_slider');
    if (g) return JSON.parse(g);
    localStorage.setItem('polar_slider', JSON.stringify(sliderPorDefecto));
    return sliderPorDefecto;
}
function guardarSlider(l) { localStorage.setItem('polar_slider', JSON.stringify(l)); }

// --- TOAST Y COMPRESIÓN ---
function mostrarToast(mensaje) {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = mensaje;
    container.appendChild(toast);
    setTimeout(() => { toast.remove(); }, 3000);
}

function previsualizarImagen(input, imgId) {
    const preview = document.getElementById(imgId);
    if (!preview) return;
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.src = e.target.result;
            preview.style.display = 'block';
        };
        reader.readAsDataURL(input.files[0]);
    }
}

function comprimirImagenYConvertir(fileInput, callback) {
    if (!fileInput || !fileInput.files || !fileInput.files[0]) { callback(null); return; }
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            const MAX = 900;
            let w = img.width, h = img.height;
            if (w > h && w > MAX) { h *= MAX / w; w = MAX; }
            else if (h > MAX) { w *= MAX / h; h = MAX; }
            canvas.width = w; canvas.height = h;
            canvas.getContext('2d').drawImage(img, 0, 0, w, h);
            callback(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(fileInput.files[0]);
}

// --- MODAL VISTA RÁPIDA ---
function asegurarModalProducto() {
    let modal = document.getElementById('modal-vista-rapida');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'modal-vista-rapida';
    modal.className = 'quick-modal-overlay';
    modal.onclick = (e) => { if (e.target === modal) cerrarModalProducto(); };
    modal.innerHTML = `
        <div class="quick-modal-card">
            <button type="button" class="quick-modal-close" onclick="cerrarModalProducto()">✕</button>
            <div style="background:#f8fafc; padding:12px; border-radius:6px; display:flex; align-items:center; justify-content:center; height:230px;">
                <img id="qr-img" src="" alt="" style="max-width:100%; max-height:100%; object-fit:contain;">
            </div>
            <div>
                <span id="qr-cat" style="font-size:0.8rem; color:#0088a9; font-weight:bold;"></span>
                <h3 id="qr-nombre" style="margin:6px 0 6px; color:#0b3c32; font-size:1.25rem;"></h3>
                <p id="qr-desc" style="font-size:0.88rem; color:#475569; margin-bottom:10px; line-height:1.4;"></p>
                <div id="qr-precio" style="font-size:1.35rem; font-weight:bold; color:#0b3c32; margin-bottom:8px;"></div>
                <p id="qr-stock" style="font-size:0.85rem; color:#64748b; margin-bottom:14px;"></p>
                <div style="display:flex; gap:10px; align-items:center;">
                    <input type="number" id="qr-cantidad" value="1" min="1" style="width:70px; padding:8px; border:1px solid #cbd5e1; border-radius:4px;">
                    <button type="button" id="qr-btn-agregar" class="add-btn" style="flex:1; padding:10px;">Agregar al carrito</button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    return modal;
}

function abrirModalProducto(id) {
    const prod = obtenerProductos().find(p => p.id === id);
    if (!prod) return;
    const modal = asegurarModalProducto();
    const fallbackImg = `https://placehold.co/300x300/f1f5f9/0b3c32?text=${encodeURIComponent(prod.nombre.substring(0, 18))}`;
    const imgEl = document.getElementById('qr-img');
    imgEl.onerror = function() { this.onerror = null; this.src = fallbackImg; };
    imgEl.src = prod.imagen;

    document.getElementById('qr-cat').textContent = prod.categoria;
    document.getElementById('qr-nombre').textContent = prod.nombre;
    document.getElementById('qr-desc').textContent = prod.descripcion || '';
    document.getElementById('qr-precio').textContent = `B/. ${parseFloat(prod.precio).toFixed(2)}`;
    document.getElementById('qr-stock').textContent = prod.stock > 0 ? `Disponibles: ${prod.stock}` : 'Agotado';

    const cantInput = document.getElementById('qr-cantidad');
    cantInput.value = 1;
    cantInput.max = Math.max(1, prod.stock);

    const btn = document.getElementById('qr-btn-agregar');
    btn.disabled = prod.stock <= 0;
    btn.onclick = () => {
        const cant = Math.max(1, Math.min(prod.stock, parseInt(cantInput.value) || 1));
        agregarAlCarrito(prod.id, cant);
        cerrarModalProducto();
    };

    modal.style.display = 'flex';
}

function cerrarModalProducto() {
    const modal = document.getElementById('modal-vista-rapida');
    if (modal) modal.style.display = 'none';
}

// --- CARRUSEL DE INICIO ---
let indiceSlideActual = 0;
let intervaloSlider = null;

function iniciarCarruselInicio() {
    const tituloEl = document.getElementById('slider-titulo');
    if (!tituloEl) return;
    renderizarSlideActual();
    if (intervaloSlider) clearInterval(intervaloSlider);
    intervaloSlider = setInterval(() => { cambiarSlide(1); }, 5000);
}

function renderizarSlideActual() {
    const slides = obtenerSlider();
    if (!slides || slides.length === 0) return;
    if (indiceSlideActual >= slides.length) indiceSlideActual = 0;
    if (indiceSlideActual < 0) indiceSlideActual = slides.length - 1;

    const slide = slides[indiceSlideActual];
    const tituloEl = document.getElementById('slider-titulo');
    const textoEl = document.getElementById('slider-texto');
    const btnEl = document.getElementById('slider-btn');
    const imgEl = document.getElementById('slider-img');
    const dotsContainer = document.getElementById('slider-dots-container');

    if (tituloEl) tituloEl.textContent = slide.titulo;
    if (textoEl) textoEl.textContent = slide.texto;
    if (btnEl) {
        btnEl.textContent = slide.btnText || "Ver Soluciones";
        btnEl.href = slide.btnLink || "productos.html";
    }
    if (imgEl) {
        const fallback = `https://placehold.co/420x260/0b3c32/ffffff?text=${encodeURIComponent(slide.titulo.substring(0, 20))}`;
        imgEl.onerror = function() { this.onerror = null; this.src = fallback; };
        imgEl.src = slide.imagen || fallback;
    }

    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        slides.forEach((_, idx) => {
            const dot = document.createElement('span');
            dot.className = 'dot' + (idx === indiceSlideActual ? ' active' : '');
            dot.onclick = () => { indiceSlideActual = idx; renderizarSlideActual(); };
            dotsContainer.appendChild(dot);
        });
    }
}

function cambiarSlide(direccion) {
    const slides = obtenerSlider();
    if (!slides || slides.length === 0) return;
    indiceSlideActual = (indiceSlideActual + direccion + slides.length) % slides.length;
    renderizarSlideActual();
}

// --- PRODUCTOS DESTACADOS EN INICIO ---
function cargarProductosDestacadosInicio() {
    const cont = document.getElementById('grid-destacados');
    if (!cont) return;
    const productos = obtenerProductos();
    const destacados = [...productos.filter(p => p.oferta === 'si'), ...productos.filter(p => p.oferta !== 'si')].slice(0, 15);

    cont.innerHTML = '';
    destacados.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        const agotado = p.stock <= 0;
        const fallbackImg = `https://placehold.co/300x300/f1f5f9/0b3c32?text=${encodeURIComponent(p.nombre.substring(0, 18))}`;

        card.innerHTML = `
            ${p.oferta === 'si' ? '<span class="badge-oferta">¡OFERTA!</span>' : ''}
            <div class="product-img-wrapper" style="margin-bottom:0; border-radius:6px 6px 0 0;" onclick="abrirModalProducto(${p.id})">
                <img src="${p.imagen}" alt="${p.nombre}" onerror="this.onerror=null; this.src='${fallbackImg}';">
            </div>
            <p style="margin:0; padding:6px 8px; background:#f8fafc; border-top:1px solid #e2e8f0; border-radius:0 0 6px 6px; font-size:0.78rem; color:#475569; line-height:1.3;" onclick="abrirModalProducto(${p.id})">
                ${p.descripcion || ''}
            </p>
            <div style="margin-top:8px;">
                <span style="font-size:0.75rem; color:#0088a9; font-weight:bold;">${p.categoria}</span>
                <h4 onclick="abrirModalProducto(${p.id})">${p.nombre}</h4>
                <div class="price">B/. ${parseFloat(p.precio).toFixed(2)}</div>
                <p style="font-size:0.8rem; color:${agotado ? '#ef4444' : '#64748b'}; margin-bottom:8px;">
                    Stock: ${agotado ? 'Agotado' : p.stock + ' disponibles'}
                </p>
            </div>
            <button class="add-btn" ${agotado ? 'disabled' : ''} onclick="agregarAlCarrito(${p.id})">
                ${agotado ? 'Agotado' : 'Agregar al carrito'}
            </button>
        `;
        cont.appendChild(card);
    });
}

// --- ESTADÍSTICAS DEL PANEL ADMIN ---
function actualizarEstadisticasAdmin() {
    const elTotal = document.getElementById('stat-total-productos');
    if (!elTotal) return;
    const productos = obtenerProductos();
    const pedidos = obtenerPedidos();

    elTotal.textContent = productos.length;
    document.getElementById('stat-en-oferta').textContent = productos.filter(p => p.oferta === 'si').length;
    document.getElementById('stat-stock-bajo').textContent = productos.filter(p => p.stock < 5).length;
    document.getElementById('stat-pedidos-pendientes').textContent = pedidos.filter(o => o.estado === 'Pendiente').length;
}

// --- CRUD CARRUSEL, NOSOTROS, FAQ Y CONTACTO EN ADMIN ---
function renderizarAdminSlider() {
    const tbody = document.getElementById('admin-tabla-slider');
    if (!tbody) return;
    const slides = obtenerSlider();
    tbody.innerHTML = '';
    slides.forEach((s, index) => {
        const fallback = `https://placehold.co/80x50/0b3c32/ffffff?text=SLIDE`;
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><img src="${s.imagen}" class="admin-thumb" style="width:80px; height:50px; object-fit:cover;" onerror="this.onerror=null; this.src='${fallback}';"></td>
            <td><strong>${s.titulo}</strong></td>
            <td style="font-size:0.85rem;">${s.texto}</td>
            <td><span style="background:#e0f2fe; color:#0369a1; padding:3px 8px; border-radius:4px; font-size:0.8rem;">${s.btnText}</span></td>
            <td>
                <button type="button" onclick="cargarSlideParaEditar(${index})" class="btn-admin-primary" style="padding:4px 8px; font-size:0.8rem;">Editar</button>
                <button type="button" onclick="eliminarSlideAdmin(${index})" class="btn-admin-danger" style="padding:4px 8px; font-size:0.8rem;">Eliminar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function cargarSlideParaEditar(index) {
    const s = obtenerSlider()[index];
    if (!s) return;
    document.getElementById('edit-slide-index').value = index;
    document.getElementById('slide-titulo').value = s.titulo;
    document.getElementById('slide-texto').value = s.texto;
    document.getElementById('slide-btn-text').value = s.btnText;
    document.getElementById('slide-btn-link').value = s.btnLink || 'productos.html';
    document.getElementById('slide-imagen-url').value = s.imagen.startsWith('data:') ? '' : s.imagen;
    const prev = document.getElementById('slide-preview');
    if (prev && s.imagen) { prev.src = s.imagen; prev.style.display = 'block'; }
    document.getElementById('form-titulo-slide').textContent = `🖼️ Editando Diapositiva #${index + 1}`;
    document.getElementById('btn-guardar-slide').textContent = '💾 Actualizar Diapositiva';
    document.getElementById('btn-cancelar-slide').style.display = 'inline-block';
}

function cancelarEdicionSlide() {
    const form = document.getElementById('form-admin-slider');
    if (form) form.reset();
    document.getElementById('edit-slide-index').value = '';
    const prev = document.getElementById('slide-preview');
    if (prev) prev.style.display = 'none';
    document.getElementById('form-titulo-slide').textContent = '🖼️ Gestionar Carrusel de Imágenes (Página de Inicio)';
    document.getElementById('btn-guardar-slide').textContent = '+ Agregar Diapositiva al Carrusel';
    document.getElementById('btn-cancelar-slide').style.display = 'none';
}

function eliminarSlideAdmin(index) {
    let slides = obtenerSlider();
    if (slides.length <= 1) { alert('Debe existir al menos una diapositiva.'); return; }
    if (confirm('¿Eliminar esta diapositiva?')) {
        slides.splice(index, 1);
        guardarSlider(slides);
        renderizarAdminSlider();
        mostrarToast('Diapositiva eliminada.');
    }
}

function cargarFormulariosNosotrosYContacto() {
    const nos = obtenerNosotros();
    if (document.getElementById('nos-titulo')) {
        document.getElementById('nos-titulo').value = nos.titulo || '';
        document.getElementById('nos-intro').value = nos.intro || '';
        document.getElementById('nos-mision').value = nos.mision || '';
        document.getElementById('nos-vision').value = nos.vision || '';
        document.getElementById('nos-sedes').value = nos.sedes || '';
    }
    const c = obtenerContacto();
    if (document.getElementById('conf-tel-chorrera')) {
        document.getElementById('conf-tel-chorrera').value = c.telChorrera || '';
        document.getElementById('conf-tel-panama').value = c.telPanama || '';
        document.getElementById('conf-email').value = c.email || '';
        document.getElementById('conf-whatsapp').value = c.whatsapp || '';
        document.getElementById('conf-dir-chorrera').value = c.dirChorrera || '';
        document.getElementById('conf-dir-panama').value = c.dirPanama || '';
    }
}

function renderizarAdminFaqs() {
    const ul = document.getElementById('admin-lista-faq');
    if (!ul) return;
    const faqs = obtenerFaqs();
    ul.innerHTML = '';
    faqs.forEach((f, idx) => {
        const li = document.createElement('li');
        li.innerHTML = `<div style="padding-right:10px;"><strong>${f.pregunta}</strong><br><small style="color:#64748b;">${f.respuesta}</small></div><button type="button" onclick="eliminarFaqAdmin(${idx})" class="btn-admin-danger" style="padding:4px 8px; font-size:0.8rem;">Eliminar</button>`;
        ul.appendChild(li);
    });
}

function eliminarFaqAdmin(idx) {
    const faqs = obtenerFaqs();
    faqs.splice(idx, 1);
    guardarFaqs(faqs);
    renderizarAdminFaqs();
    mostrarToast('Pregunta eliminada.');
}

function renderizarPaginasInformativas() {
    const nos = obtenerNosotros();
    if (document.getElementById('nosotros-titulo-display')) {
        document.getElementById('nosotros-titulo-display').textContent = nos.titulo;
        document.getElementById('nosotros-intro-display').textContent = nos.intro;
        document.getElementById('nosotros-mision-display').textContent = nos.mision;
        document.getElementById('nosotros-vision-display').textContent = nos.vision;
        document.getElementById('nosotros-sedes-display').textContent = nos.sedes;
    }

    const faqCont = document.getElementById('faq-contenedor-dinamico');
    if (faqCont) {
        const faqs = obtenerFaqs();
        faqCont.innerHTML = '';
        faqs.forEach((f, i) => {
            const det = document.createElement('details');
            det.className = 'faq-item';
            if (i === 0) det.open = true;
            det.innerHTML = `<summary>${f.pregunta}</summary><p>${f.respuesta}</p>`;
            faqCont.appendChild(det);
        });
    }
}

// --- RESPALDO Y RESTAURACIÓN JSON ---
function respaldarDatosJSON() {
    const backup = {
        productos: obtenerProductos(),
        categorias: obtenerCategorias(),
        cupones: obtenerCupones(),
        nosotros: obtenerNosotros(),
        faqs: obtenerFaqs(),
        contacto: obtenerContacto(),
        slider: obtenerSlider(),
        fondo: localStorage.getItem('polar_fondo'),
        logo: localStorage.getItem('polar_logo')
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backup, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `respaldo_polar_infoplaza_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    mostrarToast("¡Respaldo descargado con éxito!");
}

function restaurarDatosJSON(input) {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            if (data.productos) localStorage.setItem('polar_productos', JSON.stringify(data.productos));
            if (data.categorias) localStorage.setItem('polar_categorias', JSON.stringify(data.categorias));
            if (data.cupones) localStorage.setItem('polar_cupones', JSON.stringify(data.cupones));
            if (data.nosotros) localStorage.setItem('polar_nosotros', JSON.stringify(data.nosotros));
            if (data.faqs) localStorage.setItem('polar_faqs', JSON.stringify(data.faqs));
            if (data.contacto) localStorage.setItem('polar_contacto', JSON.stringify(data.contacto));
            if (data.slider) localStorage.setItem('polar_slider', JSON.stringify(data.slider));
            if (data.fondo) localStorage.setItem('polar_fondo', data.fondo);
            if (data.logo) localStorage.setItem('polar_logo', data.logo);
            alert("¡Datos restaurados correctamente!");
            location.reload();
        } catch (err) {
            alert("Archivo de respaldo inválido.");
        }
    };
    reader.readAsText(file);
}

// --- FONDO Y LOGOTIPO ---
function aplicarFondoPersonalizado() {
    const bgUrl = localStorage.getItem('polar_fondo');
    document.body.style.backgroundImage = bgUrl ? `url('${bgUrl}')` : 'none';
}

function guardarFondoAdmin() {
    const fileInput = document.getElementById('admin-bg-file');
    const urlInput = document.getElementById('admin-bg-url').value.trim();
    if (fileInput.files && fileInput.files[0]) {
        comprimirImagenYConvertir(fileInput, (base64) => {
            if (base64) { localStorage.setItem('polar_fondo', base64); aplicarFondoPersonalizado(); mostrarToast('¡Fondo actualizado!'); }
        });
    } else if (urlInput) {
        localStorage.setItem('polar_fondo', urlInput); aplicarFondoPersonalizado(); mostrarToast('¡Fondo actualizado!');
    }
}

function eliminarFondoAdmin() {
    localStorage.removeItem('polar_fondo');
    aplicarFondoPersonalizado();
    mostrarToast('Fondo eliminado.');
}

function aplicarLogoPersonalizado() {
    const logoUrl = localStorage.getItem('polar_logo');
    const brandHtml = `<div class="logo-text">Polar <span>Infoplaza</span></div>`;
    document.querySelectorAll('#header-logo-container, .logo-container').forEach(c => {
        c.innerHTML = logoUrl
            ? `<img src="${logoUrl}" alt="Logo" class="custom-site-logo" onerror="this.style.display='none';">${brandHtml}`
            : brandHtml;
    });
}

function guardarLogoAdmin() {
    const fileInput = document.getElementById('admin-logo-file');
    const urlInput = document.getElementById('admin-logo-url').value.trim();
    if (fileInput.files && fileInput.files[0]) {
        comprimirImagenYConvertir(fileInput, (base64) => {
            if (base64) { localStorage.setItem('polar_logo', base64); aplicarLogoPersonalizado(); mostrarToast('¡Logo actualizado!'); }
        });
    } else if (urlInput) {
        localStorage.setItem('polar_logo', urlInput); aplicarLogoPersonalizado(); mostrarToast('¡Logo actualizado!');
    }
}

function eliminarLogoAdmin() {
    localStorage.removeItem('polar_logo');
    aplicarLogoPersonalizado();
    mostrarToast('Logo restaurado.');
}

// --- CARRITO Y CUPONES ---
function obtenerCarrito() { return JSON.parse(localStorage.getItem('carrito')) || []; }
function guardarCarrito(c) { localStorage.setItem('carrito', JSON.stringify(c)); actualizarContadorCarrito(); }
function actualizarContadorCarrito() {
    const total = obtenerCarrito().reduce((s, i) => s + i.cantidad, 0);
    const badge = document.getElementById('contador-carrito');
    if (badge) badge.textContent = total;
}

function agregarAlCarrito(id, cantidadExtra = 1) {
    let productos = obtenerProductos();
    let carrito = obtenerCarrito();
    let prod = productos.find(p => p.id === id);
    if (!prod) return;

    if (prod.stock <= 0) {
        alert("Lo sentimos, este producto está agotado.");
        return;
    }

    let idx = carrito.findIndex(i => i.id === id);
    const cantActual = idx > -1 ? carrito[idx].cantidad : 0;
    if (cantActual + cantidadExtra > prod.stock) {
        alert("No hay suficiente stock disponible para esa cantidad.");
        return;
    }

    if (idx > -1) {
        carrito[idx].cantidad += cantidadExtra;
    } else {
        carrito.push({ ...prod, cantidad: cantidadExtra });
    }
    guardarCarrito(carrito);
    mostrarToast(`¡"${prod.nombre}" (x${cantidadExtra}) agregado al carrito!`);
}

// --- BÚSQUEDA Y NAVEGACIÓN ---
function irACategoria(categoria) {
    if (categoria) {
        window.location.href = `productos.html?categoria=${encodeURIComponent(categoria)}`;
    } else {
        window.location.href = 'productos.html';
    }
}

function buscarDesdeInicio() {
    const input = document.getElementById('input-buscar-inicio');
    const selectCat = document.getElementById('select-cat-header');
    const texto = input ? input.value.trim() : "";
    const cat = selectCat ? selectCat.value : "";

    let url = 'productos.html?';
    let params = [];
    if (texto) params.push(`buscar=${encodeURIComponent(texto)}`);
    if (cat) params.push(`categoria=${encodeURIComponent(cat)}`);

    window.location.href = params.length > 0 ? url + params.join('&') : 'productos.html';
}

// --- INICIALIZACIÓN GENERAL ---
document.addEventListener('DOMContentLoaded', () => {
    aplicarLogoPersonalizado();
    aplicarFondoPersonalizado();
    aplicarDatosContactoGlobales();
    cargarSelectoresCategorias();
    actualizarContadorCarrito();
    renderizarPaginasInformativas();

    iniciarCarruselInicio();
    cargarProductosDestacadosInicio();

    const inputBuscarInicio = document.getElementById('input-buscar-inicio');
    if (inputBuscarInicio) {
        inputBuscarInicio.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') buscarDesdeInicio();
        });
    }

    const formLogin = document.getElementById('form-admin-login');
    if (formLogin) {
        verificarSesionAdmin();
        formLogin.addEventListener('submit', (e) => {
            e.preventDefault();
            if (document.getElementById('login-usuario').value === "Admin" && document.getElementById('login-password').value === "Admin") {
                sessionStorage.setItem('polar_admin_auth', 'true');
                verificarSesionAdmin();
            } else {
                document.getElementById('login-error-msg').style.display = 'block';
            }
        });
    }

    const gridProductos = document.getElementById('grid-productos');
    if (gridProductos) {
        const inputBuscar = document.getElementById('input-buscar');
        const selectCat = document.getElementById('select-cat-header');
        const sortSelect = document.querySelector('.sort-select');
        const soloOfertasCheck = document.getElementById('filtro-solo-ofertas');
        const btnLimpiar = document.getElementById('btn-limpiar-filtros');
        const btnGrid = document.getElementById('btn-vista-grid');
        const btnLista = document.getElementById('btn-vista-lista');

        const params = new URLSearchParams(window.location.search);
        if (params.get('categoria') && selectCat) selectCat.value = params.get('categoria');
        if (params.get('buscar') && inputBuscar) inputBuscar.value = params.get('buscar');

        function filtrar() {
            let lista = obtenerProductos();
            let texto = inputBuscar ? inputBuscar.value.toLowerCase() : "";
            let cat = selectCat ? selectCat.value : "";
            let soloOfertas = soloOfertasCheck ? soloOfertasCheck.checked : false;

            let filtrados = lista.filter(p =>
                (p.nombre.toLowerCase().includes(texto) || (p.descripcion && p.descripcion.toLowerCase().includes(texto))) &&
                (cat === "" || p.categoria === cat) &&
                (!soloOfertas || p.oferta === 'si')
            );
            if (sortSelect) {
                if (sortSelect.value === "Precio: menor a mayor") filtrados.sort((a,b) => a.precio - b.precio);
                if (sortSelect.value === "Precio: mayor a menor") filtrados.sort((a,b) => b.precio - a.precio);
            }
            mostrarProductosCatalogo(filtrados, true);
        }
        filtrar();
        if (inputBuscar) inputBuscar.addEventListener('input', filtrar);
        if (selectCat) selectCat.addEventListener('change', filtrar);
        if (sortSelect) sortSelect.addEventListener('change', filtrar);
        if (soloOfertasCheck) soloOfertasCheck.addEventListener('change', filtrar);

        if (btnLimpiar) {
            btnLimpiar.addEventListener('click', () => {
                if (inputBuscar) inputBuscar.value = '';
                if (selectCat) selectCat.value = '';
                if (soloOfertasCheck) soloOfertasCheck.checked = false;
                if (sortSelect) sortSelect.value = 'Ordenar por defecto';
                filtrar();
                mostrarToast('Filtros limpiados.');
            });
        }

        if (btnGrid && btnLista) {
            btnGrid.addEventListener('click', () => {
                gridProductos.classList.remove('list-view');
                btnGrid.classList.add('active');
                btnLista.classList.remove('active');
            });
            btnLista.addEventListener('click', () => {
                gridProductos.classList.add('list-view');
                btnLista.classList.add('active');
                btnGrid.classList.remove('active');
            });
        }
    }

    renderizarAdminSlider();
    renderizarAdminCategorias();
    renderizarAdminProductos();
    renderizarAdminCupones();
    renderizarAdminPedidos();
    renderizarAdminFaqs();
    cargarFormulariosNosotrosYContacto();
    actualizarEstadisticasAdmin();

    const adminBuscarProd = document.getElementById('admin-buscar-prod');
    if (adminBuscarProd) {
        adminBuscarProd.addEventListener('input', () => renderizarAdminProductos(adminBuscarProd.value));
    }

    const formContacto = document.getElementById('form-admin-contacto');
    if (formContacto) {
        formContacto.addEventListener('submit', (e) => {
            e.preventDefault();
            guardarContacto({
                telChorrera: document.getElementById('conf-tel-chorrera').value.trim(),
                telPanama: document.getElementById('conf-tel-panama').value.trim(),
                email: document.getElementById('conf-email').value.trim(),
                whatsapp: document.getElementById('conf-whatsapp').value.trim(),
                dirChorrera: document.getElementById('conf-dir-chorrera').value.trim(),
                dirPanama: document.getElementById('conf-dir-panama').value.trim()
            });
            aplicarDatosContactoGlobales();
            mostrarToast('¡Datos de contacto guardados!');
        });
    }

    const formNosotros = document.getElementById('form-admin-nosotros');
    if (formNosotros) {
        formNosotros.addEventListener('submit', (e) => {
            e.preventDefault();
            guardarNosotros({
                titulo: document.getElementById('nos-titulo').value.trim(),
                intro: document.getElementById('nos-intro').value.trim(),
                mision: document.getElementById('nos-mision').value.trim(),
                vision: document.getElementById('nos-vision').value.trim(),
                sedes: document.getElementById('nos-sedes').value.trim()
            });
            mostrarToast('¡Sección Nosotros actualizada!');
        });
    }

    const formFaq = document.getElementById('form-admin-faq');
    if (formFaq) {
        formFaq.addEventListener('submit', (e) => {
            e.preventDefault();
            const pregunta = document.getElementById('faq-pregunta').value.trim();
            const respuesta = document.getElementById('faq-respuesta').value.trim();
            const faqs = obtenerFaqs();
            faqs.push({ pregunta, respuesta });
            guardarFaqs(faqs);
            renderizarAdminFaqs();
            formFaq.reset();
            mostrarToast('¡Pregunta agregada a FAQ!');
        });
    }

    const formSlider = document.getElementById('form-admin-slider');
    if (formSlider) {
        formSlider.addEventListener('submit', (e) => {
            e.preventDefault();
            const editIdx = document.getElementById('edit-slide-index').value;
            const titulo = document.getElementById('slide-titulo').value.trim();
            const texto = document.getElementById('slide-texto').value.trim();
            const btnText = document.getElementById('slide-btn-text').value.trim();
            const btnLink = document.getElementById('slide-btn-link').value;
            const fileInput = document.getElementById('slide-imagen-file');
            const urlInput = document.getElementById('slide-imagen-url').value.trim();

            let slides = obtenerSlider();
            const guardarSlideFinal = (imgFinal) => {
                if (editIdx !== '') {
                    const idx = parseInt(editIdx);
                    slides[idx] = { titulo, texto, btnText, btnLink, imagen: imgFinal || slides[idx].imagen };
                    mostrarToast("¡Diapositiva actualizada!");
                } else {
                    slides.push({ titulo, texto, btnText, btnLink, imagen: imgFinal || 'imagen/prod-32.jpg' });
                    mostrarToast("¡Diapositiva agregada!");
                }
                guardarSlider(slides);
                renderizarAdminSlider();
                cancelarEdicionSlide();
            };

            if (fileInput.files && fileInput.files[0]) {
                comprimirImagenYConvertir(fileInput, (base64) => guardarSlideFinal(base64));
            } else {
                const imgAnt = editIdx !== '' ? (slides[parseInt(editIdx)]?.imagen || '') : '';
                guardarSlideFinal(urlInput || imgAnt);
            }
        });
    }

    const formCat = document.getElementById('form-admin-categoria');
    if (formCat) {
        formCat.addEventListener('submit', (e) => {
            e.preventDefault();
            const nueva = document.getElementById('nueva-categoria-nombre').value.trim();
            if (!nueva) return;
            const cats = obtenerCategorias();
            if (!cats.includes(nueva)) {
                cats.push(nueva);
                guardarCategorias(cats);
                renderizarAdminCategorias();
                mostrarToast("¡Categoría agregada!");
            }
            formCat.reset();
        });
    }

    const formProd = document.getElementById('form-admin-producto');
    if (formProd) {
        formProd.addEventListener('submit', (e) => {
            e.preventDefault();
            const editId = document.getElementById('edit-prod-id').value;
            const nombre = document.getElementById('prod-nombre').value.trim();
            const descInput = document.getElementById('prod-descripcion');
            const categoria = document.getElementById('prod-categoria').value;
            const precio = parseFloat(document.getElementById('prod-precio').value);
            const stock = parseInt(document.getElementById('prod-stock').value);
            const oferta = document.getElementById('prod-oferta').value;
            const fileInput = document.getElementById('prod-imagen-file');
            const urlInput = document.getElementById('prod-imagen-url').value.trim();

            let lista = obtenerProductos();
            const prodAnterior = editId ? lista.find(p => p.id == editId) : null;
            const descripcion = descInput ? descInput.value.trim() : (prodAnterior?.descripcion || '');

            const guardar = (imgFinal) => {
                if (editId) {
                    let idx = lista.findIndex(p => p.id == editId);
                    if (idx > -1) {
                        lista[idx] = { ...lista[idx], nombre, descripcion, categoria, precio, stock, oferta, imagen: imgFinal || lista[idx].imagen };
                    }
                    mostrarToast("¡Producto actualizado!");
                } else {
                    let nuevoId = lista.length > 0 ? Math.max(...lista.map(p => p.id)) + 1 : 1;
                    lista.unshift({ id: nuevoId, nombre, descripcion, categoria, precio, stock, oferta, imagen: imgFinal || 'imagen/prod-1.jpg' });
                    mostrarToast("¡Producto creado!");
                }
                guardarProductos(lista);
                renderizarAdminProductos();
                actualizarEstadisticasAdmin();
                cancelarEdicionProducto();
            };

            if (fileInput.files && fileInput.files[0]) {
                comprimirImagenYConvertir(fileInput, (base64) => guardar(base64));
            } else {
                let imgAnt = prodAnterior ? (prodAnterior.imagen || '') : '';
                guardar(urlInput || imgAnt);
            }
        });
    }

    const formCupon = document.getElementById('form-admin-cupon');
    if (formCupon) {
        formCupon.addEventListener('submit', (e) => {
            e.preventDefault();
            let codigo = document.getElementById('cupon-codigo').value.trim().toUpperCase();
            let descuento = parseInt(document.getElementById('cupon-descuento').value);
            let cupones = obtenerCupones();
            cupones.push({ codigo, descuento });
            guardarCupones(cupones);
            renderizarAdminCupones();
            formCupon.reset();
            mostrarToast("¡Cupón agregado!");
        });
    }

    renderizarCarritoPagina();
    actualizarCheckoutResumen();

    const formCompra = document.getElementById('form-compra');
    if (formCompra) {
        formCompra.addEventListener('submit', (e) => {
            e.preventDefault();
            let carrito = obtenerCarrito();
            if (carrito.length === 0) { alert("Tu carrito está vacío."); return; }

            let nombre = document.getElementById('nombre').value;
            let telefono = document.getElementById('telefono').value;
            let direccion = document.getElementById('direccion').value;
            let tipoEntregaEl = document.getElementById('tipo-entrega');
            let tipoEntrega = tipoEntregaEl ? tipoEntregaEl.value : 'delivery';

            let subtotal = carrito.reduce((s, i) => s + (i.precio * i.cantidad), 0);
            let descuentoAplicado = parseFloat(localStorage.getItem('polar_descuento_monto') || 0);
            let subtotalConDesc = Math.max(0, subtotal - descuentoAplicado);
            let envio = tipoEntrega === 'delivery' ? 3.50 : 0.00;
            let itbms = subtotalConDesc * 0.07;
            let total = subtotalConDesc + envio + itbms;

            let productos = obtenerProductos();
            carrito.forEach(item => {
                let p = productos.find(x => x.id === item.id);
                if (p) p.stock = Math.max(0, p.stock - item.cantidad);
            });
            guardarProductos(productos);

            let pedidos = obtenerPedidos();
            let nuevaOrden = {
                id: "ORD-" + Math.floor(100000 + Math.random() * 900000),
                cliente: nombre,
                telefono: telefono,
                direccion: `${direccion} (${tipoEntrega})`,
                items: carrito,
                total: total.toFixed(2),
                estado: "Pendiente"
            };
            pedidos.unshift(nuevaOrden);
            guardarPedidos(pedidos);

            const comp = document.getElementById('comprobante-orden');
            if (comp) {
                comp.style.display = 'block';
                comp.innerHTML = `
                    <h3 style="color:#0b3c32; margin-bottom:8px;">✅ Comprobante de Orden ${nuevaOrden.id}</h3>
                    <p><strong>Cliente:</strong> ${nombre} | <strong>Tel:</strong> ${telefono}</p>
                    <p><strong>Entrega:</strong> ${tipoEntrega} — ${direccion}</p>
                    <p><strong>Total:</strong> B/. ${total.toFixed(2)}</p>
                    <button type="button" onclick="window.print()" class="btn-admin-primary" style="margin-top:10px;">🖨️ Imprimir Comprobante</button>
                `;
            }

            let detalleItems = carrito.map(i => `• ${i.nombre} (x${i.cantidad}) - B/. ${(i.precio*i.cantidad).toFixed(2)}`).join("%0A");
            let mensajeWp = `¡Hola! He realizado el pedido *${nuevaOrden.id}*:%0A%0A${detalleItems}%0A%0A*Subtotal:* B/. ${subtotal.toFixed(2)}%0A*Descuento:* -B/. ${descuentoAplicado.toFixed(2)}%0A*Envío:* B/. ${envio.toFixed(2)}%0A*ITBMS:* B/. ${itbms.toFixed(2)}%0A*Total a Pagar:* B/. ${total.toFixed(2)}%0A%0A*Entrega:* ${tipoEntrega}%0ANombre: ${nombre}%0ATeléfono: ${telefono}%0ADirección: ${direccion}`;

            let contacto = obtenerContacto();
            localStorage.removeItem('carrito');
            localStorage.removeItem('polar_descuento_monto');
            localStorage.removeItem('polar_cupon_activo');
            actualizarContadorCarrito();

            alert(`¡Pedido ${nuevaOrden.id} guardado! Se abrirá WhatsApp para enviarlo.`);
            window.open(`https://wa.me/${contacto.whatsapp}?text=${mensajeWp}`, '_blank');
        });
    }

    const formCredito = document.getElementById('form-credito');
    if (formCredito) {
        formCredito.addEventListener('submit', (e) => {
            e.preventDefault();
            const nom = document.getElementById('cred-nombre').value;
            const ced = document.getElementById('cred-cedula').value;
            const mon = document.getElementById('cred-monto').value;
            const tip = document.getElementById('cred-tipo').value;
            const box = document.getElementById('respuesta-credito');
            if (box) {
                box.style.display = 'block';
                box.innerHTML = `<strong>¡Solicitud recibida, ${nom}!</strong><br>Evaluación <strong>${tip}</strong> por <strong>B/. ${parseFloat(mon).toFixed(2)}</strong> (Cédula: ${ced}) registrada.`;
            }
            formCredito.reset();
        });
    }
});

// --- CATÁLOGO COMPLETO (75 PRODUCTOS / 15 POR CATEGORÍA) ---
let paginaActualCatalogo = 1;
const PRODUCTOS_POR_PAGINA = 100;

function mostrarProductosCatalogo(lista, resetPagina = true) {
    const cont = document.getElementById('grid-productos');
    if (!cont) return;
    if (resetPagina) paginaActualCatalogo = 1;

    const totalProductos = lista.length;
    const totalPaginas = Math.ceil(totalProductos / PRODUCTOS_POR_PAGINA);
    const inicio = (paginaActualCatalogo - 1) * PRODUCTOS_POR_PAGINA;
    const fin = inicio + PRODUCTOS_POR_PAGINA;
    const productosPagina = lista.slice(inicio, fin);

    const counter = document.getElementById('resultado-counter');
    if (counter) {
        counter.textContent = totalProductos > 0
            ? `Mostrando ${inicio + 1}–${Math.min(fin, totalProductos)} de ${totalProductos} resultados`
            : `Mostrando 0 resultados`;
    }

    cont.innerHTML = "";
    if (productosPagina.length === 0) {
        cont.innerHTML = "<p style='grid-column: 1/-1;'>No hay productos disponibles con esos filtros.</p>";
        renderizarPaginador(0, lista);
        return;
    }

    productosPagina.forEach(p => {
        let card = document.createElement('div');
        card.className = "product-card";
        let agotado = p.stock <= 0;
        const fallbackImg = `https://placehold.co/300x300/f1f5f9/0b3c32?text=${encodeURIComponent(p.nombre.substring(0, 18))}`;

        card.innerHTML = `
            ${p.oferta === 'si' ? '<span class="badge-oferta">¡OFERTA!</span>' : ''}
            <div class="product-img-wrapper" style="margin-bottom:0; border-radius:6px 6px 0 0;" onclick="abrirModalProducto(${p.id})">
                <img src="${p.imagen}" alt="${p.nombre}" onerror="this.onerror=null; this.src='${fallbackImg}';">
            </div>
            <p class="product-desc-attached" style="margin:0; padding:6px 8px; background:#f8fafc; border-top:1px solid #e2e8f0; border-radius:0 0 6px 6px; font-size:0.78rem; color:#475569; line-height:1.3;" onclick="abrirModalProducto(${p.id})">
                ${p.descripcion || ''}
            </p>
            <div style="margin-top:8px;">
                <span style="font-size:0.75rem; color:#0088a9; font-weight:bold;">${p.categoria}</span>
                <h4 onclick="abrirModalProducto(${p.id})">${p.nombre}</h4>
                <div class="price">B/. ${parseFloat(p.precio).toFixed(2)}</div>
                <p style="font-size:0.8rem; color:${agotado ? '#ef4444' : '#64748b'}; margin-bottom:8px;">
                    Stock: ${agotado ? 'Agotado' : p.stock + ' disponibles'}
                </p>
            </div>
            <button class="add-btn" ${agotado ? 'disabled' : ''} onclick="agregarAlCarrito(${p.id})">
                ${agotado ? 'Agotado' : 'Agregar al carrito'}
            </button>
        `;
        cont.appendChild(card);
    });

    renderizarPaginador(totalPaginas, lista);
}

function renderizarPaginador(totalPaginas, listaCompleta) {
    let pagContainer = document.getElementById('paginador-productos');
    if (!pagContainer) {
        const grid = document.getElementById('grid-productos');
        if (!grid) return;
        pagContainer = document.createElement('div');
        pagContainer.id = 'paginador-productos';
        pagContainer.style.cssText = 'display:flex; justify-content:center; gap:8px; margin-top:25px; flex-wrap:wrap;';
        grid.parentNode.appendChild(pagContainer);
    }

    pagContainer.innerHTML = '';
    if (totalPaginas <= 1) return;

    for (let i = 1; i <= totalPaginas; i++) {
        const btn = document.createElement('button');
        btn.textContent = i;
        btn.className = 'view-btn' + (i === paginaActualCatalogo ? ' active' : '');
        btn.style.fontWeight = 'bold';
        btn.onclick = () => {
            paginaActualCatalogo = i;
            mostrarProductosCatalogo(listaCompleta, false);
            window.scrollTo({ top: 180, behavior: 'smooth' });
        };
        pagContainer.appendChild(btn);
    }
}

// --- AUXILIARES DE ADMIN, CARRITO Y CHECKOUT ---
function renderizarAdminProductos(filtroTexto = "") {
    const tbody = document.getElementById('admin-tabla-productos');
    if (!tbody) return;
    const todos = obtenerProductos();
    document.getElementById('admin-total-prods').textContent = todos.length;
    const productos = filtroTexto
        ? todos.filter(p => p.nombre.toLowerCase().includes(filtroTexto.toLowerCase()) || p.categoria.toLowerCase().includes(filtroTexto.toLowerCase()) || (p.descripcion && p.descripcion.toLowerCase().includes(filtroTexto.toLowerCase())))
        : todos;

    tbody.innerHTML = '';
    productos.forEach(p => {
        const fallbackImg = `https://placehold.co/50x50/f1f5f9/0b3c32?text=IMG`;
        const bajoStock = p.stock < 5;
        let tr = document.createElement('tr');
        if (bajoStock) tr.className = 'stock-bajo';
        tr.innerHTML = `
            <td><img src="${p.imagen}" class="admin-thumb" onerror="this.onerror=null; this.src='${fallbackImg}';"></td>
            <td><strong>${p.nombre}</strong><br><small style="color:#64748b;">${p.descripcion || ''}</small></td>
            <td>${p.categoria}</td>
            <td>B/. ${parseFloat(p.precio).toFixed(2)}</td>
            <td>${p.stock} ${bajoStock ? '<span style="color:#ef4444; font-size:0.75rem; font-weight:bold;">(Bajo)</span>' : ''}</td>
            <td>${p.oferta === 'si' ? 'Sí' : 'No'}</td>
            <td style="display:flex; gap:5px; flex-wrap:wrap;">
                <button type="button" onclick="cargarProductoParaEditar(${p.id})" class="btn-admin-primary" style="padding:4px 8px; font-size:0.8rem;">Editar</button>
                <button type="button" onclick="duplicarProductoAdmin(${p.id})" class="btn-admin-secondary" style="padding:4px 8px; font-size:0.8rem;">Duplicar</button>
                <button type="button" onclick="eliminarProductoAdmin(${p.id})" class="btn-admin-danger" style="padding:4px 8px; font-size:0.8rem;">Eliminar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function duplicarProductoAdmin(id) {
    const lista = obtenerProductos();
    const original = lista.find(p => p.id === id);
    if (!original) return;
    const nuevoId = lista.length > 0 ? Math.max(...lista.map(p => p.id)) + 1 : 1;
    const copia = {
        ...original,
        id: nuevoId,
        nombre: `${original.nombre} (Copia)`
    };
    lista.unshift(copia);
    guardarProductos(lista);
    renderizarAdminProductos(document.getElementById('admin-buscar-prod')?.value || '');
    actualizarEstadisticasAdmin();
    mostrarToast(`¡Producto duplicado: "${copia.nombre}"!`);
}

function renderizarAdminCategorias() {
    const listaUl = document.getElementById('admin-lista-categorias');
    if (!listaUl) return;
    const categorias = obtenerCategorias();
    listaUl.innerHTML = '';
    categorias.forEach((cat, index) => {
        const li = document.createElement('li');
        li.innerHTML = `<span>${cat}</span><button type="button" onclick="eliminarCategoriaAdmin(${index})" class="btn-admin-danger" style="padding: 4px 10px; font-size: 0.8rem;">Eliminar</button>`;
        listaUl.appendChild(li);
    });
    cargarSelectoresCategorias();
}

function eliminarCategoriaAdmin(index) {
    let categorias = obtenerCategorias();
    if (categorias.length <= 1) { alert('Debe existir al menos una categoría.'); return; }
    if (confirm(`¿Seguro que deseas eliminar la categoría "${categorias[index]}"?`)) {
        categorias.splice(index, 1);
        guardarCategorias(categorias);
        renderizarAdminCategorias();
    }
}

function cargarProductoParaEditar(id) {
    const prod = obtenerProductos().find(p => p.id === id);
    if (!prod) return;
    document.getElementById('edit-prod-id').value = prod.id;
    document.getElementById('prod-nombre').value = prod.nombre;
    const descEl = document.getElementById('prod-descripcion');
    if (descEl) descEl.value = prod.descripcion || '';
    document.getElementById('prod-categoria').value = prod.categoria;
    document.getElementById('prod-precio').value = prod.precio;
    document.getElementById('prod-stock').value = prod.stock;
    document.getElementById('prod-oferta').value = prod.oferta;
    document.getElementById('prod-imagen-url').value = prod.imagen.startsWith('data:') ? '' : prod.imagen;
    document.getElementById('form-titulo-producto').textContent = `5. Editando Producto: "${prod.nombre}"`;
    document.getElementById('btn-guardar-prod').textContent = '💾 Actualizar Producto';
    document.getElementById('btn-cancelar-edicion').style.display = 'inline-block';
}

function cancelarEdicionProducto() {
    const form = document.getElementById('form-admin-producto');
    if (form) form.reset();
    document.getElementById('edit-prod-id').value = '';
    const prev = document.getElementById('prod-preview');
    if (prev) prev.style.display = 'none';
    document.getElementById('form-titulo-producto').textContent = '5. Agregar Nuevo Producto al Catálogo';
    document.getElementById('btn-guardar-prod').textContent = '+ Guardar Producto en la Tienda';
    document.getElementById('btn-cancelar-edicion').style.display = 'none';
}

function eliminarProductoAdmin(id) {
    if (confirm('¿Deseas eliminar este producto del catálogo?')) {
        guardarProductos(obtenerProductos().filter(p => p.id !== id));
        renderizarAdminProductos(document.getElementById('admin-buscar-prod')?.value || '');
        actualizarEstadisticasAdmin();
    }
}

function renderizarAdminCupones() {
    const tbody = document.getElementById('admin-tabla-cupones');
    if (!tbody) return;
    const cupones = obtenerCupones();
    tbody.innerHTML = '';
    cupones.forEach((c, i) => {
        let tr = document.createElement('tr');
        tr.innerHTML = `<td><strong>${c.codigo}</strong></td><td>${c.descuento}%</td><td><button onclick="eliminarCupon(${i})" class="btn-admin-danger" style="padding:3px 8px; font-size:0.8rem;">Eliminar</button></td>`;
        tbody.appendChild(tr);
    });
}

function eliminarCupon(i) {
    let cupones = obtenerCupones();
    cupones.splice(i, 1);
    guardarCupones(cupones);
    renderizarAdminCupones();
}

function renderizarAdminPedidos() {
    const tbody = document.getElementById('admin-tabla-pedidos');
    if (!tbody) return;
    const pedidos = obtenerPedidos();
    tbody.innerHTML = '';
    if (pedidos.length === 0) { tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;">No hay pedidos registrados aún.</td></tr>`; return; }
    pedidos.forEach((ord, index) => {
        let itemsStr = ord.items.map(i => `${i.nombre} (x${i.cantidad})`).join(", ");
        let tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${ord.id}</strong></td>
            <td>${ord.cliente}<br><small>${ord.telefono}</small></td>
            <td style="font-size:0.85rem;">${itemsStr}</td>
            <td>B/. ${ord.total}</td>
            <td>
                <select onchange="cambiarEstadoPedido(${index}, this.value)" style="padding:4px; font-size:0.85rem;">
                    <option value="Pendiente" ${ord.estado === 'Pendiente' ? 'selected' : ''}>Pendiente</option>
                    <option value="Pagado" ${ord.estado === 'Pagado' ? 'selected' : ''}>Pagado</option>
                    <option value="Entregado" ${ord.estado === 'Entregado' ? 'selected' : ''}>Entregado</option>
                </select>
            </td>
            <td><button onclick="eliminarPedido(${index})" class="btn-admin-danger" style="padding:4px 8px; font-size:0.8rem;">Eliminar</button></td>
        `;
        tbody.appendChild(tr);
    });
}

function cambiarEstadoPedido(index, nuevoEstado) {
    let pedidos = obtenerPedidos();
    pedidos[index].estado = nuevoEstado;
    guardarPedidos(pedidos);
    actualizarEstadisticasAdmin();
    mostrarToast("Estado de orden actualizado.");
}

function eliminarPedido(index) {
    if (confirm("¿Deseas eliminar este registro de pedido?")) {
        let pedidos = obtenerPedidos();
        pedidos.splice(index, 1);
        guardarPedidos(pedidos);
        renderizarAdminPedidos();
        actualizarEstadisticasAdmin();
    }
}

function aplicarCuponeCheckout() {
    let input = document.getElementById('input-codigo-cupon');
    if (!input) return;
    let codigo = input.value.trim().toUpperCase();
    let cupon = obtenerCupones().find(c => c.codigo === codigo);
    if (!cupon) { alert("Cupón inválido o expirado."); return; }
    let subtotal = obtenerCarrito().reduce((s, i) => s + (i.precio * i.cantidad), 0);
    let montoDesc = (subtotal * cupon.descuento) / 100;
    localStorage.setItem('polar_cupon_activo', cupon.codigo);
    localStorage.setItem('polar_descuento_monto', montoDesc);
    actualizarCheckoutResumen();
    mostrarToast(`¡Cupón aplicado! ${cupon.descuento}% de descuento.`);
}

function renderizarCarritoPagina() {
    const tbody = document.getElementById('carrito-tbody');
    if (!tbody) return;
    let carrito = obtenerCarrito();
    tbody.innerHTML = "";
    if (carrito.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 20px;">Tu carrito está vacío.</td></tr>`;
        if (document.getElementById('subtotal')) document.getElementById('subtotal').textContent = "B/. 0.00";
        return;
    }
    let subtotalGeneral = 0;
    carrito.forEach(item => {
        let totalItem = item.precio * item.cantidad;
        subtotalGeneral += totalItem;
        tbody.innerHTML += `
            <tr>
                <td style="padding: 12px;">${item.nombre}</td>
                <td style="padding: 12px;">B/. ${parseFloat(item.precio).toFixed(2)}</td>
                <td style="padding: 12px;"><input type="number" style="width:65px; padding:5px;" value="${item.cantidad}" min="1" max="${item.stock}" onchange="cambiarCantidad(${item.id}, this.value)"></td>
                <td style="padding: 12px;">B/. ${totalItem.toFixed(2)}</td>
                <td style="padding: 12px;"><button style="background:#e74c3c; color:white; border:none; padding:5px 10px; border-radius:3px; cursor:pointer;" onclick="eliminarProducto(${item.id})">X</button></td>
            </tr>
        `;
    });
    if (document.getElementById('subtotal')) document.getElementById('subtotal').textContent = `B/. ${subtotalGeneral.toFixed(2)}`;
}

function cambiarCantidad(id, cant) {
    let carrito = obtenerCarrito();
    const productos = obtenerProductos();
    const idx = carrito.findIndex(item => item.id === id);
    if (idx > -1) {
        const prod = productos.find(p => p.id === id);
        const maxStock = prod ? Math.max(1, prod.stock) : 99;
        let nuevaCant = parseInt(cant) || 1;
        if (nuevaCant < 1) nuevaCant = 1;
        if (nuevaCant > maxStock) {
            nuevaCant = maxStock;
            mostrarToast(`Máximo disponible: ${maxStock} unidades.`);
        }
        carrito[idx].cantidad = nuevaCant;
        guardarCarrito(carrito);
        renderizarCarritoPagina();
    }
}

function eliminarProducto(id) {
    guardarCarrito(obtenerCarrito().filter(item => item.id !== id));
    renderizarCarritoPagina();
}

function actualizarCheckoutResumen() {
    const cont = document.getElementById('checkout-productos-lista');
    if (!cont) return;
    let carrito = obtenerCarrito();
    cont.innerHTML = "";
    if (carrito.length === 0) {
        cont.innerHTML = `<div class="order-item-row"><span>Carrito vacío</span><span>B/. 0.00</span></div>`;
        return;
    }
    let subtotal = 0;
    carrito.forEach(i => {
        let tot = i.precio * i.cantidad;
        subtotal += tot;
        cont.innerHTML += `<div class="order-item-row"><span>${i.nombre} × ${i.cantidad}</span><span>B/. ${tot.toFixed(2)}</span></div>`;
    });
    let desc = parseFloat(localStorage.getItem('polar_descuento_monto') || 0);
    let subConDesc = Math.max(0, subtotal - desc);
    const tipoEntregaEl = document.getElementById('tipo-entrega');
    const tipoEntrega = tipoEntregaEl ? tipoEntregaEl.value : 'delivery';
    let envio = tipoEntrega === 'delivery' ? 3.50 : 0.00;
    let itbms = subConDesc * 0.07;
    let total = subConDesc + envio + itbms;

    if (document.getElementById('resumen-subtotal')) document.getElementById('resumen-subtotal').textContent = `B/. ${subtotal.toFixed(2)}`;
    if (document.getElementById('resumen-descuento')) document.getElementById('resumen-descuento').textContent = `- B/. ${desc.toFixed(2)}`;
    if (document.getElementById('resumen-envio')) document.getElementById('resumen-envio').textContent = `B/. ${envio.toFixed(2)}`;
    if (document.getElementById('resumen-itbms')) document.getElementById('resumen-itbms').textContent = `B/. ${itbms.toFixed(2)}`;
    if (document.getElementById('resumen-total')) document.getElementById('resumen-total').textContent = `B/. ${total.toFixed(2)}`;
}

function verificarSesionAdmin() {
    if (sessionStorage.getItem('polar_admin_auth') === 'true') {
        document.getElementById('admin-login-screen').style.display = 'none';
        document.getElementById('admin-dashboard-content').style.display = 'block';
        document.getElementById('btn-cerrar-sesion').style.display = 'inline';
        actualizarEstadisticasAdmin();
    }
}

function cerrarSesionAdmin() {
    sessionStorage.removeItem('polar_admin_auth');
    location.reload();
}

function cargarSelectoresCategorias() {
    const cats = obtenerCategorias();
    document.querySelectorAll('#select-cat-header, #prod-categoria').forEach(s => {
        let val = s.value;
        s.innerHTML = s.id === 'select-cat-header' ? '<option value="">Categorías</option>' : '';
        cats.forEach(c => s.innerHTML += `<option value="${c}">${c}</option>`);
        if (val) s.value = val;
    });
    const listaLateralInicio = document.querySelector('.side-categories-list');
    if (listaLateralInicio) {
        listaLateralInicio.innerHTML = '';
        cats.forEach(cat => {
            const li = document.createElement('li');
            li.innerHTML = `${cat} <span>&gt;</span>`;
            li.onclick = () => irACategoria(cat);
            listaLateralInicio.appendChild(li);
        });
    }
    const listaLateralTienda = document.querySelector('.category-list');
    if (listaLateralTienda) {
        listaLateralTienda.innerHTML = '';
        cats.forEach(cat => {
            const li = document.createElement('li');
            li.className = 'category-item';
            li.innerHTML = `${cat} <span class="plus">+</span>`;
            li.onclick = () => irACategoria(cat);
            listaLateralTienda.appendChild(li);
        });
    }
}

function aplicarDatosContactoGlobales() {
    const c = obtenerContacto();
    document.querySelectorAll('.whatsapp-float').forEach(el => el.href = `https://wa.me/${c.whatsapp}`);
    document.querySelectorAll('#header-tel').forEach(el => el.textContent = c.telChorrera || '350-1150');
    document.querySelectorAll('#header-email').forEach(el => {
        el.textContent = c.email || 'info@polarinfoplaza.com';
        el.href = `mailto:${c.email || 'info@polarinfoplaza.com'}`;
    });
    document.querySelectorAll('.footer-tel-chorrera').forEach(el => el.textContent = `📞 ${c.telChorrera} (Chorrera)`);
    document.querySelectorAll('.footer-tel-panama').forEach(el => el.textContent = `📞 ${c.telPanama} (Panamá)`);
    document.querySelectorAll('.footer-email').forEach(el => el.textContent = `✉️ ${c.email}`);
    document.querySelectorAll('.footer-dir-chorrera').forEach(el => el.textContent = `📍 ${c.dirChorrera}`);
    document.querySelectorAll('.footer-dir-panama').forEach(el => el.textContent = `📍 ${c.dirPanama}`);
}

function restaurarDatosFabrica() {
    if (confirm("¿Restaurar todos los datos por defecto, el carrusel inicial y los 75 productos?")) {
        localStorage.clear();
        sessionStorage.clear();
        location.reload();
    }
}
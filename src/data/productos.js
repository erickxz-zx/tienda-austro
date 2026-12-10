
// Lista de productos de Tienda Austro
export const productos = [
  {
    id: 1,
    nombre: "Sombrero de paja toquilla",
    categoria: "Sombreros",
    precio: 45.00,
    imagen: "/img/sombrero.svg",
    descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
    destacado: true,
  },
  {
    id: 2,
    nombre: "Jarrón de cerámica",
    categoria: "Cerámica",
    precio: 28.50,
    imagen: "/img/jarron.svg",
    descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
    destacado: true,
  },
  {
    id: 3,
    nombre: "Aretes de filigrana",
    categoria: "Joyería",
    precio: 35.00,
    imagen: "/img/aretes.svg",
    descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
    destacado: true,
  },
  {
    id: 4,
    nombre: "Macana de Gualaceo",
    categoria: "Textiles",
    precio: 60.00,
    imagen: "/img/poncho.svg",
    descripcion: "Chal tejido con la técnica ancestral del ikat.",
    destacado: true,
  },
  {
    id: 5,
    nombre: "Taza de barro",
    categoria: "Cerámica",
    precio: 8.75,
    imagen: "/img/taza.svg",
    descripcion: "Ideal para el café de la mañana o una agua de pitimas.",
    destacado: true,
  },
  {
    id: 6,
    nombre: "Bolso de paja",
    categoria: "Accesorios",
    precio: 22.00,
    imagen: "/img/bolso.svg",
    descripcion: "Bolso tejido, resistente y perfecto para las compras.",
    destacado: true,
  },
  {
    id: 7,
    nombre: "Poncho andino",
    categoria: "Textiles",
    precio: 30.00,
    imagen: "/img/ponchoandino.svg",
    descripcion: "Poncho andino tejido artesanalmente en Ecuador.",
    destacado: true,
  },
  {
    id: 8,
    nombre: "Cinta decorativa",
    categoria: "Sombreros",
    precio: 7.00,
    imagen: "/img/cinta.svg",
    descripcion: "Cinta decorativa artesanal andina.",
    destacado: true,
  },
  {
    id: 9,
    nombre: "Llavero tucán",
    categoria: "Artesanías",
    precio: 10.00,
    imagen: "/img/llaverotucan.svg",
    descripcion: "Llavero artesanal de tagua con forma de tucán.",
    destacado: true,
  },
];

// Convierte un texto en un slug para usarlo como id o ruta
export function crearSlug(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replaceAll(" ", "-");
}

// Lista de categorías sin repetir
export const categorias = [
  ...new Set(productos.map((p) => p.categoria))
];

// Datos de ejemplo del inventario (los mismos del diseño index.html).
// TEMPORAL: se reemplazarán por datos de la base de datos (Prisma).
export type ProductoInventario = {
  nombre: string;
  descripcion: string;
  precio: string;
  stock: string;
  imagen: string;
};

export const inventarioDemo: ProductoInventario[] = [
  {
    nombre: "Maíz",
    descripcion: "Grano seco de maíz, utilizado para consumo humano y animal.",
    precio: "$ 1.80 USD / kg",
    stock: "200 kg",
    imagen: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=100&q=80",
  },
  {
    nombre: "Frijol",
    descripcion: "Leguminosa de alto contenido proteico, ideal para diversas recetas.",
    precio: "$ 3.20 USD / kg",
    stock: "150 kg",
    imagen: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=100&q=80",
  },
  {
    nombre: "Arroz",
    descripcion: "Grano básico de consumo alimenticio, rico en carbohidratos.",
    precio: "$ 2.50 USD / kg",
    stock: "120 kg",
    imagen: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=100&q=80",
  },
];

// Datos de ejemplo del inventario.
// TEMPORAL: se reemplazarán por datos de la base de datos (Prisma).
export type ProductoInventario = {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number; // Lempiras (L) por libra
  stock: number; // Libras
};

export const inventarioDemo: ProductoInventario[] = [
  { id: 1, nombre: "Maíz", descripcion: "Grano seco de maíz, consumo humano y animal.", precio: 9.5, stock: 440 },
  { id: 2, nombre: "Frijol", descripcion: "Leguminosa de alto contenido proteico.", precio: 22, stock: 330 },
  { id: 3, nombre: "Arroz", descripcion: "Grano básico, rico en carbohidratos.", precio: 16, stock: 265 },
];

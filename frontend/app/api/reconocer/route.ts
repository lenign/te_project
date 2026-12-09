// Endpoint de reconocimiento de productos.
// PENDIENTE: recibir la imagen en base64, enviarla a Claude y guardar el
// resultado con Prisma (ver lib/db.ts). Por ahora solo responde 501.
export async function POST() {
  return Response.json({ error: "No implementado todavía" }, { status: 501 });
}

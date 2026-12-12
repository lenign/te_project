# Grano

Aplicación web para reconocer si una muestra en una imagen parece frijol,
maíz o arroz. Las imágenes se analizan con Gemini API desde el servidor.

## Requisitos

- Node.js
- Una clave de Gemini API creada en [Google AI Studio](https://aistudio.google.com/api-keys)

Gemini ofrece una cuota gratuita limitada para algunos modelos y regiones.
Consulta los [precios y límites vigentes](https://ai.google.dev/gemini-api/docs/pricing).
En la cuota gratuita, Google puede utilizar el contenido enviado para mejorar
sus productos, según sus términos.

## Configuración

Desde esta carpeta (`te_project/frontend`), instala dependencias y crea
`.env.local` con tu clave:

```bash
npm install
```

```env
GEMINI_API_KEY=pega_aqui_tu_clave
```

No uses el prefijo `NEXT_PUBLIC_` para esta clave y no la compartas ni la
subas al repositorio. `.env.local` está excluido por `.gitignore`.

## Ejecutar en desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Para detener el servidor,
presiona `Ctrl+C` en la terminal.

La aplicación acepta imágenes JPG, PNG y WebP de hasta 5 MB. Si la imagen no
muestra claramente frijol, maíz o arroz, el resultado será “No reconocido”.

## Vistas integradas

- `/`: reconocimiento público de granos con Gemini.
- `/login`: inicio de sesión para acceder al inventario.
- `/inventario`: cámara, resultado, registro y tabla de inventario.

La vista `/inventario` está protegida por la sesión. El inicio de sesión
redirige a esa vista; el reconocimiento de la página principal sigue disponible
sin autenticación.

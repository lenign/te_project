const maxImageSize = 5 * 1024 * 1024;
const allowedClassifications = [
  "frijol",
  "maiz",
  "arroz",
  "no_reconocido",
] as const;
const geminiModels = ["gemini-3.8-flash", "gemini-3.5-flash-lite"] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getImageMimeType(bytes: Buffer): string | null {
  if (
    bytes.length >= 3 &&
    bytes[0] === 0xff &&
    bytes[1] === 0xd8 &&
    bytes[2] === 0xff
  ) {
    return "image/jpeg";
  }

  if (
    bytes.length >= 8 &&
    bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
  ) {
    return "image/png";
  }

  if (
    bytes.length >= 12 &&
    bytes.toString("ascii", 0, 4) === "RIFF" &&
    bytes.toString("ascii", 8, 12) === "WEBP"
  ) {
    return "image/webp";
  }

  return null;
}

function getModelOutputText(payload: unknown): string | null {
  if (!isRecord(payload)) return null;

  if (typeof payload.output_text === "string") {
    return payload.output_text;
  }

  if (!Array.isArray(payload.steps)) return null;

  for (const step of [...payload.steps].reverse()) {
    if (!isRecord(step) || step.type !== "model_output" || !Array.isArray(step.content)) {
      continue;
    }

    const text = step.content
      .filter(
        (content): content is Record<string, unknown> =>
          isRecord(content) &&
          content.type === "text" &&
          typeof content.text === "string",
      )
      .map((content) => content.text)
      .join("");

    if (text) return text;
  }

  return null;
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return Response.json(
      {
        error:
          "Falta configurar GEMINI_API_KEY. Añádela al archivo .env.local y reinicia el servidor.",
      },
      { status: 503 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json(
      { error: "No se pudo leer el archivo enviado." },
      { status: 400 },
    );
  }

  const image = formData.get("image");
  if (!(image instanceof File)) {
    return Response.json(
      { error: "Selecciona una imagen antes de continuar." },
      { status: 400 },
    );
  }

  if (image.size === 0 || image.size > maxImageSize) {
    return Response.json(
      { error: "La imagen debe pesar entre 1 byte y 5 MB." },
      { status: 400 },
    );
  }

  const imageBytes = Buffer.from(await image.arrayBuffer());
  const mimeType = getImageMimeType(imageBytes);
  if (!mimeType) {
    return Response.json(
      { error: "El archivo debe ser una imagen JPG, PNG o WebP válida." },
      { status: 400 },
    );
  }

  const prompt = [
    "Identifica el producto principal visible en esta imagen.",
    "Clasifícalo únicamente como frijol, maiz, arroz o no_reconocido.",
    "Usa no_reconocido si no es uno de esos productos, si hay varios mezclados,",
    "si la foto no permite distinguirlo claramente o si tienes dudas.",
    "Responde en español, de forma breve y objetiva.",
  ].join(" ");

  const requestBody = {
    store: false,
    input: [
      { type: "text", text: prompt },
      {
        type: "image",
        data: imageBytes.toString("base64"),
        mime_type: mimeType,
      },
    ],
    response_format: {
      type: "text",
      mime_type: "application/json",
      schema: {
        type: "object",
        properties: {
          classification: {
            type: "string",
            enum: allowedClassifications,
          },
          explanation: { type: "string" },
        },
        required: ["classification", "explanation"],
        additionalProperties: false,
      },
    },
  };

  let geminiResponse: Response | undefined;
  let modelUsed: (typeof geminiModels)[number] = geminiModels[0];
  for (const [index, model] of geminiModels.entries()) {
    modelUsed = model;
    try {
      geminiResponse = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/interactions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
            "Api-Revision": "2026-05-20",
          },
          body: JSON.stringify({ ...requestBody, model }),
          signal: AbortSignal.timeout(30_000),
        },
      );
    } catch (error) {
      if (error instanceof Error && error.name === "TimeoutError") {
        return Response.json(
          { error: "El análisis tardó demasiado. Inténtalo de nuevo." },
          { status: 504 },
        );
      }

      console.error("No se pudo conectar con Gemini", {
        model,
        name: error instanceof Error ? error.name : "UnknownError",
        message: error instanceof Error ? error.message : "Error desconocido",
      });
      return Response.json(
        { error: "No se pudo conectar con Gemini. Inténtalo de nuevo." },
        { status: 502 },
      );
    }

    if (geminiResponse.status !== 503 || index === geminiModels.length - 1) {
      break;
    }

    console.warn("Modelo Gemini ocupado; se probará el modelo de respaldo", {
      model,
      fallbackModel: geminiModels[index + 1],
    });
    await geminiResponse.body?.cancel();
  }

  if (!geminiResponse) {
    return Response.json(
      { error: "No se pudo iniciar el análisis. Inténtalo de nuevo." },
      { status: 502 },
    );
  }

  let payload: unknown;
  try {
    payload = await geminiResponse.json();
  } catch {
    console.error("Gemini devolvió una respuesta que no es JSON", {
      status: geminiResponse.status,
    });
    return Response.json(
      { error: "Gemini devolvió una respuesta inválida. Inténtalo de nuevo." },
      { status: 502 },
    );
  }

  if (!geminiResponse.ok) {
    const providerError =
      isRecord(payload) && isRecord(payload.error) ? payload.error : null;
    console.error("Gemini API rechazó la solicitud", {
      model: modelUsed,
      status: geminiResponse.status,
      providerStatus: providerError?.status,
      message: providerError?.message,
    });

    if (geminiResponse.status === 429) {
      return Response.json(
        {
          error:
            "Se alcanzó el límite gratuito de Gemini. Espera un momento e inténtalo de nuevo.",
        },
        { status: 429 },
      );
    }

    if (geminiResponse.status === 503) {
      return Response.json(
        {
          error:
            "Los modelos de Gemini están temporalmente ocupados. Espera un momento e inténtalo de nuevo.",
        },
        { status: 503 },
      );
    }

    if (geminiResponse.status === 401 || geminiResponse.status === 403) {
      return Response.json(
        {
          error:
            "Gemini rechazó la clave API. Verifica que sea válida y tenga acceso a Gemini API.",
        },
        { status: 502 },
      );
    }

    return Response.json(
      {
        error: `Gemini respondió con error HTTP ${geminiResponse.status}. Revisa la terminal para ver el motivo.`,
      },
      { status: 502 },
    );
  }

  const outputText = getModelOutputText(payload);
  if (!outputText) {
    return Response.json(
      { error: "Gemini no devolvió un resultado de reconocimiento." },
      { status: 502 },
    );
  }

  let result: unknown;
  try {
    result = JSON.parse(outputText);
  } catch {
    return Response.json(
      { error: "Gemini devolvió un resultado que no se pudo interpretar." },
      { status: 502 },
    );
  }

  if (
    !isRecord(result) ||
    typeof result.classification !== "string" ||
    !allowedClassifications.some(
      (classification) => classification === result.classification,
    ) ||
    typeof result.explanation !== "string"
  ) {
    return Response.json(
      { error: "Gemini devolvió un resultado de reconocimiento inválido." },
      { status: 502 },
    );
  }

  return Response.json({
    classification: result.classification,
    explanation: result.explanation,
  });
}

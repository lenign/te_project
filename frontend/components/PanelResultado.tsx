// Panel del resultado del reconocimiento, mostrado como JSON.
// Tiene 3 estados: esperando (null), reconocido y no reconocido.
import Panel from "./Panel";

export type Resultado =
  | { reconocido: true; nombre: string; categoria: string; descripcion: string; confianza: number }
  | { reconocido: false };

// Una línea "clave": valor con colores de resaltado de sintaxis.
function Linea({ clave, valor, ultima = false }: { clave: string; valor: string | number; ultima?: boolean }) {
  return (
    <div className="pl-4">
      <span className="text-info">&quot;{clave}&quot;</span>
      <span className="text-tenue">: </span>
      {typeof valor === "number" ? (
        <span className="text-acento">{valor}</span>
      ) : (
        <span className="text-ok">&quot;{valor}&quot;</span>
      )}
      {!ultima && <span className="text-tenue">,</span>}
    </div>
  );
}

export default function PanelResultado({ resultado }: { resultado: Resultado | null }) {
  // Etiqueta de estado a la derecha de la barra de título.
  const estado = !resultado ? (
    null
  ) : resultado.reconocido ? (
    <span className="text-ok">ok</span>
  ) : (
    <span className="text-error">error</span>
  );

  return (
    <Panel titulo="resultado.json" extra={estado} className="flex-1">
      <div className="p-4 text-xs leading-relaxed min-h-36">
        {/* Estado 1: todavía no se ha escaneado nada */}
        {!resultado && (
          <p className="cursor-terminal text-tenue">esperando captura</p>
        )}

        {/* Estado 2: producto reconocido */}
        {resultado?.reconocido && (
          <div>
            <span className="text-tenue">{"{"}</span>
            <Linea clave="producto" valor={resultado.nombre.toLowerCase()} />
            <Linea clave="categoria" valor={resultado.categoria} />
            <Linea clave="descripcion" valor={resultado.descripcion} />
            <Linea clave="confianza" valor={resultado.confianza} ultima />
            <span className="text-tenue">{"}"}</span>
          </div>
        )}

        {/* Estado 3: producto no reconocido */}
        {resultado && !resultado.reconocido && (
          <p className="text-error border-l-2 border-error pl-3">✗ producto no soportado</p>
        )}
      </div>
    </Panel>
  );
}

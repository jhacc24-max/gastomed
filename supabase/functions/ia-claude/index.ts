// Función ia-claude de gastomed: llama a Claude desde el servidor para que la
// clave de Claude nunca llegue al navegador.
//
// Secretos (supabase secrets set ...):
//   ANTHROPIC_API_KEY  = clave de Claude (sk-ant-...). Solo aquí, nunca en la app.
//   GASTOMED_TOKEN     = clave de la app (24+ caracteres al azar); la app la manda en x-gastomed-token.
//   GASTOMED_ORIGENES  = opcional; orígenes permitidos separados por coma (por defecto la página de GitHub).
//
// La app elige solo la tarea; el modelo, el esfuerzo y el tope de tokens los fija el servidor.
import Anthropic from "npm:@anthropic-ai/sdk@1.3.0";

const MODELO = "claude-sonnet-5-6";
const TAREAS: Record<string, { esfuerzo: "low" | "medium"; maxTokens: number }> = {
  vision: { esfuerzo: "low", maxTokens: 4000 },   // leer un ticket o recibo y devolver JSON
  chat: { esfuerzo: "low", maxTokens: 4000 },     // asistente de la app
  receta: { esfuerzo: "medium", maxTokens: 4000 }, // análisis de receta o medicamentos
};
const MAX_CUERPO = 8 * 1024 * 1024; // 8 MB: una foto en base64 y el historial
const MAX_MENSAJES = 40;
const POR_MINUTO = 20; // por instancia, de buena fe

const origenes = (Deno.env.get("GASTOMED_ORIGENES") || "https://jhacc24-max.github.io")
  .split(",").map((s) => s.trim()).filter(Boolean);
const llamadas: number[] = [];

function cors(origen: string | null): Record<string, string> {
  const ok = origen && origenes.includes(origen) ? origen : origenes[0];
  return {
    "Access-Control-Allow-Origin": ok,
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-gastomed-token",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

function responder(cuerpo: unknown, estado: number, origen: string | null): Response {
  return new Response(JSON.stringify(cuerpo), {
    status: estado,
    headers: { ...cors(origen), "Content-Type": "application/json" },
  });
}

// Compara sin filtrar por tiempo cuánto coincide.
function iguales(a: string, b: string): boolean {
  const x = new TextEncoder().encode(a), y = new TextEncoder().encode(b);
  let d = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) d |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return d === 0;
}

Deno.serve(async (req) => {
  const origen = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(origen) });
  if (req.method !== "POST") return responder({ error: "Método no permitido" }, 405, origen);
  if (origen && !origenes.includes(origen)) return responder({ error: "Origen no permitido" }, 403, origen);

  const tokenApp = Deno.env.get("GASTOMED_TOKEN") || "";
  const claveClaude = Deno.env.get("ANTHROPIC_API_KEY") || "";
  if (tokenApp.length < 24 || !claveClaude) return responder({ error: "Falta configurar la función (secretos)" }, 500, origen);
  if (!iguales(req.headers.get("x-gastomed-token") || "", tokenApp)) return responder({ error: "Clave de la app incorrecta" }, 401, origen);

  const ahora = Date.now();
  while (llamadas.length && ahora - llamadas[0] > 60_000) llamadas.shift();
  if (llamadas.length >= POR_MINUTO) return responder({ error: "Demasiadas consultas; espera un minuto" }, 429, origen);
  llamadas.push(ahora);

  const texto = await req.text();
  if (texto.length > MAX_CUERPO) return responder({ error: "La consulta es muy grande" }, 413, origen);
  let pedido: { tarea?: string; system?: unknown; messages?: unknown };
  try { pedido = JSON.parse(texto); } catch { return responder({ error: "JSON inválido" }, 400, origen); }

  const conf = TAREAS[String(pedido.tarea)];
  if (!conf) return responder({ error: "Tarea no válida" }, 400, origen);
  const mensajes = pedido.messages;
  if (!Array.isArray(mensajes) || mensajes.length === 0 || mensajes.length > MAX_MENSAJES) {
    return responder({ error: "Mensajes no válidos" }, 400, origen);
  }
  for (const m of mensajes as { role?: unknown }[]) {
    if (!m || (m.role !== "user" && m.role !== "assistant")) return responder({ error: "Rol no válido" }, 400, origen);
  }
  const sistema = typeof pedido.system === "string" ? pedido.system.slice(0, 20_000) : "";

  try {
    const cliente = new Anthropic({ apiKey: claveClaude });
    // fallbacks "default": si el filtro de seguridad rechaza, la API reintenta en otro modelo en la misma llamada.
    const r = await cliente.beta.messages.create({
      model: MODELO,
      max_tokens: conf.maxTokens,
      ...(sistema ? { system: sistema } : {}),
      messages: mensajes as Anthropic.Beta.Messages.BetaMessageParam[],
      output_config: { effort: conf.esfuerzo },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
    } as Anthropic.Beta.Messages.MessageCreateParamsNonStreaming);
    if (r.stop_reason === "refusal") return responder({ error: "La IA no quiso responder esta consulta" }, 422, origen);
    const salida = r.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
    return responder({ texto: salida, cortado: r.stop_reason === "max_tokens" }, 200, origen);
  } catch (e) {
    const estado = e instanceof Anthropic.APIError && typeof e.status === "number" ? e.status : 502;
    // Nunca devolver detalles internos ni la clave: solo el tipo de error.
    const motivo = estado === 429 ? "Límite de la API de Claude; intenta en un rato"
      : estado === 401 ? "La clave de Claude del servidor no es válida"
      : "No se pudo consultar a Claude";
    return responder({ error: motivo }, estado >= 400 && estado < 600 ? estado : 502, origen);
  }
});

// Mini agente ejecutivo: recibe el mensaje y el estado del panel,
// pide al modelo (API compatible con OpenAI) una respuesta + acciones,
// y devuelve ambas. La API key vive SOLO en variables de entorno de Vercel.
module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });


  const apiKey = process.env.LLM_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Falta LLM_API_KEY en las variables de entorno de Vercel' });
  }
  const baseUrl = (process.env.LLM_BASE_URL || 'https://api.groq.com/openai/v1').replace(/\/$/, '');
  const model = process.env.LLM_MODEL || 'openai/gpt-oss-120b';

  const { message, state, sel } = req.body || {};
  if (!message || !state) return res.status(400).json({ error: 'Faltan message o state' });

  const system = `Eres el mini agente ejecutivo del Gestor de cuentas Muse de Jon Peciña.
Gestionas el registro de cinco cuentas de Muse de clientes (índices 0 a 4).
La cuenta seleccionada ahora es la ${sel}.
Estado actual (JSON): ${JSON.stringify(state)}

Responde SIEMPRE con un único objeto JSON válido, sin markdown, con esta forma:
{"reply":"respuesta breve en español","actions":[...]}

Acciones permitidas:
- {"type":"set","account":N,"field":"email|tag|icon|diskUsed|diskTotal|ram|cpu|notes","value":...}
- {"type":"add_service","account":N,"name":"Godot","version":"4.3"}
- {"type":"remove_service","account":N,"name":"Godot"}
- {"type":"set_usage","account":N,"date":"2026-12-15","value":25}  (foto diaria del % semanal usado, para el calendario de consumo)
- {"type":"select","account":N}

Reglas:
- Si Jon dicta cambios («en esta máquina tenemos Godot», «el disco va por 42 GB»), aplícalos con acciones sobre la cuenta indicada o la seleccionada si no dice cuál.
- Si pregunta, responde con los datos del estado y actions vacío.
- No inventes datos que no estén en el estado ni en el mensaje.
- diskUsed y diskTotal son números (GB). ram y cpu son textos (p. ej. "16 GB").
- tag es la etiqueta-título de la cuenta: a qué se dedica cada cuenta. icon es el nombre de un logo de Simple Icons (p. ej. "googlechrome") o la URL de una imagen pequeña.
- En reply confirma en una frase qué has aplicado.`;

  try {
    const r = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: String(message) },
        ],
      }),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      return res.status(502).json({ error: `El proveedor del modelo respondió ${r.status}: ${data?.error?.message || 'sin detalle'}` });
    }
    const content = data?.choices?.[0]?.message?.content || '{}';
    let parsed;
    try { parsed = JSON.parse(content); } catch { parsed = { reply: content, actions: [] }; }
    return res.status(200).json({
      reply: parsed.reply || 'Hecho.',
      actions: Array.isArray(parsed.actions) ? parsed.actions : [],
    });
  } catch (e) {
    return res.status(502).json({ error: 'No se pudo contactar con el proveedor del modelo: ' + e.message });
  }
}

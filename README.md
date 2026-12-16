# Gestor de cuentas Muse

Panel central para gestionar cinco cuentas de Muse: menú de cuentas tituladas
por su etiqueta (a qué se dedica cada una) con su email de contacto debajo y un
icono por cuenta, ficha por cuenta con recursos (disco sobre
150 GB, RAM, procesador) y servicios instalados con logotipo, y un mini agente
ejecutivo al que dictar cambios para que los aplique en la ficha.

Versión web independiente (la gemela del espacio de Muse): se despliega en
Vercel y se abre desde cualquier navegador con URL propia.

## Qué hace y qué no

- Registra qué hay en cada máquina y responde preguntas sobre el conjunto.
- El botón **Abrir Muse** lleva a muse.ai. La sesión que se abra será la
  que esté iniciada en ese navegador: ninguna web puede entrar en Muse como
  otro usuario ni incrustar un artifact ajeno. La ejecución real en cada
  máquina se sigue pidiendo a cada Muse en su propio chat.
- **Calendario de consumo diario de tokens** en el lateral: cada cuenta guarda
  la foto diaria de su % semanal usado (`usageHistory`, fecha → porcentaje, y
  `usageTokensHistory`, fecha → tokens estimados, registrados en el chequeo de
  las 7:00 de cada Muse). El calendario muestra solo lo consumido cada día:
  cada cuenta se compara consigo misma el día anterior —da igual que cada
  semana empiece un día distinto— y se suman las cinco, con 100 millones de
  tokens por semana y cuenta como parámetro (1 % = 1 millón). Si una cuenta se
  restableció entre chequeos, ese día es un mínimo marcado con «≥». Navegar
  por meses filtra y suma el consumo del mes; pulsar un día muestra el
  desglose por cuenta y permite corregir a mano.
- Los datos se guardan en el navegador (localStorage). Usa **Exportar /
  Importar** para copia de seguridad o para llevarlos a otro navegador.

## Despliegue en Vercel

1. Importa este repositorio en Vercel (sin build: es HTML estático + una
   función serverless en `api/chat.js`).
2. En **Settings → Environment Variables** añade:

   | Variable | Obligatoria | Valor |
   |---|---|---|
   | `LLM_API_KEY` | Sí | Tu API key del proveedor del modelo |
   | `LLM_BASE_URL` | No | Por defecto `https://api.groq.com/openai/v1`. Vale cualquier API compatible con OpenAI (OpenRouter, Z.ai, etc.) |
   | `LLM_MODEL` | No | Por defecto `openai/gpt-oss-120b` |

3. Despliega y usa el chat directamente, sin contraseña.

La API key nunca va en el código ni en el navegador: vive solo como variable
de entorno en Vercel y la usa la función serverless.

## Autor

Jon Peciña · jpecina@gmail.com

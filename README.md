# Gestor de cuentas Muse

Panel central para gestionar cinco cuentas de Muse de clientes: menú de cuentas
definidas por su email de contacto, ficha por cuenta con recursos (disco sobre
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
   | `LLM_MODEL` | No | Por defecto `llama-3.3-70b-versatile` |
   | `ADMIN_PASSWORD` | Recomendada | Contraseña del panel: sin ella, cualquiera con la URL podría gastar tu API key hablando con el agente |

3. Despliega. La primera vez que uses el chat, el panel te pedirá la
   contraseña si pusiste `ADMIN_PASSWORD`.

La API key nunca va en el código ni en el navegador: vive solo como variable
de entorno en Vercel y la usa la función serverless.

## Autor

Jon Peciña · jpecina@gmail.com

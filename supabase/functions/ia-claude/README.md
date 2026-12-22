# Función ia-claude (Claude por servidor)

La app ya no guarda la clave de Claude: la llama esta función de Supabase, que tiene la clave como secreto. En la app solo va la **clave de la app**, que puedes cambiar cuando quieras sin tocar Anthropic.

## Pasos (una sola vez)
1. **Clave de Claude nueva.** En console.anthropic.com → API Keys, crea una clave nueva y borra la anterior, porque esa estuvo guardada en el navegador. En Billing → Limits pon un tope de gasto mensual.
2. **Clave de la app.** En PowerShell:
   ```powershell
   $b = New-Object byte[] 32; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); [Convert]::ToBase64String($b)
   ```
   Copia el resultado.
3. **Secretos.** En supabase.com → tu proyecto de gastomed → Edge Functions → Secrets, agrega:
   - `ANTHROPIC_API_KEY` = la clave de Claude del paso 1
   - `GASTOMED_TOKEN` = la clave de la app del paso 2
   (Así no quedan en el historial de la terminal.)
4. **Publicar la función** (en la carpeta del repo):
   ```powershell
   npx supabase login
   npx supabase functions deploy ia-claude --project-ref <ref-de-tu-proyecto>
   ```
   El `ref` es lo que va antes de `.supabase.co` en la URL del proyecto.
5. **En la app:** Ajustes → IA → casilla de Claude: pega la clave de la app del paso 2 y guarda. La URL y la anon key de Supabase son las que ya tienes en Ajustes → Sincronización.

## Qué controla la función
- Solo responde a la página https://jhacc24-max.github.io (cámbialo con el secreto `GASTOMED_ORIGENES`) y a quien manda la clave de la app.
- El modelo (`claude-sonnet-5-6`), el esfuerzo y el tope de tokens los fija el servidor; la app solo dice la tarea (`vision`, `chat`, `receta`).
- Máximo 20 consultas por minuto por instancia y 8 MB por consulta.
- Nunca devuelve la clave ni detalles internos en los errores.

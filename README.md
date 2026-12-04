# Invitación de boda editorial

Invitación responsive en React + Vite, con cronología, galería ampliable, cuenta atrás, RSVP, peticiones musicales y panel privado. El proyecto incluye persistencia real en Supabase y políticas RLS; no hay almacenamiento simulado.

## Desarrollo local

```bash
npm install
npm run dev
```

El servidor de desarrollo utiliza `http://localhost:5184` para no interferir con la aplicación existente en `5183`; fallará explícitamente si el puerto está ocupado y no cambiará a `5173`.

## Activar Supabase

1. Crea un proyecto en Supabase y copia `.env.example` a `.env`.
2. Añade `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` (la clave pública `anon`, nunca la `service_role`).
3. Ejecuta `supabase/schema.sql` en el SQL Editor del proyecto.
4. En **Authentication → Providers**, activa Email y crea/invita la cuenta de los novios.
5. Asígnale el rol de administrador desde SQL Editor, sustituyendo el UUID:

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where id = 'UUID-DEL-USUARIO';
   ```

   La persona debe cerrar sesión y volver a entrar para recibir un JWT actualizado.
6. Inicia sesión en `/admin`. Guarda la configuración del contenido desde el editor del panel. Desde ahí se pueden consultar respuestas/canciones, exportar CSV y subir fotos al bucket privado de escritura `wedding-media` (lectura pública para mostrarlas en la invitación).

Las respuestas RSVP y las canciones son insertables por invitados anónimos, pero solo el rol `admin` puede consultarlas. `wedding_content` es pública en lectura para mostrar la invitación y de escritura exclusiva de administradores. El archivo SQL aplica estas políticas RLS.

## Personalización

El contenido inicial está en `src/wedding.js` y sirve como muestra de diseño. Sustituye nombres, fecha, lugares, textos, imágenes y datos de contacto. Para producción, guarda una vez los cambios desde `/admin`: la web prioriza entonces la configuración de Supabase. Los campos `iban`, `giftLink`, `contactPhone` y `musicUrl` están vacíos intencionalmente: no se inventan datos sensibles. Al subir fotos desde el panel, copia la URL generada al campo correspondiente del editor JSON.

El formulario RSVP recoge acompañantes, alergias, preferencias dietéticas, necesidades alimentarias, transporte y comentarios. Los datos se validan en cliente y tienen límites adicionales en la base de datos. Para requisitos regulatorios específicos, añade aviso de privacidad y política de retención apropiados al proyecto.

## Producción

```bash
npm run build
npm run preview
```

Configura las variables `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` también en el proveedor de despliegue. Añade el dominio de producción a las URL permitidas de Supabase Auth.

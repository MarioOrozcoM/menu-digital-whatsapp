# Menú digital con pedidos por WhatsApp

![CI](https://github.com/MarioOrozcoM/menu-digital-whatsapp/actions/workflows/ci.yml/badge.svg)

Aplicación web para que un negocio de comidas rápidas publique su menú y reciba pedidos ya redactados por WhatsApp, sin pagar hosting ni pasarelas de pago.

**Demo (datos ficticios):** https://menu-digital-ws.netlify.app

<p>
  <img src="docs/menu.png" alt="Menú por categorías" width="260">
  <img src="docs/pedido.png" alt="Pedido con formulario de entrega" width="260">
  <img src="docs/whatsapp.png" alt="Mensaje de pedido en WhatsApp" width="260">
</p>

## El problema
Muchos negocios pequeños reciben pedidos por WhatsApp con mensajes desordenados y sin totales. Además, actualizar un menú suele depender de un desarrollador.

## La solución
- El dueño edita el menú en una hoja de Google Sheets: productos, precios y agotados.
- La app lee la hoja, muestra el menú por categorías y permite armar el pedido.
- Al finalizar, abre WhatsApp con el pedido, el total y los datos de entrega listos para enviar.

## Funcionalidades
- Menú por categorías, con productos agotados ocultos desde la hoja
- Carrito con cantidades, notas por producto y total en pesos colombianos
- Carrito guardado en el dispositivo: no se pierde al recargar
- Entrega a domicilio o recogida, y pago en efectivo o transferencia
- PWA instalable, con el último menú guardado disponible sin conexión
- Lighthouse: 94 en rendimiento y 100 en accesibilidad, buenas prácticas y SEO

## Tecnologías
React, TypeScript, Vite, Tailwind CSS, Vitest, Google Sheets, Netlify y GitHub Actions.

## Decisiones técnicas
- **Google Sheets como backend:** el dueño no necesita un panel de administración ni conocimientos técnicos.
- **Carrito con `useReducer`:** la lógica vive en funciones puras, por eso se prueba sin renderizar nada.
- **Datos guardados validados al leer:** nunca se confía en lo que hay en `localStorage`, que podría venir de una versión anterior.
- **Respaldo del menú propio en vez de caché del Service Worker:** la hoja redirige a otro dominio y cachear respuestas de terceros es frágil. Guardar el último menú permite además avisar al cliente que los precios pueden estar desactualizados.
- **Sin pagos en línea:** en el mercado objetivo se paga en efectivo o por transferencia.
- **Mensaje sin formato accidental:** se limpian los símbolos que WhatsApp interpretaría como negrita o cursiva.

## Limitaciones conocidas
- WhatsApp solo abre el chat con el mensaje listo; la app no puede saber si el cliente lo envió.
- Los cambios en la hoja pueden tardar unos minutos en verse, porque Google actualiza el CSV publicado con retraso.
- El valor del domicilio se confirma por chat.

## Cómo ejecutarlo
1. Clona el repositorio e instala con `npm install`.
2. En `src/config.ts`, define el nombre del negocio y el enlace CSV de tu hoja.
3. (Opcional) Crea `.env.local` con `VITE_WHATSAPP_NUMBER=57XXXXXXXXXX`.
4. `npm run dev` para desarrollar, `npm test` para las pruebas y `npm run build` para compilar.

### Columnas de la hoja
`categoria, nombre, descripcion, precio, disponible` (usa `si` o `no` en `disponible`).

<img src="docs/sheet.png" alt="Datos formato en google sheets" width="260">

## Cómo probar la PWA
Ejecuta `npm run build` y `npm run preview`; luego revisa la pestaña Application de las DevTools.
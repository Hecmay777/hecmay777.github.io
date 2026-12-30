---
name: calidad-web
description: Lista de calidad de Héctor para dar por terminada una web o una app (Mostrador, demos, webs de clientes, apps propias). Úsala antes de enseñar, entregar o publicar cualquier página, y cuando Héctor pida revisar, pulir o dejar algo profesional.
---

# Calidad de las webs y apps de Héctor

Responde en castellano, corto y sin tecnicismos. Primero que funcione; después, que sea bonito. Una web está terminada cuando cumple todo lo de abajo **comprobado en un navegador**, no leyendo el código.

## 1. Funciona
- **«Atrás» nunca saca de la app.** Con una ventana, una hoja o una sesión abierta, la cierra. Se prueba abriendo cada una y pulsando «atrás».
- El recorrido principal se completa entero: reservar, pedir, apuntar. Incluye el último paso y volver a entrar.
- Los datos guardados siguen ahí al recargar. No se tocan cálculos ni datos al cambiar el aspecto.
- Sin horas ni días imposibles: festivos, horas pasadas, domingos cerrados.
- Cero errores en la consola y ningún enlace que solo pueda abrir Héctor.

## 2. Se usa bien en el móvil
- Probar en Android a 320, 360 y 412 px, y en ordenador a 1280 px. Héctor tiene un Poco X8 Pro; no tiene iPhone.
- Nada se sale de la pantalla, se tapa o se parte en dos líneas sin querer (cabecera y botones).
- Zonas de toque de 44 px. Letra de 13 px como mínimo y de 16 px en los campos.
- Todo lo que se pulsa responde en el acto: se encoge un poco (`scale(.97)`, 160 ms) o cambia de color.
- Teléfonos y WhatsApp se pueden pulsar.

## 3. Es bonita y sobria
- Mandan los colores y las letras propios de cada negocio. No unificar todas las webs con el mismo aspecto.
- Solo fotos reales. Enseñar el producto con capturas, no describirlo.
- Animar poco: nunca lo que se usa muchas veces al día. Menos de 300 ms, salvo ventanas y hojas.
- «Reducir movimiento» quita el movimiento, no los cambios de color ni los fundidos.
- Revisión automática de accesibilidad (axe) sin avisos de contraste, en claro y en oscuro.

## 4. Es honesta
- Nada de prometer lo que no está probado, ni precios que incluyan algo que aún no existe.
- Sin urgencia falsa, reseñas inventadas ni cifras sin origen. Las demos dicen que lo son y llevan `noindex`.
- Aviso legal, privacidad y datos del titular completos antes de publicar. Lo legal lo confirma un profesional.

## 5. Se entrega bien
- Trabajar en una rama. Pasar las pruebas del proyecto antes y después del cambio, y comparar.
- Publicar solo con el sí de Héctor. Si hay modo sin conexión, comprobar que el móvil recibe la versión nueva.
- Contar qué se ha probado, qué no y qué falta de él.

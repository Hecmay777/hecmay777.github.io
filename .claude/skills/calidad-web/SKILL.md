---
name: calidad-web
description: Cómo trabaja Héctor, de la idea a la entrega, en cualquier web, app o proyecto (Mostrador, demos, webs de clientes, Visión Macedonia, Remonta, apps propias, de móvil y del reloj). Cubre funcionamiento, diseño, colores, botones, animaciones, textos, marketing, legal y gestoría, pruebas y revisión en equipo. Úsala al empezar un proyecto, antes de enseñar, entregar o publicar, y siempre que Héctor pida mejorar, pulir, repasar o dejar algo profesional, bonito o impecable.
---

# Calidad de los proyectos de Héctor

Responde en castellano, corto y sin tecnicismos. Primero que funcione; después, que sea bonito. Algo está terminado cuando cumple esto **comprobado usándolo**, no leyendo el código.

## Cómo se trabaja
1. **Mirar.** Abrir todas las pantallas a tamaño de móvil y de ordenador, en claro y en oscuro, y usarlas como un cliente. Apuntar medidas y capturas de «antes».
2. **Decidir.** Elegir las mejoras que cambian algo para quien la usa. Un fallo real vale más que diez retoques. Si el proyecto es nuevo, leer antes `referencias/aspecto.md` y `referencias/negocio.md`: fijar la idea visual, a quién se le vende y qué hace falta para publicar.
3. **Hacer** en una rama, sin tocar cálculos, datos guardados, textos legales ni precios.
4. **Romper.** Repetir con datos difíciles (`referencias/pruebas.md`). Convertir cada fallo encontrado en una prueba fija del proyecto.
5. **Revisar en equipo** antes de dar por bueno algo importante (`referencias/equipo.md`).
6. **Enseñar** el antes y después y publicar solo con el sí de Héctor.
7. **Proponer.** Al entregar, decir por iniciativa propia qué lo haría aún mejor: de una a tres ideas concretas, la más útil primero, con lo que cuesta y lo que gana. Sin relleno: si ya no compensa seguir, decirlo.
8. **Aprender.** Lo que haya enseñado este proyecto se guarda para el siguiente (`referencias/aprender.md`).

## 1. Funciona
- **«Atrás» nunca saca de la app.** Con un menú, una ventana, una hoja, una pestaña interna o una sesión abierta, la cierra o retrocede un paso. Se prueba abriendo cada una. En una web pública, sin nada abierto, sí deja volver a Google.
- Lo escrito no se pierde al cambiar de pantalla, recargar o tocar «atrás»: mejor guardarlo solo que preguntar.
- Los formularios rechazan lo imposible (teléfonos con texto, fechas futuras, importes raros) y lo dicen junto al campo.
- Dos personas a la vez no se borran los cambios: se guarda solo lo que cada una ha tocado.
- El buscador encuentra sin acentos, en plural, por categoría y por palabras sueltas.
- El recorrido principal se completa entero, incluido el último paso y volver a entrar.
- Lo guardado sigue ahí al recargar. Lo que se marca o elige también.
- Filtrar u ordenar responde en el acto y sin recargar. «Quitar filtros» vacía también los campos.
- Dos sonidos no suenan a la vez. Un doble toque no repite la acción. Borrar pide confirmación o se puede deshacer.
- Un botón bloqueado explica por qué. Si algo no está disponible, se ofrece la alternativa («Avísame»), no un callejón.
- «Guardado» solo se dice cuando es verdad, y se quita al volver a escribir.
- Una reserva solo ofrece horas en las que el trabajo cabe entero.
- Cero errores en la consola y ningún enlace que solo pueda abrir Héctor.
- Si la misma información vive en dos sitios (web y reloj, guía y web), **comprobar que coinciden**.

## 2. Se usa bien en el móvil
- Probar en Android a 320, 360 y 412 px, **también tumbado**, y en ordenador a 1280 px. Héctor tiene un Poco X8 Pro; no tiene iPhone.
- Nada se sale, se tapa, se monta ni se corta, tampoco con la letra grande.
- Lo importante sale sin bajar: llamar, reservar, el precio, el aviso.
- En el móvil hay menú: las secciones no se esconden en el pie.
- El efecto al pasar por encima solo con ratón; alturas con `dvh`; márgenes para el borde del móvil; teclado adecuado en cada campo; el zoom nunca se bloquea.
- Zonas de toque de 44 px. Letra de 13 px como mínimo y de 16 px en los campos.
- Las galerías se pasan con el dedo. Teléfonos y WhatsApp se pueden pulsar.
- Nada salta al cargar: el hueco provisional mide lo mismo que el contenido.

## 3. Es bonita y con carácter
- Tiene una idea propia del negocio y no parece una plantilla de IA: `referencias/aspecto.md`.
- Solo fotos reales. Enseñar el producto, no describirlo.
- Todo lo que se pulsa responde al tocar: se encoge (`scale(.97)`, 160 ms) o cambia de color.
- Animar poco y con motivo: nunca lo que se usa muchas veces al día. Menos de 300 ms, salvo hojas y ventanas grandes. «Reducir movimiento» quita el movimiento, no los fundidos.
- Revisión automática de accesibilidad (axe) sin avisos, en claro y en oscuro.

## 4. Es honesta y vende
- Se entiende en cinco segundos qué es, para quién y qué hacer (`referencias/negocio.md`).
- Nada de prometer lo no probado, ni precios que incluyan algo que aún no existe. Sin urgencia falsa, reseñas inventadas ni cifras sin origen.
- Las demos dicen que lo son y llevan `noindex`.
- Datos del titular, aviso legal y privacidad completos antes de publicar. Lista entera en `referencias/negocio.md`. Lo legal y lo fiscal lo confirma un profesional.
- Letras y recursos servidos desde la propia web, sin pedirlos a Google.

## 5. Se entrega bien
- Pasar la lista de `referencias/seguridad-y-entrega.md`.
- Pasar las pruebas del proyecto antes y después, sobre **la misma variante que se publica**.
- Si un cambio propio rompe algo, decirlo. Una prueba que falla se investiga: puede fallar la prueba o el producto.
- Si hay modo sin conexión, comprobar que el móvil recibe la versión nueva.
- Lo que solo se ve en un móvil real (tacto, teclado, cámara, voz) se le pide a Héctor, con los pasos exactos.
- Contar qué se ha probado, qué no y qué falta de Héctor. Nunca manejar claves ni contraseñas.

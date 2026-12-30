# Pruebas para intentar romperlo

## Datos difíciles (creíbles, no letras al azar)
| Qué | Ejemplo |
|---|---|
| Nombre larguísimo | «Enciclopedia Universal Ilustrada Europeo-Americana, tomos I al LXX, encuadernación en piel» |
| Nombre mínimo | «Té» |
| Persona | «Maria Antònia Bennàssar-Llompart i Fernández de Villavicencio» |
| Enlace o correo largo dentro de un texto | una dirección de Wikipedia entera |
| Precio | vacío, 0,50 € y 12.345,50 € |
| Cantidades | 0, 1 y muchas («1 pieza», no «1 piezas») |
| Fotos | ninguna, una y el máximo |
| Sin resultados | buscar «zzzz» |
| Texto con saltos de línea y con `<img onerror>` | no se ejecuta y conserva las líneas |

## Situaciones
- «Atrás» con cada ventana, menú y paso abiertos, y escribiendo a medias.
- Recargar a mitad. Volver a abrir otro día.
- Móvil tumbado, letra grande (24 y 32 px de base), 320 px de ancho.
- Conexión lenta: ver qué salta. Sin caché. Medir el salto de contenido; objetivo, 0, también con avisos y botones que cambian de texto.
- **Internet lento, no solo sin internet:** si hay copia guardada, se abre a los pocos segundos y se actualiza por detrás.
- Recorrido entero con el teclado, zoom al 200 % y, si es importante, con TalkBack.
- Sin permiso de micrófono, ubicación o avisos.
- Doble toque rápido en guardar, pagar o reservar, y qué hay **debajo** cuando se cierra la ventana.
- La misma pantalla abierta en dos sitios: guardar en uno y luego en el otro.
- Salir por el menú con un formulario a medias y volver.
- Ampliar algo que ya está en el máximo, o repetir una acción ya hecha.
- Abrir varias apps de la misma dirección y luego quedarse sin conexión: cada una conserva su copia.
- El servidor contesta con error: no se guarda el error ni se dice «es una vista previa».
- Voz: frases sueltas y ruido que no son órdenes; y sin cobertura.
- Asistentes y buscadores: diez preguntas reales por idioma, con una urgencia.
- Domingos, festivos y horas ya pasadas.
- Navegador en otro idioma, si la usan extranjeros.

## Trampas que ya nos han engañado
- Buscar una palabra en el código no demuestra nada. **Usarlo.**
- Un servidor de pruebas antiguo sigue vivo y mezcla versiones: comprobar que se ha cerrado.
- Actuar antes de que la página esté lista hace fallar la prueba, no el producto.
- Una regla de estilo global puede anular la de una pantalla concreta: repasar todas.
- Un parche aplicado «sin quejarse» puede no haber cambiado nada: mirar la diferencia.
- Un cambio de aspecto puede esconder un botón cuando falta un dato (sin teléfono, sin foto): probar también sin él.
- Un enlace apuntado en una nota puede estar anticuado: abrirlo.
- Compilar una variante y arrancar otra da resultados falsos.
- Antes de cambiar un texto visible, buscar si alguna prueba de la web **ya publicada** lo espera: la publicación sale bien y el aviso llega después.
- Un banco de fotos que pide esperar se respeta: menos consultas, no más insistencia.

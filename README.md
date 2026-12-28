# De qué está hecho un medidor de nivel

Lista de materiales, hasta la materia prima, de un sensor HC-SR04 con ESP32, su PCB o protoboard, seis cables, dos resistencias, el estaño, el soldador y un panel solar de 6 W con cable.

Web: <https://streamcat-rep.github.io/medidor-bom/>

- `datos.js`: piezas, cantidades, masas, reparto por material y origen de cada dato.
- `recetas.js`: de qué se hace cada material, hasta el mineral, con cantidades por estequiometría (mínimo teórico).
- `index.html`: la página, con cálculo por cantidad, mermas, conexiones, balance de energía y descarga en CSV.

Muchas masas son estimaciones; cada fila indica si sale de un esquema, una fuente, un cálculo o un supuesto. Las fuentes están al final de la página. Tipografía: Hanken Grotesk (SIL Open Font License).

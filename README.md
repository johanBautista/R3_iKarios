# 📌 **README.md — Reloj Creativo (Extensión para Firefox)**

## 🕒 Reloj Creativo — Extensión Firefox basada en p5.js

Este proyecto es una extensión para Firefox que visualiza la hora de una forma completamente abstracta mediante una matriz gráfica generada con **p5.js**.
El reloj traduce **horas, minutos, segundos y día de la semana** en patrones de color dentro de una matriz 6×6 que se actualiza dinámicamente.

La extensión funciona como un **popup**, mostrando una animación constante y minimalista dentro de un lienzo reducido.

---

## 🎨 Concepto

El reto consistió en rediseñar por completo cómo representamos el tiempo.
La versión inicial del reloj trabajaba con símbolos, letras y formas difíciles de interpretar rápidamente.
Tras explorar muchas alternativas y bocetos, surgió la idea de utilizar una **matriz modular de 6×6**, donde:

* Cada columna representa un tipo de unidad de tiempo (horas, minutos, segundos…)
* Cada celda puede activarse con distintos colores
* El patrón general permite identificar la hora sin números

La idea final nació tras conversar con mi hija sobre cómo podríamos visualizar la hora “sin confundirnos”, lo cual llevó a una solución simple, limpia y fácilmente ampliable.

---

## 💡 Características principales

✔ Compatible con Firefox
✔ Implementado en **Manifest V3**
✔ Popup con canvas p5.js
✔ Matriz 6×6 que representa:

* Día de la semana
* Horas (sistema de 12 horas con indicador AM/PM)
* Minutos (decenas)
* Segundos (unidades)

✔ Matriz actualizada dinámicamente
✔ Interfaz compacta para uso dentro de un popup
✔ Código limpio y organizado
✔ CSS externo para estilización
✔ Preparado para añadir personalización de temas

---

## 📁 Estructura del proyecto

```
extension/
│ manifest.json
│ index.html
│ sketch.js
│ style.css
└─ libraries/
     p5.js
└─ icons/
     icon-16.png
     icon-48.png
     icon-128.png
```

---

## 🧰 Instalación — Cargar extensión en Firefox

### 1. Abrir el menú de extensiones

Escribe en la barra de direcciones:

```
about:debugging#/runtime/this-firefox
```

### 2. Cargar la extensión

Pulsa:

**“Cargar complemento temporal”**
y selecciona el archivo:

```
manifest.json
```

La extensión aparecerá inmediatamente en la barra superior y su popup mostrará el reloj.

---

## 🚀 Funcionamiento del reloj

### 🔸 **Horas**

Las horas del sistema de 12h se representan encendiendo columnas 2 y 3 desde la fila inferior hacia arriba.

### 🔸 **Minutos (decenas)**

La columna 4 representa decenas de minuto (10, 20, 30, 40, 50).

### 🔸 **Minutos (unidades)**

Columnas 5 y 6 representan unidades del minuto (0–9).

### 🔸 **Día de la semana**

La columna 1 muestra un marcador según el día actual (lunes–domingo).

### 🔸 **AM/PM**

Si es PM, se activa la celda (1,6) en color distintivo.

<img width="623" height="397" alt="Screenshot 2025-11-24 at 22 01 41" src="https://github.com/user-attachments/assets/45da6507-77e4-4281-a6f8-b6565bcb4a12" />

---

## 🧪 Desafíos técnicos

* Adaptación completa del reloj original a un sistema matricial más claro.
* Reformulación lógica de horas, minutos y segundos en coordenadas.
* Reducción del canvas para que encaje correctamente en un popup de extensión.
* Reemplazar CDNs por archivos locales (p5.js local), debido a restricciones de seguridad de Firefox.
* Manejo del refresco del tiempo sin loops infinitos.
* Diseño minimalista con CSS dentro de un entorno restringido.

---

## 🔮 Mejora futura (“Ir más allá”)

Una mejora propuesta es integrar información del **clima y la temperatura local** dentro del reloj.

### ¿Cómo funcionaría?

* Obtener ubicación del usuario mediante API interna del navegador.
* Consultar una API de clima como OpenWeather.
* Añadir una nueva columna o celda en la matriz para representar temperatura mediante color o intensidad.

### Documentación necesaria

* MDN WebExtensions – Permisos
* API `browser.geolocation`
* API OpenWeather
* Integración JSON en p5.js

---

## 📄 Licencia

MIT License (opcional — se puede añadir un archivo LICENSE).

---

## 🙌 Créditos

Agradecimientos a Inés Bautista Gletty
Proyecto desarrollado como parte del reto de creación de extensiones creativas.



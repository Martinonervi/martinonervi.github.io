---
title: "Fractales tortuga"
short: "fractales"
code: "#08"
area: sw
stars: 1
when: "1C 2025"
order: 25.12
course: "Paradigmas de Programación"
summary: "Generador de fractales en Clojure: a partir de unas pocas reglas de texto, arma miles de instrucciones y una tortuga virtual las sigue para dibujar plantas, copos de nieve y otras figuras en SVG."
wins: ["Una planta entera a partir de dos reglas", "Programación funcional, sin estado mutable", "De 1 a 6.263 símbolos en cinco pasos"]
problem: "Leer un archivo con la descripción de un sistema-L (un ángulo, una cadena inicial y reglas de reemplazo), aplicar las reglas tantas veces como se pida y dibujar el resultado en una imagen SVG. Todo con programación funcional."
solution: "Un programa en Clojure que encadena funciones: una lee el archivo, otra expande la cadena, otra la recorre como una tortuga que avanza y gira, y la última escribe el SVG. Ninguna modifica datos: cada una recibe un valor y devuelve otro nuevo."
stack: ["Clojure", "Leiningen", "SVG"]
team: ["Martino Nervi", "Francisco Serrano"]
---

## Cómo funciona

1. **Unas reglas escriben las instrucciones.** Se parte de un texto corto y se reemplazan sus letras una y otra vez, hasta que queda larguísimo. Esto se llama *sistema-L*, y lo ideó un biólogo, Aristid Lindenmayer, para modelar cómo crecen las plantas.
2. **Una tortuga las dibuja.** Es un cursor que lee el texto letra por letra: una le dice que avance, otra que gire, y va dejando una línea.
3. **El resultado es un fractal.** Como la misma regla se aplicó en todas partes, cada rama se parece a la planta entera.

## De dos reglas a una planta

La planta sale de un archivo de cuatro líneas: el ángulo, la cadena inicial y dos reglas.

```
25
X
X F+[[X]-X]-F[-FX]+X
F FF
```

En cada iteración, el programa reemplaza cada `X` y cada `F` por lo que dice su regla. Empieza con un solo símbolo y en cinco iteraciones llega a 6.263. Cambiando el archivo, el mismo programa dibuja un copo de nieve de Koch o la curva del dragón.

## Qué entiende la tortuga

| Símbolo | Acción |
|---|---|
| `F` `G` | Avanza dibujando |
| `f` `g` | Avanza sin dibujar |
| `+` `-` | Gira en un sentido o en el otro |
| `[` | Guarda su posición y su dirección |
| `]` | Vuelve a lo último que guardó |

Los corchetes hacen posibles las ramas: la tortuga recuerda dónde estaba, dibuja una rama y vuelve para seguir con la otra.

## Cómo está hecho

- **Funciones puras:** solo leer el archivo y guardar la imagen tocan algo externo. Todo lo demás depende únicamente de sus parámetros.
- **Una tortuga que no pisa sus datos:** su posición, su ángulo y la pila de lugares guardados no se modifican. Cada paso calcula los nuevos valores y se los pasa al siguiente, con `loop` y `recur`.
- **Iteraciones perezosas:** la expansión se describe como una secuencia infinita y Clojure calcula solo hasta la que se pide.
- **Líneas más largas:** los avances seguidos en la misma dirección se unen en una sola línea, así el SVG queda más liviano.

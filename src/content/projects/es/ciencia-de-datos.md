---
title: "Clasificación de sentimiento"
short: "ciencia de datos"
code: "#05"
area: data
stars: 1
when: "1C 2026"
order: 26.03
course: "Ciencia de Datos"
summary: "Clasificador de sentimiento de reseñas de Amazon en español, de modelos clásicos a un ensamble de transformers, en una competencia de Kaggle. Más un primer TP de análisis exploratorio, clasificación, regresión y clustering."
wins: ["F1-macro 0.739 en Kaggle", "Ensamble de tres transformers en español", "Análisis de 11 millones de viajes en taxi"]
problem: "Son dos trabajos separados. TP1: cuatro ejercicios con datos reales, para explorar, clasificar, predecir y agrupar. TP2: clasificar 51.000 reseñas de Amazon en español como negativas, neutras o positivas, en una competencia de Kaggle evaluada con F1-macro."
solution: "En el TP1, limpieza de 11 millones de viajes en taxi y modelos para predecir lluvia, estimar precios de Airbnb y agrupar canciones. En el TP2, un ensamble de tres transformers (BETO cased, XLM-RoBERTa y BETO Sentiment), después de probar Naive Bayes, Random Forest y XGBoost."
stack: ["Python", "scikit-learn", "XGBoost", "Hugging Face Transformers"]
repo: "https://github.com/Martinonervi/TA047R-1C2026-GRUPO12"
team: ["Martino Nervi", "Tomás Pérez D'Angelo", "Lucca Margiotta", "Juana Segura", "Felipe Fialayre"]
---

El trabajo principal es el TP2, el clasificador de sentimiento. El TP1 está al final.

## Los datos

Teníamos 51.000 reseñas ya clasificadas para entrenar los modelos, y otras 8.500 sin la respuesta. Para esas subíamos nuestras predicciones a Kaggle, que las comparaba con las respuestas correctas y nos daba el puntaje. Así se mide cómo le va al modelo con reseñas que nunca vio.

El puntaje era el **F1-macro**: se calcula qué tan bien le va al modelo en cada clase, de 0 a 1, y se promedian las tres por igual. Por eso no alcanzaba con acertar las fáciles: la neutra valía lo mismo que las otras, aunque tuviera menos ejemplos.

De las tres clases, la difícil es la neutra: tiene cerca de la mitad de ejemplos que las otras dos, mezcla valoraciones positivas y negativas, y es donde se concentran los errores.

## Los modelos

Empezamos por modelos clásicos y después pasamos a **BETO**, un modelo de lenguaje ya entrenado con textos en español. Lo ajustamos con las reseñas para que aprendiera a clasificarlas (*fine-tuning*).

Con cada modelo hicimos muchas pruebas, cambiando el preprocesamiento del texto y los hiperparámetros, y fuimos comparando los resultados. Estos son los mejores de cada uno:

| Modelo | F1 (validación) | Kaggle |
|---|---|---|
| Naive Bayes | 0.656 | 0.668 |
| Random Forest | 0.657 | 0.661 |
| XGBoost | 0.641 | 0.640 |
| BETO (fine-tuning) | 0.731 | 0.731 |
| **Ensamble** | 0.730 | **0.739** |

Para los modelos clásicos, el preprocesamiento fue clave: normalización, expansión de abreviaturas informales ("xq" → "porque") y stopwords que conservan las negaciones e intensificadores ("no", "nunca", "muy").

## El ensamble

Se llegó en tres etapas: un voting de modelos clásicos, un híbrido BETO + XGBoost y finalmente solo transformers. Combinar arquitecturas y corpus distintos (BETO, XLM-RoBERTa y un BETO ya ajustado para sentimiento) rindió más que juntar variantes del mismo modelo.

La mejora más grande vino de otro lado: **darle más peso a la clase neutra** en la función de pérdida, porque los modelos la fallaban mucho más que a las otras. También probamos cosas que no funcionaron, como traducir las reseñas al inglés y de vuelta para tener más datos, o sumar un cuarto modelo.

El ensamble fue el mejor en la competencia, pero en una aplicación real usaríamos BETO solo: saca casi el mismo puntaje (0.731 contra 0.739) y hay que correr un modelo en vez de tres para cada reseña.

## TP1: cuatro problemas con datos reales

Cada ejercicio usaba un dataset distinto y un tipo de problema distinto. En todos, buena parte del trabajo fue revisar y limpiar los datos antes de sacar conclusiones.

### Viajes en taxi de Nueva York (análisis exploratorio)

Más de 11 millones de viajes, del primer trimestre de 2025. Había viajes que terminaban antes de empezar, distancias en cero y montos negativos, que en su mayoría resultaron ser reembolsos. A un 20 % de las filas le faltaban datos: en vez de descartarlas, los estimamos a partir de las otras columnas con MICE. Los viajes imposibles los sacamos con límites de velocidad y con Isolation Forest.

Con los datos limpios respondimos preguntas concretas. Por ejemplo, el pico de demanda es entre las 18 y las 20, y los reembolsos se concentran en los viajes muy cortos o muy largos.

### Lluvia en Australia (clasificación)

Predecir si va a llover con datos del clima, como la humedad, la presión y el viento. Comparamos tres modelos:

| Modelo | Accuracy | Recall (lluvias detectadas) | Precisión |
|---|---|---|---|
| Árbol de decisión | 0.78 | 0.74 | 0.49 |
| **Random Forest** | 0.83 | 0.67 | 0.63 |
| XGBoost | 0.85 | 0.48 | 0.75 |

XGBoost es el que más acierta en total, pero se le escapa la mitad de las lluvias. Elegimos **Random Forest** porque detecta muchas más sin dar tantas falsas alarmas como el árbol, y no avisar una lluvia es el error más caro.

### Precios de Airbnb en Roma (regresión)

Predecir el precio por noche de un alojamiento. Una de las columnas era el ingreso anual estimado, que se calcula a partir del precio: usarla era darle la respuesta al modelo (*data leakage*), así que la sacamos aunque mejoraba los resultados.

El mejor fue XGBoost, con un error promedio de 45 dólares por noche, contra 56 de la regresión lineal (R² de 0.56 y 0.42). Funciona bien en los precios comunes y falla en los alojamientos de lujo, porque hay pocos ejemplos.

### Canciones de Spotify (clustering)

Agrupar 750 canciones según cómo suenan, con datos como la energía, el volumen o qué tan bailables son. A diferencia de los otros ejercicios, acá no hay una respuesta correcta para comparar: hay que encontrar los grupos y después entender qué significan.

Después de descartar seis canciones con datos inválidos, comprobamos que los datos tendieran a agruparse (con el coeficiente de Hopkins) y aplicamos K-means. Lo que mejor daba al principio era separar en dos grupos, canciones tranquilas y enérgicas, pero eso decía poco. Para encontrar algo más interesante probamos más de 30 combinaciones de variables, y la mejor resultó ser la más simple: cinco variables y cuatro grupos.

| Grupo | Canciones | Cómo suena |
|---|---|---|
| Pop bailable | 434 | Enérgico, con voz y poco acústico |
| Acústicas con voz | 216 | Tranquilas, como baladas o folk |
| Clásica o ambiental | 49 | Sin voz, muy acústica y de bajo volumen |
| Electrónica instrumental | 45 | Sin voz, pero con energía |

La separación no es perfecta (el coeficiente de Silhouette dio 0.41, donde 1 sería lo ideal), algo esperable en la música, donde los estilos se mezclan.

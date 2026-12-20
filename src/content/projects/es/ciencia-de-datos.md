---
title: "Clasificación de sentimiento"
short: "ciencia de datos"
code: "#05"
area: data
stars: 1
when: "1C 2026"
order: 26.03
course: "Ciencia de Datos"
summary: "Clasificador de sentimiento de reseñas de Amazon en español, de modelos clásicos a un ensamble de transformers, en una competencia de Kaggle."
wins: ["F1-macro 0.739 en Kaggle", "Ensamble de tres transformers", "NLP en español"]
problem: "Clasificar 51.000 reseñas de Amazon en español como negativas, neutras o positivas, evaluado con F1-macro en una competencia de Kaggle."
solution: "Un ensamble de BETO cased, XLM-RoBERTa y BETO Sentiment, después de probar Naive Bayes, Random Forest y XGBoost sobre TF-IDF."
mine: "Trabajo totalmente colaborativo: cada semana los cinco entrenábamos en paralelo el mismo modelo con distintas configuraciones e hiperparámetros, y entregábamos el mejor. También escribimos juntos el informe."
stack: ["Python", "scikit-learn", "XGBoost", "Hugging Face Transformers"]
repo: ""
team: ["Martino Nervi", "Tomás Pérez D'Angelo", "Lucca Margiotta", "Juana Segura", "Felipe Fialayre"]
---

## Los datos

51.000 reseñas para entrenar y 8.500 para la predicción final, con tres clases sin un desbalance grave. Lo difícil es la clase neutra: mezcla valoraciones positivas y negativas, y es donde se concentran los errores.

## Los modelos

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

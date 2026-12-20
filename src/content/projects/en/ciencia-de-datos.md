---
title: "Sentiment classification"
short: "data science"
code: "#05"
area: data
stars: 1
when: "1C 2026"
order: 26.03
course: "Data Science"
summary: "A sentiment classifier for Spanish Amazon reviews, from classic models to a transformer ensemble, in a Kaggle competition."
wins: ["0.739 macro-F1 on Kaggle", "Ensemble of three transformers", "NLP in Spanish"]
problem: "Classify 51,000 Spanish Amazon reviews as negative, neutral or positive, scored by macro-F1 in a Kaggle competition."
solution: "An ensemble of BETO cased, XLM-RoBERTa and BETO Sentiment, after trying Naive Bayes, Random Forest and XGBoost on TF-IDF."
mine: "Fully collaborative work: every week the five of us trained the same model in parallel with different settings and hyperparameters, and submitted the best one. We also wrote the report together."
stack: ["Python", "scikit-learn", "XGBoost", "Hugging Face Transformers"]
repo: ""
team: ["Martino Nervi", "Tomás Pérez D'Angelo", "Lucca Margiotta", "Juana Segura", "Felipe Fialayre"]
---

## The data

51,000 reviews for training and 8,500 for the final prediction, with three classes and no severe imbalance. The hard part is the neutral class: it mixes positive and negative opinions, and that's where most errors land.

## The models

| Model | F1 (validation) | Kaggle |
|---|---|---|
| Naive Bayes | 0.656 | 0.668 |
| Random Forest | 0.657 | 0.661 |
| XGBoost | 0.641 | 0.640 |
| BETO (fine-tuned) | 0.731 | 0.731 |
| **Ensemble** | 0.730 | **0.739** |

For the classic models, preprocessing was key: normalization, expanding informal abbreviations ("xq" → "porque") and stopword lists that keep negations and intensifiers ("no", "nunca", "muy").

## The ensemble

It came in three stages: a voting classifier of classic models, a BETO + XGBoost hybrid, and finally transformers only. Combining different architectures and pre-training corpora (BETO, XLM-RoBERTa and a BETO already tuned for sentiment) beat stacking variants of the same model.

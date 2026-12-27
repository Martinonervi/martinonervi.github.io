---
title: "Sentiment classification"
short: "data science"
code: "#05"
area: data
stars: 1
when: "1C 2026"
order: 26.03
course: "Data Science"
summary: "A sentiment classifier for Spanish Amazon reviews, from classic models to a transformer ensemble, in a Kaggle competition. Plus a first project on exploratory analysis, classification, regression and clustering."
wins: ["0.739 macro-F1 on Kaggle", "Ensemble of three transformers for Spanish", "Analysis of 11 million taxi trips"]
problem: "These are two separate assignments. TP1: four exercises on real data, covering exploration, classification, regression and clustering. TP2: classify 51,000 Spanish Amazon reviews as negative, neutral or positive, in a Kaggle competition scored by macro-F1."
solution: "In TP1, cleaning 11 million taxi trips and building models to predict rain, estimate Airbnb prices and group songs. In TP2, an ensemble of three transformers (BETO cased, XLM-RoBERTa and BETO Sentiment), after trying Naive Bayes, Random Forest and XGBoost."
stack: ["Python", "scikit-learn", "XGBoost", "Hugging Face Transformers"]
repo: "https://github.com/Martinonervi/TA047R-1C2026-GRUPO12"
team: ["Martino Nervi", "Tomás Pérez D'Angelo", "Lucca Margiotta", "Juana Segura", "Felipe Fialayre"]
---

The main piece is TP2, the sentiment classifier. TP1 is at the end.

## The data

We had 51,000 labeled reviews to train the models, and another 8,500 without the answer. For those, we uploaded our predictions to Kaggle, which compared them with the correct answers and gave us a score. That measures how the model does on reviews it has never seen.

The score was **macro F1**: you measure how well the model does on each class, from 0 to 1, and average the three equally. That's why getting the easy ones right wasn't enough: neutral counted as much as the others, even with fewer examples.

Of the three classes, the hard one is neutral: it has about half as many examples as the other two, it mixes positive and negative opinions, and that's where most errors land.

## The models

We started with classic models and then moved on to **BETO**, a language model already trained on Spanish text. We adjusted it with the reviews so it would learn to classify them (*fine-tuning*).

We ran many experiments with each model, changing the text preprocessing and the hyperparameters, and compared the results. These are the best ones for each:

| Model | F1 (validation) | Kaggle |
|---|---|---|
| Naive Bayes | 0.656 | 0.668 |
| Random Forest | 0.657 | 0.661 |
| XGBoost | 0.641 | 0.640 |
| BETO (fine-tuned) | 0.731 | 0.731 |
| **Ensemble** | 0.730 | **0.739** |

For the classic models, preprocessing was key: normalization, expanding informal abbreviations ("xq" → "porque") and stopword lists that keep negations and intensifiers ("no", "nunca", "muy").

## The ensemble

It came in three stages: a voting classifier of classic models, a BETO + XGBoost hybrid, and finally transformers only. Combining different architectures and pre-training corpora (BETO, XLM-RoBERTa and a BETO already tuned for sentiment) beat combining variants of the same model.

The biggest gain came from somewhere else: **giving the neutral class more weight** in the loss function, because the models got it wrong far more often than the others. We also tried things that didn't work, like translating the reviews to English and back to get more data, or adding a fourth model.

The ensemble did best in the competition, but in a real application we would use BETO alone: it scores almost the same (0.731 vs. 0.739) and only one model has to run for each review instead of three.

## TP1: four problems with real data

Each exercise had its own dataset and its own kind of problem. In all of them, a good part of the work was checking and cleaning the data before drawing conclusions.

### New York taxi trips (exploratory analysis)

More than 11 million trips from the first quarter of 2025. There were trips that ended before they started, distances of zero, and negative amounts, most of which turned out to be refunds. About 20% of the rows had missing values: instead of dropping them, we estimated those values from the other columns with MICE. We removed impossible trips with speed limits and Isolation Forest.

With clean data we answered specific questions. For example, demand peaks between 6 and 8 pm, and refunds are concentrated in very short or very long trips.

### Rain in Australia (classification)

Predicting whether it will rain from weather data such as humidity, pressure and wind. We compared three models:

| Model | Accuracy | Recall (rainy days caught) | Precision |
|---|---|---|---|
| Decision tree | 0.78 | 0.74 | 0.49 |
| **Random Forest** | 0.83 | 0.67 | 0.63 |
| XGBoost | 0.85 | 0.48 | 0.75 |

XGBoost is right most often overall, but it misses half of the rainy days. We chose **Random Forest** because it catches many more without raising as many false alarms as the tree, and missing a rainy day is the costlier mistake.

### Airbnb prices in Rome (regression)

Predicting the nightly price of a listing. One of the columns was the estimated yearly revenue, which is calculated from the price: using it meant handing the model the answer (*data leakage*), so we removed it even though it improved the results.

The best model was XGBoost, with an average error of 45 dollars per night, against 56 for linear regression (R² of 0.56 and 0.42). It works well for common prices and fails on luxury listings, because there are few examples of them.

### Spotify songs (clustering)

Grouping 750 songs by how they sound, using data such as energy, loudness or how danceable they are. Unlike the other exercises, there is no correct answer to compare against: you have to find the groups and then work out what they mean.

After dropping six songs with invalid data, we checked that the data tended to form groups (with the Hopkins statistic) and applied K-means. What scored best at first was splitting the songs in two, calm and energetic, but that didn't say much. To find something more interesting we tried more than 30 combinations of variables, and the best one turned out to be the simplest: five variables and four groups.

| Group | Songs | How it sounds |
|---|---|---|
| Danceable pop | 434 | Energetic, with vocals and not very acoustic |
| Acoustic with vocals | 216 | Calm, like ballads or folk |
| Classical or ambient | 49 | No vocals, very acoustic and quiet |
| Instrumental electronic | 45 | No vocals, but energetic |

The separation isn't perfect (the Silhouette score was 0.41, where 1 would be ideal), which is expected in music, where styles blend together.

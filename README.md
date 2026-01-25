### 📰 Fake News Detection – Arabic & English (NLP Project)
## 📌 Project Overview

This project focuses on fake news detection in Arabic and English using Transformer-based models deployed through a web application.

The system is composed of:

A Flask backend API for prediction

A React frontend for user interaction

Multiple NLP models, not all of them deployed

⚠️ Important:
Only AraBERT (Arabic) and BERT (English) are integrated into the web application.
Other models (FastText, mBERT, XLM-R) were used only for experimentation and comparison, not for deployment.

## 🎯 Objectives

Detect fake news in Arabic and English

Deploy language-specialized Transformer models

Compare classical and multilingual approaches

Build a clean end-to-end NLP pipeline

## 🧠 Models
# ✅ Models Deployed in the Web Application
🔹 AraBERT

Language: Arabic

Model ID: arabert_arabic

Used for Arabic fake news detection

High performance on Arabic text

 🔹 BERT (English)

Language: English

Model ID: bert_english

Used for English fake news detection

Strong contextual understanding

# 🧪 Models Used for Research & Comparison (Not Deployed)

These models were trained and evaluated offline to compare performance:

fasttext_ar

fasttext_en

mBERT

XLM-R

📌 They are not available in the web interface and not exposed via the API.

## 🏗️ Project Structure
backend/
│── app.py               # Flask API
│── models/              # Trained models (ignored in Git)
│── requirements.txt
│── README.md
│── .gitignore

frontend/
│── src/
│   └── App.js           # React interface

🚀 API Usage
Endpoint
POST /predict

Request Example
{
  "text": "اكتشف علماء نوعًا جديدًا من الديناصورات في المغرب.",
  "model": "arabert_arabic"
}

Response Example
{
  "prediction": "FAKE",
  "confidence": 77.8,
  "fake_probability": 0.78,
  "real_probability": 0.22,
  "model_used": "arabert_arabic"
}

▶️ Run the Backend
pip install -r requirements.txt
python app.py


Server runs on:

http://localhost:5000

🧪 API Test (PowerShell)
Invoke-RestMethod -Uri "http://localhost:5000/predict" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"text":"خبر عاجل عن اكتشاف علمي جديد.","model":"arabert_arabic"}'

## Team collaboration
Project developed in collaboration with:
### Hanae Baraka 
### Hasnae Nid-haddou 
### Doha Chaddoudi

from langdetect import detect, DetectorFactory
from transformers import BertTokenizer, BertForSequenceClassification
import torch
from flask import Flask, request, jsonify
from flask_cors import CORS
import os

print("🔥 Starting backend...")

DetectorFactory.seed = 0
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# -----------------------------
# Charger les modèles BERT locaux
# -----------------------------
models = {}

# Dossier contenant tes modèles
model_paths = {
    "bert_english": "models/bert_fake_news_En",  # modèle anglais
    "arabert_arabic": "models/arabert_fake_news_Ar"  # modèle arabe
}

for key, path in model_paths.items():
    if not os.path.exists(path):
        raise FileNotFoundError(f"Le modèle {key} n'existe pas dans le chemin: {path}")
    
    tokenizer = BertTokenizer.from_pretrained(path)
    model = BertForSequenceClassification.from_pretrained(path)
    model.to(device)
    model.eval()
    
    models[key] = {"tokenizer": tokenizer, "model": model}

print("✅ Models loaded successfully")
print("Available models:", models.keys())
print("Using device:", "GPU" if torch.cuda.is_available() else "CPU")
if torch.cuda.is_available():
    print(torch.cuda.get_device_name(0))

# -----------------------------
# Fonctions utilitaires
# -----------------------------
def detect_language(text):
    try:
        lang = detect(text)
        if lang == "en":
            return "english"
        elif lang == "ar":
            return "arabic"
        else:
            return "unsupported"
    except:
        return "error"

def predict(text, model_key):
    tokenizer = models[model_key]["tokenizer"]
    model = models[model_key]["model"]

    inputs = tokenizer(
        text,
        return_tensors="pt",
        truncation=True,
        padding=True,
        max_length=128
    ).to(device)

    with torch.no_grad():
        outputs = model(**inputs)
        probs = torch.softmax(outputs.logits, dim=1)

    fake_prob = probs[0][0].item()
    real_prob = probs[0][1].item()
    label = "FAKE" if fake_prob > real_prob else "REAL"
    confidence = max(fake_prob, real_prob) * 100

    return {
        "prediction": label,
        "confidence": round(confidence, 1),
        "fake_probability": round(fake_prob, 2),
        "real_probability": round(real_prob, 2)
    }

# -----------------------------
# Flask App
# -----------------------------
app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "API is running"

@app.route("/detect-language", methods=["POST"])
def detect_lang():
    data = request.get_json()
    text = data.get("text", "")
    if len(text.strip()) < 10:
        return jsonify({"error": "Text too short"}), 400
    return jsonify({"language": detect_language(text)})

@app.route("/predict", methods=["POST"])
def predict_api():
    data = request.get_json()
    text = data.get("text", "")
    model_key = data.get("model", "")

    if model_key not in models:
        return jsonify({"error": "Invalid model selected"}), 400

    result = predict(text, model_key)
    result["model_used"] = model_key
    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True, port=5000)

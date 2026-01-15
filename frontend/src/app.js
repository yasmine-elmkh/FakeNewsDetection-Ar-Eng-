import React, { useState } from 'react';
import { Send, AlertCircle, CheckCircle, Loader2, BarChart3, Clock, FileText } from 'lucide-react';

const FakeNewsDetector = () => {
  const [text, setText] = useState('');
  const [selectedModel, setSelectedModel] = useState('fasttext_en');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [detectedLang, setDetectedLang] = useState(null);

  // Détection de langue
  const detectLanguage = (txt) => {
    const arabicPattern = /[\u0600-\u06FF]/;
    return arabicPattern.test(txt) ? 'ar' : 'en';
  };

  // Simuler l'appel API au backend
  const analyzeText = async () => {
    if (!text.trim()) return;

    setLoading(true);
    const lang = detectLanguage(text);
    setDetectedLang(lang);

    // Simulation d'appel API (remplacer par votre vraie API)
    setTimeout(() => {
      const fakeProba = Math.random();
      const isFake = fakeProba > 0.5;
      
      const newResult = {
        prediction: isFake ? 'FAKE' : 'REAL',
        confidence: (isFake ? fakeProba : 1 - fakeProba) * 100,
        model: selectedModel,
        text: text.substring(0, 100) + (text.length > 100 ? '...' : ''),
        timestamp: new Date().toLocaleString('fr-FR'),
        detectedLanguage: lang
      };

      setResult(newResult);
      setHistory([newResult, ...history].slice(0, 5));
      setLoading(false);
    }, 1500);
  };

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setText(newText);
    
    if (newText.trim()) {
      const lang = detectLanguage(newText);
      setDetectedLang(lang);
    } else {
      setDetectedLang(null);
    }
  };

  const clearAll = () => {
    setText('');
    setResult(null);
    setDetectedLang(null);
  };

  const isModelDisabled = (model) => {
    if (!detectedLang) return false;
    if (model === 'fasttext_ar' && detectedLang === 'en') return true;
    if (model === 'fasttext_en' && detectedLang === 'ar') return true;
    return false;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <AlertCircle className="w-10 h-10 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-800">Détecteur de Fake News</h1>
          </div>
          <p className="text-gray-600">Analyseur multilingue AR/EN avec IA</p>
          {detectedLang && (
            <div className="mt-3 inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm">
              <span className="font-semibold">Langue détectée:</span>
              <span className="uppercase">{detectedLang}</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Panel principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Zone de saisie */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Texte à analyser
              </label>
              <textarea
                value={text}
                onChange={handleTextChange}
                placeholder="Entrez le texte de l'article ou de la nouvelle à vérifier..."
                className="w-full h-40 p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none"
                dir="auto"
              />
              <div className="flex items-center justify-between mt-3">
                <span className="text-sm text-gray-500">{text.length} caractères</span>
                {text && (
                  <button
                    onClick={clearAll}
                    className="text-sm text-red-500 hover:text-red-700 transition-colors"
                  >
                    Effacer tout
                  </button>
                )}
              </div>
            </div>

            {/* Sélection du modèle */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Modèle d'analyse
              </label>
              <div className="space-y-3">
                {[
                  { id: 'fasttext_en', name: 'FastText English', desc: 'Modèle optimisé pour l\'anglais' },
                  { id: 'fasttext_ar', name: 'FastText Arabic', desc: 'Modèle optimisé pour l\'arabe' },
                  { id: 'mbert', name: 'mBERT Multilingue', desc: 'Modèle multilingue avancé' }
                ].map((model) => {
                  const disabled = isModelDisabled(model.id);
                  return (
                    <div
                      key={model.id}
                      onClick={() => !disabled && setSelectedModel(model.id)}
                      className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        selectedModel === model.id
                          ? 'border-blue-500 bg-blue-50'
                          : disabled
                          ? 'border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          checked={selectedModel === model.id}
                          disabled={disabled}
                          onChange={() => !disabled && setSelectedModel(model.id)}
                          className="w-5 h-5"
                        />
                        <div>
                          <div className="font-semibold text-gray-800">{model.name}</div>
                          <div className="text-sm text-gray-500">{model.desc}</div>
                          {disabled && (
                            <div className="text-xs text-red-500 mt-1">Incompatible avec la langue détectée</div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bouton d'analyse */}
            <button
              onClick={analyzeText}
              disabled={!text.trim() || loading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  Analyse en cours...
                </>
              ) : (
                <>
                  <Send className="w-6 h-6" />
                  Analyser
                </>
              )}
            </button>

            {/* Résultat */}
            {result && (
              <div className={`rounded-2xl shadow-lg p-6 ${
                result.prediction === 'FAKE' 
                  ? 'bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-300' 
                  : 'bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300'
              }`}>
                <div className="flex items-center gap-3 mb-4">
                  {result.prediction === 'FAKE' ? (
                    <AlertCircle className="w-12 h-12 text-red-600" />
                  ) : (
                    <CheckCircle className="w-12 h-12 text-green-600" />
                  )}
                  <div>
                    <h3 className="text-2xl font-bold">
                      {result.prediction === 'FAKE' ? 'Article Suspect (FAKE)' : 'Article Fiable (REAL)'}
                    </h3>
                    <p className="text-sm text-gray-600">Modèle: {result.model.toUpperCase()}</p>
                  </div>
                </div>

                {/* Barre de confiance */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-gray-700">Niveau de confiance</span>
                    <span className="text-2xl font-bold">{result.confidence.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        result.prediction === 'FAKE' ? 'bg-red-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${result.confidence}%` }}
                    />
                  </div>
                </div>

                <div className="bg-white bg-opacity-50 rounded-lg p-4 text-sm text-gray-700">
                  <strong>Recommandation:</strong>
                  {result.prediction === 'FAKE' 
                    ? ' Vérifiez les sources et croisez les informations avant de partager ce contenu.'
                    : ' Ce contenu semble fiable, mais vérifiez toujours les sources primaires.'}
                </div>
              </div>
            )}
          </div>

          {/* Panel latéral */}
          <div className="space-y-6">
            {/* Statistiques */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-800">Statistiques</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm text-gray-700">Analyses totales</span>
                  <span className="font-bold text-blue-600">{history.length}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                  <span className="text-sm text-gray-700">Articles fiables</span>
                  <span className="font-bold text-green-600">
                    {history.filter(h => h.prediction === 'REAL').length}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                  <span className="text-sm text-gray-700">Articles suspects</span>
                  <span className="font-bold text-red-600">
                    {history.filter(h => h.prediction === 'FAKE').length}
                  </span>
                </div>
              </div>
            </div>

            {/* Historique */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-6 h-6 text-purple-600" />
                <h3 className="text-lg font-bold text-gray-800">Historique récent</h3>
              </div>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {history.length === 0 ? (
                  <p className="text-sm text-gray-500 text-center py-8">Aucune analyse effectuée</p>
                ) : (
                  history.map((item, idx) => (
                    <div key={idx} className="p-3 bg-gray-50 rounded-lg border-l-4" style={{
                      borderLeftColor: item.prediction === 'FAKE' ? '#ef4444' : '#10b981'
                    }}>
                      <div className="flex justify-between items-start mb-1">
                        <span className={`text-xs font-bold ${
                          item.prediction === 'FAKE' ? 'text-red-600' : 'text-green-600'
                        }`}>
                          {item.prediction}
                        </span>
                        <span className="text-xs text-gray-500">{item.confidence.toFixed(1)}%</span>
                      </div>
                      <p className="text-xs text-gray-700 mb-2 line-clamp-2">{item.text}</p>
                      <div className="flex justify-between items-center text-xs text-gray-500">
                        <span>{item.model}</span>
                        <span>{item.timestamp}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Informations */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
              <div className="flex items-center gap-2 mb-3">
                <FileText className="w-6 h-6" />
                <h3 className="text-lg font-bold">À propos</h3>
              </div>
              <p className="text-sm text-blue-100 leading-relaxed">
                Cette application utilise des modèles d'IA avancés (FastText et mBERT) pour analyser 
                la fiabilité des contenus en arabe et en anglais. La détection automatique de langue 
                optimise la précision des résultats.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FakeNewsDetector;
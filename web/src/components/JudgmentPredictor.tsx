'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function JudgmentPredictor() {
  const [caseData, setCaseData] = useState({
    caseType: '',
    facts: '',
    evidence: '',
    legalBasis: '',
  });
  const [prediction, setPrediction] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handlePredict = async () => {
    if (!caseData.facts || !caseData.caseType) {
      alert('Please fill in Case Type and Facts');
      return;
    }

    setIsAnalyzing(true);

    // Simulate prediction
    setTimeout(() => {
      setPrediction({
        outcome: 'Favorable',
        probability: 72,
        confidence: 'High',
        keyFactors: [
          'Strong precedent support (15 similar cases)',
          'Clear evidence chain',
          'Favorable jurisdiction history',
        ],
        risks: [
          'Opposing counsel may challenge witness credibility',
          'Recent policy changes in jurisdiction',
        ],
        recommendations: [
          'Strengthen witness testimonies with corroborating evidence',
          'Prepare counter-arguments for policy change implications',
          'Consider settlement if probability drops below 65%',
        ],
      });
      setIsAnalyzing(false);
    }, 2500);
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-gray-900 via-black to-gray-900 overflow-y-auto relative">
      {/* Granular blur background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-green-900/10 via-transparent to-transparent pointer-events-none"></div>
      <div className="absolute inset-0 backdrop-blur-3xl opacity-30 pointer-events-none"></div>
      
      {/* Header */}
      <div className="bg-black/50 backdrop-blur-xl border-b border-green-400/20 p-6 sticky top-0 z-10">
        <h2 className="text-2xl font-bold text-white">Judgment Predictor</h2>
        <p className="text-gray-400 text-sm mt-1">AI-powered outcome prediction and risk analysis</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Input Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur border-2 border-green-400/30 rounded-3xl p-8"
        >
          <h3 className="text-2xl font-bold text-green-400 mb-6">Case Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-white font-semibold mb-2">Case Type *</label>
              <select
                value={caseData.caseType}
                onChange={(e) => setCaseData({ ...caseData, caseType: e.target.value })}
                className="w-full bg-gray-900/80 border border-green-400/30 rounded-xl p-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400"
              >
                <option value="">Select case type...</option>
                <option value="civil">Civil</option>
                <option value="criminal">Criminal</option>
                <option value="constitutional">Constitutional</option>
                <option value="corporate">Corporate</option>
                <option value="family">Family</option>
              </select>
            </div>
            <div>
              <label className="block text-white font-semibold mb-2">Facts *</label>
              <textarea
                value={caseData.facts}
                onChange={(e) => setCaseData({ ...caseData, facts: e.target.value })}
                className="w-full bg-gray-900/80 border border-green-400/30 rounded-xl p-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
                rows={4}
                placeholder="Describe the case facts..."
              />
            </div>
            <div>
              <label className="block text-white font-semibold mb-2">Evidence</label>
              <textarea
                value={caseData.evidence}
                onChange={(e) => setCaseData({ ...caseData, evidence: e.target.value })}
                className="w-full bg-gray-900/80 border border-green-400/30 rounded-xl p-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
                rows={3}
                placeholder="List available evidence..."
              />
            </div>
            <div>
              <label className="block text-white font-semibold mb-2">Legal Basis</label>
              <textarea
                value={caseData.legalBasis}
                onChange={(e) => setCaseData({ ...caseData, legalBasis: e.target.value })}
                className="w-full bg-gray-900/80 border border-green-400/30 rounded-xl p-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
                rows={3}
                placeholder="Relevant laws and sections..."
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handlePredict}
              disabled={isAnalyzing}
              className="w-full bg-gradient-to-r from-green-400 to-green-600 text-black font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-green-400/50 transition-all disabled:opacity-50"
            >
              {isAnalyzing ? 'Analyzing...' : 'Predict Outcome'}
            </motion.button>
          </div>
        </motion.div>

        {/* Prediction Results */}
        {prediction && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            {/* Outcome Card */}
            <div className="bg-gradient-to-br from-green-900/40 to-gray-900/40 backdrop-blur-xl border-2 border-green-400/50 rounded-3xl p-8">
              <div className="text-center">
                <h3 className="text-3xl font-bold text-white mb-2">
                  Predicted Outcome: <span className="text-green-400">{prediction.outcome}</span>
                </h3>
                <div className="flex justify-center gap-8 mt-6">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-green-400">{prediction.probability}%</div>
                    <div className="text-gray-400 mt-2">Success Probability</div>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl font-bold text-blue-400">{prediction.confidence}</div>
                    <div className="text-gray-400 mt-2">Confidence Level</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Factors */}
            <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-xl border-2 border-green-400/30 rounded-3xl p-8">
              <h4 className="text-2xl font-bold text-green-400 mb-4">Key Success Factors</h4>
              <ul className="space-y-3">
                {prediction.keyFactors.map((factor: string, index: number) => (
                  <li key={index} className="flex items-start gap-3 text-gray-200">
                    <span className="text-green-400 text-xl mt-1">•</span>
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Risks */}
            <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-xl border-2 border-yellow-400/30 rounded-3xl p-8">
              <h4 className="text-2xl font-bold text-yellow-400 mb-4">Potential Risks</h4>
              <ul className="space-y-3">
                {prediction.risks.map((risk: string, index: number) => (
                  <li key={index} className="flex items-start gap-3 text-gray-200">
                    <span className="text-yellow-400 text-xl mt-1">!</span>
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recommendations */}
            <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-xl border-2 border-blue-400/30 rounded-3xl p-8">
              <h4 className="text-2xl font-bold text-blue-400 mb-4">Strategic Recommendations</h4>
              <ul className="space-y-3">
                {prediction.recommendations.map((rec: string, index: number) => (
                  <li key={index} className="flex items-start gap-3 text-gray-200">
                    <span className="text-blue-400 text-xl mt-1">→</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

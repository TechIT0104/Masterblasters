'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Sentence {
  english: string;
  hindi: string;
  id: string;
}

interface LLMResponse {
  answer: string;
  relevantCases?: string[];
  suggestions?: string[];
}

export default function NyayKaksh() {
  const [isListening, setIsListening] = useState(false);
  const [sentences, setSentences] = useState<Sentence[]>([]);
  const [interimText, setInterimText] = useState('');
  const [selectedSentence, setSelectedSentence] = useState<string | null>(null);
  const [searchResponse, setSearchResponse] = useState<LLMResponse | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string>('');
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize Speech Recognition
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = true;
        recognitionRef.current.interimResults = true;
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = async (event: any) => {
          let interim = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              const hindi = await translateToHindi(transcript);
              setSentences((prev) => [
                ...prev,
                { english: transcript, hindi, id: Date.now().toString() },
              ]);
              setInterimText('');
            } else {
              interim += transcript;
            }
          }
          setInterimText(interim);
        };

        recognitionRef.current.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setError(`Speech recognition error: ${event.error}`);
          setIsListening(false);
        };

        recognitionRef.current.onend = () => {
          if (isListening) {
            try {
              recognitionRef.current.start();
            } catch (e) {
              console.error('Failed to restart recognition:', e);
              setIsListening(false);
            }
          }
        };
      } else {
        setError('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [isListening]);

  const translateToHindi = async (text: string): Promise<string> => {
    try {
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|hi`
      );
      const data = await response.json();
      if (data.responseStatus === 200) {
        return data.responseData.translatedText;
      }
      return 'Translation unavailable';
    } catch (error) {
      console.error('Translation error:', error);
      return 'Translation error';
    }
  };

  const handleStartListening = () => {
    if (recognitionRef.current) {
      try {
        setError('');
        recognitionRef.current.start();
        setIsListening(true);
      } catch (e) {
        setError('Failed to start speech recognition. Make sure you have granted microphone permissions.');
      }
    } else {
      setError('Speech recognition is not available.');
    }
  };

  const handleStopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      setInterimText('');
    }
  };

  const handleClear = () => {
    setSentences([]);
    setInterimText('');
    setSearchResponse(null);
    setSelectedSentence(null);
    setError('');
  };

  const handleSentenceClick = async (sentence: Sentence) => {
    setSelectedSentence(sentence.id);
    setIsSearching(true);
    setSearchResponse(null);
    setError('');

    try {
      // Call Gemini API with the query
      const apiKey = 'AIzaSyBNVAihAXRobK-drPk410oGrJU6br8GHIg';

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are a legal assistant. Analyze this legal query and provide a structured response.

Legal query: "${sentence.english}"

Please provide:
1. A detailed legal analysis of the query
2. Relevant case references or precedents (if applicable)
3. Practical suggestions or recommendations

Format your response in a clear, professional manner.`
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          }
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Gemini API request failed: ${errorData.error?.message || 'Unknown error'}`);
      }

      const data = await response.json();
      const content = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
      
      // Parse the response and structure it
      const lines = content.split('\n').filter((line: string) => line.trim());
      
      // Extract sections from the response
      let answer = '';
      const relevantCases: string[] = [];
      const suggestions: string[] = [];
      
      let currentSection = 'answer';
      
      lines.forEach((line: string) => {
        const lowerLine = line.toLowerCase();
        if (lowerLine.includes('case') && (lowerLine.includes('reference') || lowerLine.includes('precedent'))) {
          currentSection = 'cases';
        } else if (lowerLine.includes('suggestion') || lowerLine.includes('recommendation')) {
          currentSection = 'suggestions';
        } else {
          if (currentSection === 'answer') {
            answer += line + '\n';
          } else if (currentSection === 'cases' && line.trim().match(/^[-•*\d]/)) {
            relevantCases.push(line.replace(/^[-•*\d.)\s]+/, '').trim());
          } else if (currentSection === 'suggestions' && line.trim().match(/^[-•*\d]/)) {
            suggestions.push(line.replace(/^[-•*\d.)\s]+/, '').trim());
          }
        }
      });

      setSearchResponse({
        answer: answer.trim() || content,
        relevantCases: relevantCases.length > 0 ? relevantCases : undefined,
        suggestions: suggestions.length > 0 ? suggestions : undefined
      });
    } catch (error) {
      console.error('Search error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setError(`Failed to fetch legal analysis: ${errorMessage}`);
      
      // Fallback response
      setSearchResponse({
        answer: `Analysis for: "${sentence.english}"\n\nTo get AI-powered legal analysis, please configure your Google Gemini API key.\n\nSteps:\n1. Get a free API key from: https://makersuite.google.com/app/apikey\n2. Create a .env.local file in the web directory\n3. Add: NEXT_PUBLIC_GEMINI_API_KEY=your-api-key-here\n4. Restart the development server`,
        relevantCases: ['API key required for case analysis'],
        suggestions: ['Configure Gemini API key to enable AI features']
      });
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      {/* Granular blur background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-green-900/10 via-transparent to-transparent pointer-events-none"></div>
      <div className="absolute inset-0 backdrop-blur-3xl opacity-30 pointer-events-none"></div>
      
      {/* Header */}
      <div className="bg-black/50 backdrop-blur-xl border-b border-green-400/20 p-6 relative z-10">
        <h2 className="text-2xl font-bold text-white">NyayKaksh - Speech Translator</h2>
        <p className="text-gray-400 text-sm mt-1">Real-time English to Hindi legal translation with AI analysis</p>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col lg:flex-row">
        {/* Left Panel - Translation */}
        <div className="flex-1 flex flex-col p-6 overflow-y-auto">
          {/* Controls */}
          <div className="flex gap-4 mb-6 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStartListening}
              disabled={isListening}
              className="flex-1 min-w-[150px] bg-gradient-to-r from-green-400 to-green-600 text-black font-bold py-3 px-6 rounded-xl disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isListening ? 'Listening...' : 'Start Listening'}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStopListening}
              disabled={!isListening}
              className="flex-1 min-w-[150px] bg-gradient-to-r from-red-500 to-red-600 text-white font-bold py-3 px-6 rounded-xl disabled:opacity-50 flex items-center justify-center gap-2"
            >
              Stop
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleClear}
              className="flex-1 min-w-[150px] bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2"
            >
              Clear
            </motion.button>
          </div>

          {/* Status */}
          <div
            className={`mb-6 p-4 rounded-xl text-center font-semibold backdrop-blur-sm ${
              isListening
                ? 'bg-green-900/40 border border-green-400 text-green-400'
                : 'bg-gray-800/60 border border-gray-700 text-gray-400'
            }`}
          >
            {isListening ? 'Listening... Speak now!' : 'Ready to listen'}
          </div>

          {/* Error Display */}
          {error && (
            <div className="mb-4 bg-red-900/20 border border-red-400/30 rounded-xl p-4 backdrop-blur-sm">
              <div className="text-red-400 font-semibold mb-2">Error</div>
              <div className="text-gray-300 text-sm">{error}</div>
            </div>
          )}

          {/* Interim Text */}
          <AnimatePresence>
            {interimText && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-4 bg-yellow-900/20 border border-yellow-400/30 rounded-xl p-4"
              >
                <div className="text-yellow-400 font-semibold mb-2">Listening...</div>
                <div className="text-gray-300 italic">{interimText}</div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Translations */}
          <div className="grid md:grid-cols-2 gap-4 flex-1">
            {/* English */}
            <div className="bg-gray-800/60 backdrop-blur-xl border border-green-400/20 rounded-xl p-4 overflow-y-auto">
              <h3 className="text-green-400 font-bold mb-4 text-lg">English Text</h3>
              <div className="space-y-2">
                {sentences.map((sentence) => (
                  <motion.div
                    key={sentence.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => handleSentenceClick(sentence)}
                    className={`p-3 rounded-lg cursor-pointer transition-all ${
                      selectedSentence === sentence.id
                        ? 'bg-green-400/20 border-2 border-green-400'
                        : 'bg-gray-900/60 hover:bg-gray-900/80 border border-gray-700'
                    }`}
                  >
                    <p className="text-gray-200">{sentence.english}</p>
                    <div className="text-xs text-gray-500 mt-1">Click for AI legal analysis</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Hindi */}
            <div className="bg-gray-800/60 backdrop-blur-xl border border-green-400/20 rounded-xl p-4 overflow-y-auto">
              <h3 className="text-green-400 font-bold mb-4 text-lg">Hindi Translation</h3>
              <div className="space-y-2">
                {sentences.map((sentence) => (
                  <motion.div
                    key={sentence.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-3 rounded-lg bg-gray-900/60 border border-gray-700"
                  >
                    <p className="text-gray-200">{sentence.hindi}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - AI Legal Analysis */}
        <div className="lg:w-96 border-l border-green-400/20 bg-gray-900/40 backdrop-blur-xl p-6 overflow-y-auto">
          <h3 className="text-green-400 font-bold mb-4 text-xl">AI Legal Analysis</h3>
          
          {isSearching && (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-400"></div>
              <span className="ml-3 text-gray-400">Analyzing query...</span>
            </div>
          )}

          {!isSearching && !searchResponse && (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-2">AI</div>
              <p>Click any English sentence to get AI-powered legal analysis</p>
            </div>
          )}

          {!isSearching && searchResponse && (
            <div className="space-y-4">
              {/* Main Answer */}
              <div className="bg-gray-800/60 backdrop-blur-sm border border-green-400/20 rounded-xl p-4">
                <h4 className="text-white font-semibold mb-3">Analysis</h4>
                <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                  {searchResponse.answer}
                </p>
              </div>

              {/* Relevant Cases */}
              {searchResponse.relevantCases && searchResponse.relevantCases.length > 0 && (
                <div className="bg-gray-800/60 backdrop-blur-sm border border-green-400/20 rounded-xl p-4">
                  <h4 className="text-white font-semibold mb-3">Relevant Cases</h4>
                  <ul className="space-y-2">
                    {searchResponse.relevantCases.map((caseRef, index) => (
                      <li key={index} className="text-gray-300 text-sm">
                        <span className="text-green-400 mr-2">•</span>
                        {caseRef}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Suggestions */}
              {searchResponse.suggestions && searchResponse.suggestions.length > 0 && (
                <div className="bg-gray-800/60 backdrop-blur-sm border border-green-400/20 rounded-xl p-4">
                  <h4 className="text-white font-semibold mb-3">Suggestions</h4>
                  <ul className="space-y-2">
                    {searchResponse.suggestions.map((suggestion, index) => (
                      <li key={index} className="text-gray-300 text-sm">
                        <span className="text-blue-400 mr-2">→</span>
                        {suggestion}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

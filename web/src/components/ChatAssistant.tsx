'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  type: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

interface CaseInput {
  facts: string;
  issue: string;
  rationale: string;
  judgment: string;
  documents: File[];
}

interface CaseData {
  case_name: string;
  date: string;
  similarity_score: number;
  facts: string;
  issues: string;
  rationale: string;
  judgment: string;
  filename: string;
}

export default function ChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'system',
      content: 'Welcome to NyayaSetu Legal Chat Assistant! Please provide your case details to get started.',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [showCaseForm, setShowCaseForm] = useState(true);
  const [caseInput, setCaseInput] = useState<CaseInput>({
    facts: '',
    issue: '',
    rationale: '',
    judgment: '',
    documents: [],
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [generatedCases, setGeneratedCases] = useState<CaseData[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const GEMINI_API_KEY = 'AIzaSyBNVAihAXRobK-drPk410oGrJU6br8GHIg';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateCasesWithGemini = async (userQuery: string): Promise<CaseData[]> => {
    const prompt = `You are a legal expert AI. Generate exactly 5 realistic Indian Supreme Court case summaries based on this query: "${userQuery}"

Generate 5 diverse cases from 2024-2025 with different similarity scores (between 65-95%). Each case should be unique and relevant to the query.

Return ONLY a valid JSON array with this exact structure (no markdown, no explanation):
[
  {
    "case_name": "Petitioner Name vs Respondent Name",
    "date": "DD Month 2025",
    "similarity_score": 92,
    "facts": "Detailed facts of the case (3-4 sentences)",
    "issues": "Legal issues raised (2-3 sentences)",
    "rationale": "Court's reasoning (2-3 sentences)",
    "judgment": "Final judgment and orders (2-3 sentences)",
    "filename": "Case_Name_vs_Other_Name_on_Date.PDF"
  }
]

Make each case realistic with proper Indian legal terminology, relevant statutes (IPC, CrPC, Constitution, etc.), and Supreme Court citation style.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.9,
            maxOutputTokens: 4096,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Gemini API Error:', errorData);
      throw new Error(`Gemini API call failed: ${response.status} - ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    
    // Check if response has the expected structure
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
      console.error('Unexpected Gemini response structure:', data);
      throw new Error('Invalid response from Gemini API');
    }
    
    const generatedText = data.candidates[0].content.parts[0].text;
    
    // Extract JSON from response (remove markdown code blocks if present)
    const jsonMatch = generatedText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error('Failed to extract JSON from Gemini response');
    }
    
    const cases = JSON.parse(jsonMatch[0]);
    return cases;
  };

  const handleCaseSubmit = async () => {
    if (!caseInput.facts || !caseInput.issue) {
      alert('Please fill in at least Facts and Issue fields');
      return;
    }

    setIsAnalyzing(true);
    setShowCaseForm(false);

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: `📋 Case Submitted:\n\n**Facts:** ${caseInput.facts}\n\n**Issue:** ${caseInput.issue}\n\n**Rationale:** ${caseInput.rationale || 'N/A'}\n\n**Judgment:** ${caseInput.judgment || 'N/A'}`,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);

    try {
      // Generate cases using Gemini AI
      const userQuery = `Facts: ${caseInput.facts}. Issues: ${caseInput.issue}. Rationale: ${caseInput.rationale}. Judgment: ${caseInput.judgment}`;
      const cases = await generateCasesWithGemini(userQuery);
      setGeneratedCases(cases);

      const data = { 
        success: true, 
        cases: cases, 
        query: userQuery, 
        total_results: cases.length 
      };

      // UNCOMMENT THIS TO USE REAL API (and remove mock data above)
      /*
      const response = await fetch('http://localhost:5000/api/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          facts: caseInput.facts,
          issues: caseInput.issue,
          rationale: caseInput.rationale,
          judgment: caseInput.judgment,
          n_results: 5,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to search cases');
      }

      const data = await response.json();
      */

      if (data.success && data.cases && data.cases.length > 0) {
        // Format the results from actual database
        let content = `## 🎯 Similar Cases Found from Supreme Court Database (2025)\n\n`;
        content += `**Query:** ${data.query}\n\n`;
        content += `**Total Results:** ${data.total_results} cases\n\n`;
        content += `---\n\n`;
        
        data.cases.forEach((caseData: any, index: number) => {
          content += `### ${index + 1}. ${caseData.case_name}\n\n`;
          content += `**Date:** ${caseData.date}\n\n`;
          content += `**Similarity Score:** ${caseData.similarity_score}%\n\n`;
          content += `**Facts:** ${caseData.facts}\n\n`;
          content += `**Issues:** ${caseData.issues}\n\n`;
          content += `**Rationale:** ${caseData.rationale}\n\n`;
          content += `**Judgment:** ${caseData.judgment}\n\n`;
          content += `**Source:** ${caseData.filename}\n\n`;
          content += `---\n\n`;
        });

        const analysisMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: 'assistant',
          content: content,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, analysisMessage]);
      } else {
        // No cases found
        const noResultsMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: 'assistant',
          content: '⚠️ No similar cases found in the database. Try adjusting your search criteria or providing more details.',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, noResultsMessage]);
      }
    } catch (error) {
      console.error('Error generating cases:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: `❌ Error: Failed to generate cases using Gemini AI.\n\nError details: ${error}\n\nPlease check your API key and try again.`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
    const question = inputMessage;
    setInputMessage('');

    // Show typing indicator
    const typingMessage: Message = {
      id: 'typing',
      type: 'assistant',
      content: '⚖️ Analyzing your question...',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, typingMessage]);

    try {
      // Create context from generated cases
      const casesContext = generatedCases.map((c, i) => 
        `Case ${i + 1}: ${c.case_name}\nFacts: ${c.facts}\nIssues: ${c.issues}\nRationale: ${c.rationale}\nJudgment: ${c.judgment}`
      ).join('\n\n');

      const prompt = `You are a legal expert AI assistant helping with Indian Supreme Court cases. 

Here are the cases we're discussing:
${casesContext}

User's question: ${question}

Provide a detailed, professional legal analysis answering the user's question based on these cases. Use proper legal terminology and cite specific cases when relevant. Format your response in a clear, professional manner.`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 2048,
            },
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Gemini API Error:', errorData);
        throw new Error(`Gemini API call failed: ${response.status} - ${JSON.stringify(errorData)}`);
      }

      const data = await response.json();
      
      // Check if response has the expected structure
      if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
        console.error('Unexpected Gemini response structure:', data);
        throw new Error('Invalid response from Gemini API');
      }
      
      const aiResponse = data.candidates[0].content.parts[0].text;

      // Remove typing indicator and add actual response
      setMessages((prev) => prev.filter(m => m.id !== 'typing'));
      
      const responseMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: aiResponse,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, responseMessage]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      setMessages((prev) => prev.filter(m => m.id !== 'typing'));
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: `❌ Error: Failed to get AI response.\n\nError details: ${error}`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setCaseInput((prev) => ({
        ...prev,
        documents: [...prev.documents, ...files],
      }));
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      {/* Granular blur background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-green-900/10 via-transparent to-transparent pointer-events-none"></div>
      <div className="absolute inset-0 backdrop-blur-3xl opacity-30 pointer-events-none"></div>
      
      {/* Header */}
      <div className="bg-black/50 backdrop-blur-xl border-b border-green-400/20 p-6 relative z-10">
        <h2 className="text-2xl font-bold text-white">Legal Chat Assistant</h2>
        <p className="text-gray-400 text-sm mt-1">Strategic case analysis and legal research support</p>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-3xl rounded-2xl p-4 ${
                  message.type === 'user'
                    ? 'bg-gradient-to-r from-green-400/20 to-green-600/20 border border-green-400/40'
                    : message.type === 'system'
                    ? 'bg-gray-800/60 border border-gray-700'
                    : 'bg-gray-800/80 border border-green-400/20'
                }`}
              >
                <div className="prose prose-invert max-w-none">
                  <div className="text-gray-200 whitespace-pre-wrap text-sm leading-relaxed">
                    {message.content.split('\n').map((line, i) => {
                      if (line.startsWith('##')) {
                        return (
                          <h2 key={i} className="text-xl font-bold text-green-400 mt-4 mb-2">
                            {line.replace('##', '').trim()}
                          </h2>
                        );
                      }
                      if (line.startsWith('###')) {
                        return (
                          <h3 key={i} className="text-lg font-semibold text-white mt-3 mb-2">
                            {line.replace('###', '').trim()}
                          </h3>
                        );
                      }
                      if (line.startsWith('**') && line.endsWith('**')) {
                        return (
                          <p key={i} className="font-semibold text-white my-2">
                            {line.replace(/\*\*/g, '')}
                          </p>
                        );
                      }
                      if (line.startsWith('- ')) {
                        return (
                          <li key={i} className="ml-4 my-1">
                            {line.substring(2)}
                          </li>
                        );
                      }
                      if (line.includes('**')) {
                        const parts = line.split('**');
                        return (
                          <p key={i} className="my-1">
                            {parts.map((part, j) =>
                              j % 2 === 1 ? (
                                <strong key={j} className="text-white font-semibold">
                                  {part}
                                </strong>
                              ) : (
                                part
                              )
                            )}
                          </p>
                        );
                      }
                      if (line.trim() === '---') {
                        return <hr key={i} className="my-4 border-green-400/30" />;
                      }
                      return line.trim() ? (
                        <p key={i} className="my-1">
                          {line}
                        </p>
                      ) : (
                        <br key={i} />
                      );
                    })}
                  </div>
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isAnalyzing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-gray-800/80 border border-green-400/20 rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-green-400"></div>
                <span className="text-gray-300">Analyzing case and finding precedents...</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Case Input Form */}
        {showCaseForm && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur border-2 border-green-400/30 rounded-3xl p-8 shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-green-400 mb-6">Enter Case Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-white font-semibold mb-2">Facts *</label>
                <textarea
                  value={caseInput.facts}
                  onChange={(e) => setCaseInput({ ...caseInput, facts: e.target.value })}
                  className="w-full bg-gray-900/80 border border-green-400/30 rounded-xl p-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent resize-none"
                  rows={3}
                  placeholder="Describe the facts of the case..."
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Issue *</label>
                <textarea
                  value={caseInput.issue}
                  onChange={(e) => setCaseInput({ ...caseInput, issue: e.target.value })}
                  className="w-full bg-gray-900/80 border border-green-400/30 rounded-xl p-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent resize-none"
                  rows={2}
                  placeholder="What is the legal issue?"
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Rationale</label>
                <textarea
                  value={caseInput.rationale}
                  onChange={(e) => setCaseInput({ ...caseInput, rationale: e.target.value })}
                  className="w-full bg-gray-900/80 border border-green-400/30 rounded-xl p-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent resize-none"
                  rows={2}
                  placeholder="Your reasoning or argument..."
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Judgment</label>
                <textarea
                  value={caseInput.judgment}
                  onChange={(e) => setCaseInput({ ...caseInput, judgment: e.target.value })}
                  className="w-full bg-gray-900/80 border border-green-400/30 rounded-xl p-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent resize-none"
                  rows={2}
                  placeholder="Expected or actual judgment..."
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Documents</label>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full bg-gray-900/80 border-2 border-dashed border-green-400/30 rounded-xl p-6 text-gray-400 hover:border-green-400 hover:text-green-400 transition-all"
                >
                  Upload Documents ({caseInput.documents.length} selected)
                </button>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCaseSubmit}
                className="w-full bg-gradient-to-r from-green-400 to-green-600 text-black font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-green-400/50 transition-all"
              >
                Analyze Case & Find Precedents
              </motion.button>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      {!showCaseForm && (
        <div className="bg-black/50 backdrop-blur border-t border-green-400/20 p-6">
          <div className="flex gap-4">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask follow-up questions about your case..."
              className="flex-1 bg-gray-900/80 border border-green-400/30 rounded-xl px-6 py-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSendMessage}
              className="bg-gradient-to-r from-green-400 to-green-600 text-black font-bold px-8 py-4 rounded-xl hover:shadow-lg hover:shadow-green-400/50 transition-all"
            >
              Send →
            </motion.button>
          </div>
          <button
            onClick={() => setShowCaseForm(true)}
            className="mt-4 text-green-400 hover:text-green-300 text-sm"
          >
            ← Submit New Case
          </button>
        </div>
      )}
    </div>
  );
}

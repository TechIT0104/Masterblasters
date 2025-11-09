'use client';

import { motion } from 'framer-motion';

interface LandingPageProps {
  onEnter: () => void;
}

export default function LandingPage({ onEnter }: LandingPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-gradient-to-br from-black via-green-900 to-black z-50 overflow-y-auto"
    >
      {/* Granular blur background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-900/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 backdrop-blur-3xl opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-8 py-12 text-center">
        {/* Logo/Title */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-7xl md:text-8xl font-bold text-white mb-6 font-poppins tracking-tight">
            Nyaya<span className="text-green-400">Setu</span>
          </h1>
          <div className="w-32 h-1 bg-green-400 mx-auto mb-8 rounded-full"></div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-2xl md:text-3xl text-green-100 mb-12 font-light font-poppins"
        >
          Your AI-Powered Legal Intelligence Bridge
        </motion.p>

        {/* About Section */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-black/40 backdrop-blur-xl border border-green-400/30 rounded-3xl p-10 mb-12 shadow-2xl"
        >
          <h2 className="text-3xl font-semibold text-green-400 mb-6 font-poppins">
            What is NyayaSetu?
          </h2>
          <div className="text-lg text-gray-200 leading-relaxed space-y-4 font-poppins">
            <p>
              NyayaSetu is an intelligent legal assistant that transforms how legal professionals 
              approach case research and strategy development.
            </p>
            <p>
              Using advanced AI and NLP, we analyze your case facts, find similar precedents, 
              and provide strategic insights to strengthen your legal position.
            </p>
          </div>
        </motion.div>

        {/* How to Use */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-black/40 backdrop-blur-xl border border-green-400/30 rounded-3xl p-10 mb-12 shadow-2xl"
        >
          <h2 className="text-3xl font-semibold text-green-400 mb-8 font-poppins">
            How to Use NyayaSetu
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-left">
            <div className="bg-green-900/20 backdrop-blur-sm rounded-2xl p-6 border border-green-400/20">
              <div className="text-4xl font-bold text-green-400 mb-4">01</div>
              <h3 className="text-xl font-semibold text-white mb-2 font-poppins">Input Your Case</h3>
              <p className="text-gray-300 font-poppins">
                Enter facts, issues, rationale, judgment, and upload relevant documents.
              </p>
            </div>
            <div className="bg-green-900/20 backdrop-blur-sm rounded-2xl p-6 border border-green-400/20">
              <div className="text-4xl font-bold text-green-400 mb-4">02</div>
              <h3 className="text-xl font-semibold text-white mb-2 font-poppins">AI Analysis</h3>
              <p className="text-gray-300 font-poppins">
                Our AI searches through thousands of precedents and finds similar cases.
              </p>
            </div>
            <div className="bg-green-900/20 backdrop-blur-sm rounded-2xl p-6 border border-green-400/20">
              <div className="text-4xl font-bold text-green-400 mb-4">03</div>
              <h3 className="text-xl font-semibold text-white mb-2 font-poppins">Strategic Insights</h3>
              <p className="text-gray-300 font-poppins">
                Get your strongest allies, threats, and untapped opportunities with probability scores.
              </p>
            </div>
            <div className="bg-green-900/20 backdrop-blur-sm rounded-2xl p-6 border border-green-400/20">
              <div className="text-4xl font-bold text-green-400 mb-4">04</div>
              <h3 className="text-xl font-semibold text-white mb-2 font-poppins">Additional Tools</h3>
              <p className="text-gray-300 font-poppins">
                Use Chat Assistant, Judgment Predictor, and NyayKaksh speech translator.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Key Features */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {['Case Similarity Search', 'Strategic Briefs', 'Outcome Prediction', 'Hindi-English Translation'].map((feature, index) => (
            <div
              key={index}
              className="bg-green-400/10 backdrop-blur-sm border border-green-400 text-green-400 px-6 py-3 rounded-full text-sm font-semibold font-poppins"
            >
              {feature}
            </div>
          ))}
        </motion.div>

        {/* Enter Button */}
        <motion.button
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onEnter}
          className="bg-gradient-to-r from-green-400 to-green-600 text-black text-xl font-bold px-16 py-5 rounded-full shadow-2xl hover:shadow-green-400/50 transition-all duration-300 font-poppins backdrop-blur-sm"
        >
          Enter NyayaSetu
        </motion.button>

        {/* Footer Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-12 text-gray-400 text-sm font-poppins"
        >
          Empowering legal professionals with AI-driven insights
        </motion.p>
      </div>
    </motion.div>
  );
}

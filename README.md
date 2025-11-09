# NyayaSetu - AI-Powered Legal Intelligence Platform

<div align="center">

![NyayaSetu Banner](https://img.shields.io/badge/NyayaSetu-Legal%20Intelligence-green?style=for-the-badge)
[![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-blue?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**Bridging Justice with Artificial Intelligence**

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Documentation](#-documentation) • [Contributing](#-contributing)

</div>

---

## 📖 About

**NyayaSetu** (Bridge to Justice) is an integrated AI-powered legal intelligence platform designed specifically for the Indian judicial system. It combines cutting-edge artificial intelligence with deep understanding of Indian legal procedures to assist legal professionals, law students, and citizens in navigating the complexities of law.

### 🎯 Mission
To democratize access to legal knowledge and make the Indian judicial system more accessible, efficient, and transparent through AI technology.

---

## ✨ Features

### 1. 💬 Legal Chat Assistant
AI-powered legal research and case analysis assistant.

- **Smart Case Analysis**: Input case facts, issues, and legal basis
- **AI Precedent Discovery**: Get 5 most relevant Supreme Court cases instantly
- **Similarity Scoring**: Cases ranked by relevance (65-95%)
- **Interactive Q&A**: Ask follow-up questions about cases
- **Gemini 2.0 Flash**: Powered by Google's latest AI model

**Use Case**: Research similar cases in minutes instead of hours.

### 2. ⚖️ Judgment Predictor
Predictive analytics for case outcomes.

- **Outcome Prediction**: Success probability analysis
- **Risk Assessment**: Identify potential threats
- **Key Factors**: Understand what influences your case
- **Strategic Recommendations**: AI-powered legal strategy
- **Confidence Scoring**: High/Medium/Low confidence levels

**Use Case**: Make data-driven decisions about litigation vs settlement.

### 3. 🎤 NyayKaksh (Speech Translator)
Real-time speech-to-text with AI legal analysis.

- **Speech Recognition**: English voice input
- **Hindi Translation**: Automatic bilingual transcription
- **AI Legal Analysis**: Click any sentence for instant analysis
- **Case Law Research**: Get relevant precedents on-the-fly
- **Accessibility**: Breaking language barriers in justice

**Use Case**: Record client interviews with automatic translation and legal insights.

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Modern web browser (Chrome/Edge recommended)
- Internet connection

### Installation

```bash
# Clone the repository
git clone https://github.com/TechIT0104/Masterblasters.git
cd Masterblasters

# Navigate to web directory
cd web

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local and add your Gemini API key

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
NyayaSetu/
├── web/                          # Next.js Frontend Application
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx         # Main entry point
│   │   │   ├── layout.tsx       # App layout with metadata
│   │   │   └── globals.css      # Global styles (Poppins font)
│   │   └── components/
│   │       ├── LandingPage.tsx      # Landing page
│   │       ├── MainApp.tsx          # Main app container
│   │       ├── Sidebar.tsx          # Navigation sidebar
│   │       ├── ChatAssistant.tsx    # Legal Chat feature
│   │       ├── JudgmentPredictor.tsx # Judgment prediction
│   │       └── NyayKaksh.tsx        # Speech translator
│   ├── public/              # Static assets
│   ├── package.json         # Dependencies
│   └── README.md           # Web app documentation
│
├── model/                   # AI/ML Backend (Future)
│   ├── api_server.py       # FastAPI backend
│   ├── setup_vector_db.py  # Vector database setup
│   └── requirements.txt    # Python dependencies
│
├── docs/                    # Documentation
│   ├── PRESENTATION_PROMPT.md    # 10-slide presentation guide
│   ├── NYAYKAKSH_INTEGRATION.md  # NyayKaksh integration docs
│   └── API_DOCUMENTATION.md      # API reference (future)
│
├── .gitignore
├── LICENSE
└── README.md               # This file
```

---

## 🎨 Design System

### Visual Identity
- **Primary Color**: Green (#10b981) - Justice, Growth, Hope
- **Secondary Color**: Black (#000000) - Professionalism, Authority
- **Accent Color**: White (#ffffff) - Clarity, Transparency
- **Font**: Poppins (Modern, Clean, Professional)

### UI/UX Principles
- ✅ Mobile-first responsive design
- ✅ Accessibility (WCAG 2.1 AA)
- ✅ Dark theme for reduced eye strain
- ✅ Smooth animations (Framer Motion)
- ✅ Intuitive navigation

---

## 🔧 Configuration

### Gemini API Setup (Free)

1. **Get API Key** (100% Free):
   - Visit: https://makersuite.google.com/app/apikey
   - Sign in with Google
   - Click "Create API Key"
   - Copy your key

2. **Configure Environment**:
   ```bash
   cd web
   cp .env.local.example .env.local
   ```

3. **Add API Key**:
   ```env
   NEXT_PUBLIC_GEMINI_API_KEY=your-api-key-here
   ```

4. **Restart Server**:
   ```bash
   npm run dev
   ```

### Speech Recognition Setup

- **Browser**: Chrome or Edge (Web Speech API support)
- **Permissions**: Allow microphone access
- **Language**: English (EN-US)

---

## 💻 Technology Stack

### Frontend
- **Framework**: Next.js 16.0.1 with React 19.2.0
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS 4.0
- **Animations**: Framer Motion 12.x
- **Build Tool**: Turbopack (Next.js 16)

### AI & APIs
- **AI Model**: Google Gemini 2.0 Flash Experimental
- **Speech**: Web Speech API (Browser-native)
- **Translation**: MyMemory Translation API (EN-HI)

### Backend (Future)
- **Framework**: FastAPI (Python)
- **Database**: ChromaDB (Vector storage)
- **ML**: scikit-learn, sentence-transformers

---

## 📚 How to Use

### 1. Legal Chat Assistant

**Workflow**:
```
1. Click "Legal Chat" in sidebar
2. Fill in case details:
   - Facts: "Police arrested without warrant"
   - Issues: "Article 22 violation"
3. Click "Analyze Case & Find Precedents"
4. Wait 5-7 seconds for AI processing
5. Review 5 relevant Supreme Court cases
6. Ask follow-up questions in chat
```

**Example Output**:
- ✅ 5 similar cases with 85-92% similarity
- ✅ Case names, dates, facts, issues, rationale
- ✅ Direct PDF links (future feature)
- ✅ Interactive Q&A about cases

### 2. Judgment Predictor

**Workflow**:
```
1. Click "Judgment Predictor" in sidebar
2. Select case type (Civil/Criminal/etc.)
3. Enter case facts and evidence
4. Click "Predict Outcome"
5. Review prediction results:
   - Success probability (72%)
   - Confidence level (High/Medium/Low)
   - Key success factors
   - Potential risks
   - Strategic recommendations
```

**Note**: Currently uses mock data for demonstration. Production version will use ML models.

### 3. NyayKaksh (Speech Translator)

**Workflow**:
```
1. Click "NyayKaksh" in sidebar
2. Click "Start Listening"
3. Speak in English (e.g., "Client arrested without warrant")
4. See real-time:
   - English transcription (left)
   - Hindi translation (right)
5. Click any English sentence
6. Get instant AI legal analysis:
   - Legal concepts explained
   - Relevant case laws
   - Constitutional provisions
   - Practical guidance
```

---

## 🎯 Use Cases

### For Lawyers
- ✅ Quick precedent research (8 hours → 5 minutes)
- ✅ Case outcome prediction for client counseling
- ✅ Client interview recording with translation
- ✅ Strategic brief generation
- ✅ Cost savings: ₹5,00,000/year → Free

### For Law Students
- ✅ Learn through real Supreme Court cases
- ✅ Understand legal reasoning and judgments
- ✅ Practice legal research skills
- ✅ Bilingual learning (English + Hindi)
- ✅ Free access to legal knowledge

### For Judges
- ✅ Quick reference verification
- ✅ Similar case lookup
- ✅ Precedent validation
- ✅ Time-saving during hearings

### For Citizens
- ✅ Understand legal rights
- ✅ Prepare before lawyer consultation
- ✅ Hindi language support
- ✅ Accessible legal information

---

## 🚧 Roadmap

### Phase 1: ✅ Core Features (Current)
- [x] Legal Chat Assistant
- [x] Judgment Predictor (UI)
- [x] NyayKaksh Speech Translator
- [x] Gemini AI Integration
- [x] Responsive UI/UX

### Phase 2: 🚀 AI Enhancement (Q1 2026)
- [ ] Real ML-based judgment prediction
- [ ] Supreme Court database integration
- [ ] High Court judgments support
- [ ] Document upload and analysis
- [ ] OCR for scanned judgments

### Phase 3: 📱 Platform Expansion (Q2 2026)
- [ ] Mobile apps (iOS/Android)
- [ ] User authentication
- [ ] Case management system
- [ ] Collaboration features
- [ ] API for third-party integration

### Phase 4: 🌐 Scale & Growth (Q3-Q4 2026)
- [ ] Multi-language support (10+ Indian languages)
- [ ] District court coverage
- [ ] Legal document templates
- [ ] Contract analysis
- [ ] Marketplace for legal services

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### Getting Started
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Write clean, documented code
- Test thoroughly before submitting
- Follow the existing code style
- Update documentation as needed

### Areas to Contribute
- 🐛 Bug fixes
- ✨ New features
- 📝 Documentation improvements
- 🎨 UI/UX enhancements
- 🧪 Test coverage
- 🌐 Translations

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Team

**Team Masterblasters**
- Developed for: Indian Legal System
- Purpose: Democratizing access to justice
- Contact: [Your Email]

---

## 🙏 Acknowledgments

- **Google Gemini**: For providing free AI API access
- **Supreme Court of India**: For public access to judgments
- **Legal Community**: For feedback and support
- **Open Source Community**: For amazing tools and libraries

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/TechIT0104/Masterblasters/issues)
- **Discussions**: [GitHub Discussions](https://github.com/TechIT0104/Masterblasters/discussions)
- **Email**: [Your Email]

---

## 🌟 Star Us!

If you find NyayaSetu helpful, please consider giving us a ⭐ on GitHub. It helps us reach more people who need accessible legal assistance!

---

<div align="center">

**Built with ❤️ for Equal Access to Justice**

</div>

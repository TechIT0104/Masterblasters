# NyayaSetu - AI-Powered Legal Intelligence Platform

## 🎯 Overview

NyayaSetu is a comprehensive legal intelligence platform that combines multiple AI-powered tools to assist legal professionals with case research, analysis, and strategy development.

## ✨ Features

### 1. **Legal Chat Assistant** 💬
- Input case details (Facts, Issue, Rationale, Judgment, Documents)
- Get strategic briefs with:
  - Top precedents supporting your case
  - Potential threats from opposing counsel
  - Untapped opportunities
  - Outcome probability analysis

### 2. **Judgment Predictor** ⚖️
- AI-powered outcome prediction
- Risk analysis and confidence scoring
- Strategic recommendations
- Key success factors identification

### 3. **NyayKaksh** 🎤
- Real-time English to Hindi translation
- Speech-to-text conversion
- Case search integration
- Legal terminology translation

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) with your browser to see the result.

## 🎨 Design Features

- **Font**: Poppins (Google Fonts)
- **Color Theme**: Black, Green, and White
- **Style**: Modern, vibrant, responsive design
- **Buttons**: Rounded edges for a smooth, professional look
- **Layout**: Sidebar navigation with multiple feature panels

## 📁 Project Structure

```
web/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main entry point
│   │   ├── layout.tsx         # App layout
│   │   └── globals.css        # Global styles
│   └── components/
│       ├── LandingPage.tsx    # Landing page with about info
│       ├── MainApp.tsx        # Main application container
│       ├── Sidebar.tsx        # Sidebar navigation
│       ├── ChatAssistant.tsx  # Legal chat feature
│       ├── JudgmentPredictor.tsx  # Judgment prediction
│       └── NyayKaksh.tsx      # Speech translator
└── package.json
```

## 📖 How to Use NyayaSetu

### Step 1: Landing Page
- Read about NyayaSetu's features
- Understand how the platform works
- Click "Enter NyayaSetu" to access the main application

### Step 2: Main Application
The sidebar provides access to three main features:

#### Legal Chat Assistant
1. Fill in case details (Facts, Issue, Rationale, Judgment, Documents)
2. Click "Analyze Case & Find Precedents"
3. Review the strategic brief with precedents, threats, and opportunities
4. Ask follow-up questions in the chat

#### Judgment Predictor
1. Select case type and enter details
2. Click "Predict Outcome"
3. Review success probability, risks, and recommendations

#### NyayKaksh
1. Click "Start Listening"
2. Speak in English
3. View real-time English text and Hindi translation
4. Click any English sentence to search for similar cases

## 🔧 Configuration

### NyayKaksh AI Analysis Setup

The NyayKaksh feature uses Google Gemini API (FREE) for legal analysis.

**Setup Steps:**

1. Get a FREE Gemini API key:
   - Visit: https://makersuite.google.com/app/apikey
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy your API key

2. Configure the environment:
   ```bash
   # Create .env.local file in the web directory
   cp .env.local.example .env.local
   ```

3. Edit `.env.local` and add your Gemini API key:
   ```
   NEXT_PUBLIC_GEMINI_API_KEY=your-actual-gemini-api-key-here
   ```

4. Restart the development server:
   ```bash
   npm run dev
   ```

**Why Gemini?**
- Completely FREE (no credit card required)
- Generous rate limits for development
- High-quality responses
- Easy to set up

### Speech Recognition

NyayKaksh uses the Web Speech API which requires:
- Chrome or Edge browser
- Microphone permissions
- Internet connection for best results

## 🌐 Key Technologies

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Speech Recognition**: Web Speech API
- **Translation**: MyMemory Translation API

## 🎬 Demo Scenario

**Use Case**: Client accused of property damage during protest (incidental, not intentional)

1. Input case details in Legal Chat Assistant
2. NyayaSetu finds similar precedents (e.g., State vs Rahim 2012)
3. Strategic brief shows 65% initial success probability
4. Follow recommendations to increase to 80%
5. Use Judgment Predictor for additional analysis
6. Use NyayKaksh during hearings for real-time translation

## 🛠️ Troubleshooting

### Port Already in Use
The app will automatically use port 3001 if 3000 is occupied.

### Backend Not Running
Make sure the backend server is running on port 3000 for case search to work.

### Speech Recognition Not Working
- Use Chrome or Edge browser
- Allow microphone permissions
- Check internet connection

## 📝 Future Enhancements

- Connect to actual AI backend for case analysis
- Implement document parsing and analysis
- Add user authentication and case management
- Integrate with legal databases
- Mobile app development
- Multi-language support beyond Hindi

---

**Built with ❤️ for Legal Professionals**

Empowering lawyers with AI-driven insights for better case outcomes.

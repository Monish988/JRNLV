# Aura

A minimal, editorial-inspired mood journal that uses sentiment analysis to help you track emotional patterns and triggers. Built with a focus on typography, 3D interactions, and privacy.

---

## Core Features

- **Mood Logging:** Simple, low-friction entry system using color-coded selectors and rich-text journaling.
- **Sentiment Analysis:** Real-time analysis of journal entries to identify underlying emotions and cognitive distortions.
- **Visual Insights:** Comprehensive dashboard for tracking emotional trends and activity correlations over time.
- **Coping Interventions:** Context-aware suggestions for grounding exercises and stress management.
- **Motion & 3D:** Immersive UI elements built with Three.js and Remotion for a fluid, tactile feel.

## Tech Stack

- **Frontend:** React 19, Vite, Three.js (React Three Fiber), Remotion
- **Data Viz:** Recharts
- **Intelligence:** Google Gemini (Generative AI SDK)
- **Backend/Auth:** Supabase (Postgres)

## Local Development

### Prerequisites
- Node.js (v18+)
- Supabase account and Google AI API Key

### Setup

1. **Clone & Install:**
   ```bash
   git clone https://github.com/your-username/aura-journal.git
   cd aura-journal
   npm install
   ```

2. **Environment Variables:**
   Create a `.env` file in the root with the following:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_GOOGLE_AI_API_KEY=your_google_ai_api_key
   ```

3. **Start Development Server:**
   ```bash
   npm run dev
   ```

## Architecture

Aura is designed as a local-first web application. Sentiment analysis is performed client-side using the Gemini SDK to keep latency low, while Supabase handles persistent storage and authentication. The UI uses a "Zero-G" design system, prioritizing spaciousness and subtle motion.

---

*“Your mind is a landscape. Aura is your map.”*

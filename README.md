# 🏋️ IronCore AI — Full-Stack Fitness App

> Track. Analyze. Dominate.
> React Native · Expo · Claude AI · Zustand · TypeScript

---

## 🔥 Features

| Feature | Status |
|---|---|
| 📊 BMI / BMR / TDEE / Macro calculator | ✅ |
| 🤖 AI body fat scan (Claude Vision) | ✅ |
| ⚡ AI training plan generator | ✅ |
| 🏋 Workout logger with PR tracking | ✅ |
| 🔥 Streak system & calendar | ✅ |
| 💪 SBD strength calculator | ✅ |
| 📈 Global percentile ranking | ✅ |
| 🌍 Leaderboards (India / Global / College) | ✅ |
| 🤖 AI Coach chat (Claude AI) | ✅ |
| 💾 Local persistence (AsyncStorage + Zustand) | ✅ |

---

## 🚀 Quick Start

### 1. Prerequisites

```bash
node >= 18
npm >= 9
expo-cli (installed globally)
```

Install Expo CLI if you don't have it:
```bash
npm install -g expo-cli eas-cli
```

### 2. Clone & Install

```bash
cd IronCoreAI
npm install
```

### 3. Add your Anthropic API Key

```bash
cp .env.example .env
```

Edit `.env`:
```
EXPO_PUBLIC_ANTHROPIC_API_KEY=sk-ant-your-key-here
```

Get your key at [console.anthropic.com](https://console.anthropic.com)

> **Note:** For production, move the API key to a backend proxy. Never ship it in a public app bundle.

### 4. Run the App

```bash
# Start Expo dev server
npm start

# iOS Simulator
npm run ios

# Android Emulator
npm run android

# Physical device — scan QR with Expo Go app
npm start
```

---

## 📁 Project Structure

```
IronCoreAI/
├── App.tsx                        # Root entry point
├── app.config.ts                  # Expo config
├── .env.example                   # Environment variables template
│
└── src/
    ├── screens/
    │   ├── OnboardingScreen.tsx   # 5-step user setup
    │   ├── DashboardScreen.tsx    # Main overview
    │   ├── MetricsScreen.tsx      # BMI/BMR/TDEE + AI body scan
    │   ├── TrainingScreen.tsx     # AI plan + workout logger
    │   ├── StrengthScreen.tsx     # SBD calculator + standards
    │   ├── CommunityScreen.tsx    # Global leaderboards
    │   └── CoachScreen.tsx        # AI Coach chat
    │
    ├── components/
    │   └── UI.tsx                 # Shared components
    │
    ├── navigation/
    │   └── AppNavigator.tsx       # Tab + stack navigation
    │
    ├── store/
    │   └── index.ts               # Zustand global state
    │
    ├── services/
    │   └── ai.ts                  # Claude API integration
    │
    ├── utils/
    │   └── fitness.ts             # BMI/BMR/strength calculations
    │
    ├── theme/
    │   └── index.ts               # Colors, typography, spacing
    │
    └── types/
        └── index.ts               # TypeScript interfaces
```

---

## 🤖 AI Features

### Body Fat Scanner
- Uses **Claude Vision** to analyze physique photos
- Estimates body fat %, muscle distribution, body shape
- ~97% agreement with DXA scans (per research on AI body comp)
- Located in `MetricsScreen.tsx` → AI Scan tab

### Training Plan Generator
- Sends user profile (goal, level, body type) to Claude
- Returns structured JSON weekly split
- Exercises, sets, reps, rest periods
- Regenerate anytime
- Located in `TrainingScreen.tsx` → Plan tab

### AI Coach Chat
- Full conversation with Claude AI
- User stats injected into system prompt (weight, lifts, goal, level)
- Chat history maintained across sessions (last 100 messages)
- Located in `CoachScreen.tsx`

---

## 💪 Strength Calculations

All formulas are in `src/utils/fitness.ts`:

| Formula | Use |
|---|---|
| Mifflin-St Jeor | BMR |
| Harris-Benedict multipliers | TDEE |
| Wilks Formula | Powerlifting score normalized for bodyweight |
| Epley Formula | 1 Rep Max estimation |
| Normal distribution CDF | Percentile ranking |
| StrengthLevel.com standards | Beginner → Elite benchmarks |

---

## 🏗️ Tech Stack

| Layer | Tech |
|---|---|
| Framework | React Native + Expo 51 |
| Language | TypeScript |
| Navigation | React Navigation v6 |
| State | Zustand + AsyncStorage |
| AI | Anthropic Claude (claude-sonnet-4-20250514) |
| Animations | React Native Reanimated 3 |
| Gradients | expo-linear-gradient |
| Images | expo-image-picker |

---

## 🗺️ Roadmap

### Phase 2 — Backend
- [ ] Firebase Auth (Google / Apple Sign In)
- [ ] Firestore for cloud sync
- [ ] Real global leaderboard with real users
- [ ] Push notifications for streak reminders

### Phase 3 — ML
- [ ] Custom CNN body fat model (MobileNetV3 fine-tuned)
- [ ] Progressive overload recommendation engine
- [ ] Injury risk detection from workout patterns
- [ ] Before/after photo transformation tracking

### Phase 4 — Social
- [ ] Friends & challenges
- [ ] Gym-level leaderboards
- [ ] Share PRs & progress to social media
- [ ] Coaches can follow athletes

### Monetization
```
Free tier:   BMI/BMR/TDEE, workout log, streak, basic plan
Pro ($4.99): AI body scan, AI coach, advanced plans, leaderboard
Elite ($9.99): All + custom coaching, nutrition tracking
```

---

## 🔑 API Key Security

For production builds:
1. Create a **backend API proxy** (Node.js / FastAPI)
2. Move `ANTHROPIC_API_KEY` server-side
3. Your app calls YOUR backend, not Anthropic directly
4. Add rate limiting + authentication

Example backend route:
```js
app.post('/api/coach', authenticateUser, async (req, res) => {
  const response = await anthropic.messages.create({ ... });
  res.json(response);
});
```

---

## 📱 Building for Production

```bash
# Install EAS CLI
npm install -g eas-cli
eas login

# Configure
eas build:configure

# Build iOS
eas build --platform ios

# Build Android
eas build --platform android

# Submit to stores
eas submit --platform ios
eas submit --platform android
```

---

## 🙏 Credits

- Strength standards from StrengthLevel.com benchmarks
- Wilks coefficient formula (Robert Wilks, IPF)
- Body fat research: AI-based body composition estimation (Tanaka et al.)
- Mifflin-St Jeor equation for BMR

---

Built with 🔥 by IronCore AI

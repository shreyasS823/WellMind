# WellMind

An AI-powered mobile mental wellness application designed to support students through daily emotional check-ins, mood tracking and personalised AI-based wellness insights.

## About WellMind

WellMind addresses the growing problem of student stress and the limited access to immediate mental wellness support on campuses. The purpose of WellMind is to provide students with a private, safe space to reflect on their day and manage their emotions. The application combines voice-based check-ins, AI analysis, manual mood tracking, and an AI conversational companion to offer a holistic approach to self-care. WellMind is designed as a supportive wellness tool and is not a replacement for professional mental-health care.

## Problem Statement

Student mental wellness is a critical issue motivated by intense academic pressure, stress, and anxiety. Many students experience difficulty expressing emotions and lack the tools for continuous self-monitoring. Compounding these challenges is the difficulty of accessing immediate, private support when feeling overwhelmed or isolated.

## Our Solution

WellMind addresses these challenges through:

1. Voice-based emotional check-ins
2. Speech-to-text processing
3. AI wellness analysis
4. Personalised wellness insights
5. Structured mood logging
6. AI conversational companion
7. User profile and authentication
8. Community wellness experience
9. Alert/distress detection capabilities for sensitive keywords

## Key Features

### User Authentication

* Registration
* Login
* JWT authentication
* Password hashing
* Logout
* Persistent user session

### AI Voice Check-In

* Voice recording through the mobile microphone
* `.m4a` audio recording
* Audio upload to backend
* OpenAI Whisper speech-to-text transcription
* Google Gemini wellness analysis
* Dynamic wellness report containing:
  * summary
  * mood
  * stress
  * energy
  * confidence
  * observations
  * suggestions
* Saving check-in results to PostgreSQL

### Mood Tracking

* Manual mood selection
* Mood score
* Journal notes
* Sleep hours
* Trigger selection
* Persistent database storage
* Mood history and average-score API support

### AI Chat Companion

* Conversation sessions
* Message persistence
* AI-assisted responses
* Distress keyword detection
* Alert creation when configured distress conditions are detected

### Community

* Anonymous wellness story feed
* Emotion and department categorisation
* Community interaction interface

### Profile

* User information
* Account information
* Logout functionality

## User Flow

Registration/Login
→ Home
→ Start Check-In
→ Select Voice Check-In
→ Record Voice
→ Speech-to-Text
→ AI Wellness Analysis
→ Wellness Report
→ Save Check-In

Additional Flows:
* Manual Mood Logging
* AI Chat
* Community
* Profile

## Technology Stack

| Component | Technology |
|---|---|
| **Frontend** | React Native, Expo SDK, React Navigation, Axios, AsyncStorage, Expo AV, Expo Camera |
| **Backend** | Node.js, Express.js, PostgreSQL, bcryptjs, JSON Web Tokens (JWT), Multer |
| **AI / ML** | OpenAI Whisper, Google Gemini |

## System Architecture

Mobile Application
↓
REST API
↓
Express.js Backend
↓
AI Services + PostgreSQL

* **React Native frontend:** Provides the mobile user interface for recording audio, viewing reports, and interacting with features.
* **Express backend:** Serves as the central API, securely routing requests, handling file uploads, and connecting to external AI services.
* **PostgreSQL database:** Persistently stores user profiles, mood logs, chat history, and generated check-in analyses.
* **OpenAI Whisper:** Processes uploaded `.m4a` audio files to generate accurate speech-to-text transcriptions.
* **Google Gemini:** Analyzes the transcribed text to generate structured, personalised wellness reports.
* **JWT authentication:** Secures API routes and manages active user sessions.

## Database

PostgreSQL is utilized with the following main entities actually used:

* User
* User Type
* Mood Log
* Mood Type
* Trigger Type
* Conversation Session
* Message
* Check-In
* Alert
* AI Configuration

Users maintain a one-to-many relationship with their Mood Logs, Conversation Sessions, Check-Ins, and Alerts. Conversation Sessions group multiple Messages together. All data interacts securely and exclusively through authenticated user IDs.

## Authentication & Security

* bcrypt password hashing secures stored user passwords
* JWT-based authentication validates user sessions
* protected API endpoints prevent unauthorized access
* authorization header is strictly required to pass tokens
* token persistence using AsyncStorage keeps users securely logged in across app restarts
* environment variables for API credentials keep sensitive keys out of the codebase

Sensitive credentials are stored in environment variables and are not included in the repository.

## API Endpoints

| Method | Endpoint |
|---|---|
| GET | /health |
| POST | /api/auth/register |
| POST | /api/auth/login |
| POST | /api/mood |
| POST | /api/mood/check-in |
| GET | /api/mood/history |
| GET | /api/mood/average |
| POST | /api/conversation/sessions |
| POST | /api/conversation/messages |
| GET | /api/conversation/sessions/:id |
| POST | /api/ai/transcribe |
| POST | /api/ai/analyze |

## Project Structure

```text
WellMind/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── screens/
│   │   ├── navigation/
│   │   └── services/
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── config/
│   └── package.json
├── database/
│   └── schema.sql
└── README.md
```

## Installation & Setup

### Prerequisites

* Node.js
* npm
* PostgreSQL
* Expo/Expo Go

### Clone

```bash
git clone https://github.com/shreyasS823/WellMind.git
```

### Backend

1. Navigate to the backend directory: `cd backend`
2. Install dependencies: `npm install`
3. Configure `.env` with your variables (see below).
4. Start the backend: `npm start`

### Frontend

1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Configure the API base URL if necessary (in `frontend/src/services/api.js`).
4. Start Expo: `npx expo start`

### Environment Variables

Create a `.env` file in the `backend/` directory. Real credentials must never be committed.

```env
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_api_key
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
AI_TRANSCRIPTION_MODE=real
AI_ANALYSIS_MODE=real
```

## Future Enhancements

* Complete video-based AI check-in analysis
* Facial-expression analysis
* Live alert dashboard
* Community story backend integration
* Dynamic home dashboard analytics
* Advanced mood history visualisation
* Content/resource recommendation system
* Behavioural risk analytics
* Institution/staff portal
* Push notifications
* Additional wellness resources

## Team

### Team Mind Bloom

* Shreyas S — Project Lead / Full Stack Implementation, AI Integration, and Core Logic
* Venkata Sai Thanooja — Alert and Escalation System
* Venkata Thanmai — Frontend and Content Library
* Kusuma Boga — Profile, Navigation and API Integration

## Project Status

WellMind is an AI-powered student mental wellness application developed as a team project. The current implementation integrates mobile frontend screens, REST APIs, PostgreSQL persistence, authentication, voice processing, AI wellness analysis, mood tracking and conversational functionality.

## Disclaimer

WellMind is intended to provide general wellness support and self-reflection tools. It is not a replacement for a qualified mental-health professional or emergency service.
# AI-Integrated Resume Analyzer

A smart web-based application designed to help job seekers evaluate and improve their resumes using AI-powered analysis.

## Features

- **AI-Powered Analysis**: Analyze resumes using Google's Gemini AI for comprehensive feedback
- **Smart Scoring**: Get objective scores (0-100) based on structure, content quality, and ATS compatibility
- **Job Matching**: Upload job descriptions to see how well your resume aligns with specific positions
- **Interactive Chat**: Ask questions and get personalized guidance from the AI advisor
- **History Tracking**: Keep track of all your analyses stored in localStorage
- **File Support**: Upload resumes in PDF or DOCX format
- **Authentication**: Secure user authentication with email confirmation and onboarding

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, TailwindCSS
- **UI Components**: shadcn/ui, Radix UI
- **AI**: Gemini AI (Google Generative AI)
- **Backend**: Hono RPC, Next.js API Routes
- **Authentication**: Supabase Auth
- **File Processing**: pdf-parse, mammoth
- **State Management**: React Hooks, localStorage
- **Form Handling**: React Hook Form + Zod
- **Animations**: Motion (Framer Motion fork)

## Getting Started

### Prerequisites

- Node.js 20+ and pnpm
- Supabase account and project
- Google AI API key (for Gemini)

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd resume-app
```

2. Install dependencies:

```bash
pnpm install
```

3. Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
SUPABASE_URL=your_supabase_project_url
SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key

# Google Generative AI (Gemini)
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key

# Optional
VERCEL_URL=http://localhost:3000
```

4. Run the development server:

```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   ├── api/              # API routes (Hono)
│   ├── auth/             # Authentication pages
│   ├── dashboard/        # Protected dashboard with analyzer
│   ├── login/            # Login page
│   ├── register/         # Registration page
│   ├── onboarding/       # User onboarding
│   └── page.tsx          # Public landing page
├── components/
│   ├── analysis-chat.tsx              # Chat interface for AI guidance
│   ├── analysis-results.tsx           # Display analysis results
│   ├── analysis-sidebar-content.tsx   # Sidebar with history
│   ├── app-sidebar.tsx                # Main sidebar component
│   ├── resume-upload.tsx              # File upload component
│   └── ui/                            # shadcn/ui components
├── hooks/
│   └── use-analysis-history.ts        # localStorage hook
├── lib/
│   ├── ai/
│   │   └── index.ts                   # Gemini AI integration
│   ├── hono/
│   │   └── index.ts                   # Hono API setup
│   ├── supabase/                      # Supabase clients and middleware
│   ├── resume-parser.ts               # PDF/DOCX processing
│   └── utils.ts
├── types/
│   └── resume.ts                      # TypeScript types
└── middleware.ts                      # Auth middleware
```

## How It Works

### 1. Landing Page

- Public homepage showcasing features
- Call-to-action buttons for sign up/login

### 2. Authentication

- Register with email and password
- Email confirmation required
- Onboarding flow with profile setup

### 3. Dashboard

- Upload resume (PDF or DOCX)
- Optional: Add job description for targeted analysis
- AI analyzes and provides:
  - Overall score (0-100)
  - Strengths
  - Weaknesses
  - Actionable recommendations

### 4. Chat Interface

- Ask follow-up questions
- Get personalized career advice
- Streaming AI responses

### 5. History

- View past analyses in sidebar
- Resume chats for each analysis
- Delete old analyses

## API Routes

### POST /api/analyze

Analyzes a resume and returns feedback.

**Request:**

```json
{
  "resume_text": "string",
  "job_description": "string (optional)"
}
```

**Response:**

```json
{
  "id": "string",
  "resume_text": "string",
  "job_description": "string",
  "score": 85,
  "strengths": ["..."],
  "weaknesses": ["..."],
  "recommendations": ["..."],
  "created_at": "2024-01-01T00:00:00.000Z"
}
```

### POST /api/chat

Streams AI responses for resume guidance.

**Request:**

```json
{
  "messages": [{ "role": "user", "content": "..." }],
  "context": "Analysis context"
}
```

**Response:** Streaming text response

## Environment Variables

| Variable                               | Description                            | Required |
| -------------------------------------- | -------------------------------------- | -------- |
| `SUPABASE_URL`                         | Your Supabase project URL              | Yes      |
| `SUPABASE_PUBLISHABLE_KEY`             | Supabase anonymous key                 | Yes      |
| `NEXT_PUBLIC_SUPABASE_URL`             | Public Supabase URL                    | Yes      |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public Supabase key                    | Yes      |
| `GOOGLE_GENERATIVE_AI_API_KEY`         | Gemini AI API key                      | Yes      |
| `VERCEL_URL`                           | Deployment URL (defaults to localhost) | No       |

## Getting API Keys

### Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key to your `.env.local` file

### Supabase

1. Create a project at [Supabase](https://supabase.com)
2. Go to Project Settings > API
3. Copy the Project URL and anon/public key

## Development

```bash
# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Lint code
pnpm lint

# Format code
pnpm format
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

## Credits

Built with:

- Next.js
- Gemini AI
- Supabase
- shadcn/ui


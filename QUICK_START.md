# Quick Start Guide - Resume Analyzer

## 🚀 Get Started in 3 Minutes

### Step 1: Set Up Environment Variables

Create a `.env.local` file in the project root:

```bash
# Copy these and fill in your values
SUPABASE_URL=your_supabase_url
SUPABASE_PUBLISHABLE_KEY=your_supabase_key
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_key

# Get this from: https://makersuite.google.com/app/apikey
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key

VERCEL_URL=http://localhost:3000
```

### Step 2: Get Your Gemini API Key

1. Open https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and paste it in `.env.local`

### Step 3: Run the App

```bash
# Start the development server
pnpm dev
```

### Step 4: Test It Out

1. Open http://localhost:3000
2. Click "Get Started" or "Sign In"
3. Register a new account
4. Check your email and confirm
5. Complete onboarding
6. Upload a sample resume (PDF or DOCX)
7. Watch the AI analyze it!

## 📝 Sample Test Resume

Don't have a resume handy? Create a simple test file:

**test-resume.txt** (save as PDF):

```
John Doe
Software Engineer
john.doe@email.com | (555) 123-4567

EXPERIENCE
Senior Software Engineer at Tech Corp (2020-Present)
- Developed web applications using React and Node.js
- Led team of 5 engineers
- Increased performance by 40%

EDUCATION
Bachelor of Science in Computer Science
University of Technology, 2019

SKILLS
JavaScript, TypeScript, React, Node.js, Python, AWS
```

## 🎯 What to Try

1. **Basic Analysis**: Upload without job description
2. **Targeted Analysis**: Add a job description to see alignment
3. **Chat Feature**: Click "Chat with AI" and ask:
   - "How can I improve my resume?"
   - "What skills should I highlight more?"
   - "Is my resume ATS-friendly?"
4. **History**: Upload another resume and switch between them using the sidebar

## ❓ Common Issues

### "Failed to analyze" error?

- Check your Gemini API key is correct
- Make sure you have API quota available
- Try again in a few seconds

### File won't upload?

- Only PDF and DOCX files are supported
- Check file isn't corrupted
- Try a different file

### Can't see dashboard?

- Make sure you've confirmed your email
- Check you completed onboarding
- Try logging out and back in

## 🎉 You're Ready!

The resume analyzer is now running. Start uploading resumes and get instant AI-powered feedback!

Need help? Check:

- `README.md` - Full documentation
- `IMPLEMENTATION_SUMMARY.md` - Technical details
- `.cursorrules` - Project conventions


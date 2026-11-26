# AI Resume Enhancement Assistant (AI Resume Pro)

A modern, full-stack, AI-powered platform designed to help students, freshers, and job seekers analyse, improve, and professionally format their resumes using Generative AI.

---

## 🚀 Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Lucide React Icons
- **Backend**: Python 3.10+, FastAPI, Uvicorn
- **Database**: MongoDB (with automated JSON document fallback storage)
- **AI Integration**: OpenAI API (with automated heuristic fallback engine)
- **Document Processing**: `pypdf`, `python-docx` for parsing resumes
- **Document Export**: `reportlab` (PDF generation) & `python-docx` (DOCX export)

---

## 📁 Project Structure

```
ai-resume-all-codes/
├── README.md                          # Documentation & Setup guide
├── start.sh                           # One-command full-stack startup script
├── .gitignore                         # Git ignore rules
│
├── backend/                           # FastAPI Python Backend
│   ├── requirements.txt               # Python package dependencies
│   ├── .env.example                   # Environment configuration example
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                    # FastAPI entrypoint & middleware
│   │   ├── config.py                  # App configuration & settings
│   │   ├── models.py                  # Pydantic schemas & data types
│   │   ├── auth.py                    # JWT authentication & hashing
│   │   ├── database.py                # MongoDB & fallback JSON persistence
│   │   ├── parser.py                  # PDF & DOCX text/metadata extractor
│   │   ├── ai_engine.py               # OpenAI analysis & improvement prompts
│   │   ├── exporter.py                # PDF & DOCX resume file generators
│   │   └── routes/
│   │       ├── __init__.py
│   │       ├── auth_routes.py         # Login, Register, Profile endpoints
│   │       └── resume_routes.py       # Upload, Analyse, Improve, Export
│   └── storage/
│       ├── data/                      # Persistent database JSON store
│       ├── uploads/                   # Stored original resumes
│       └── exports/                   # Generated resumes
│
└── frontend/                          # React + TypeScript Frontend
    ├── index.html                     # HTML Template
    ├── package.json                   # NPM dependencies & scripts
    ├── tsconfig.json                  # TypeScript compiler options
    ├── vite.config.ts                 # Vite bundler config
    ├── tailwind.config.js             # Tailwind design palette & themes
    ├── postcss.config.js              # PostCSS plugins
    └── src/
        ├── main.tsx                   # React root render
        ├── App.tsx                    # Route controller & layout
        ├── index.css                  # Global styles & Tailwind directives
        ├── types/
        │   └── resume.ts              # TypeScript interfaces & types
        ├── context/
        │   ├── AuthContext.tsx        # User auth state provider
        │   └── ResumeContext.tsx      # Resume data state provider
        ├── services/
        │   └── api.ts                 # Axios / Fetch client & endpoints
        ├── components/
        │   ├── Navbar.tsx             # Header navigation bar
        │   ├── Footer.tsx             # Page footer
        │   ├── ScoreGauge.tsx         # Circular SVG score indicator
        │   ├── ApiKeyModal.tsx        # OpenAI API key configuration modal
        │   └── templates/             # 3 Professional Resume Templates
        │       ├── ModernProfessionalTemplate.tsx
        │       ├── MinimalCleanTemplate.tsx
        │       └── CorporateExecutiveTemplate.tsx
        └── pages/
            ├── LandingPage.tsx        # Hero, features, how it works, CTA
            ├── AuthPage.tsx           # Login / Register tabs & forms
            ├── UploadPage.tsx         # Drag & drop upload + Job description
            ├── AnalysisPage.tsx       # AI Quality score & detailed review
            ├── ImprovementPage.tsx    # AI Content rewrites & action verbs
            ├── BuilderPage.tsx        # Live editor & PDF/DOCX downloads
            └── DashboardPage.tsx      # User statistics & analysis history
```

---

## 🌟 Application Features

1. **Page 1: Landing Page**
   - High-conversion SaaS hero section with primary CTAs.
   - Core features breakdown (ATS simulation, AI rewriting, instant export).
   - Step-by-step visual workflow ("How It Works").

2. **Page 2: User Authentication**
   - Seamless switching between Login and Registration.
   - Secure token-based session handling with demo credentials pre-populated.

3. **Page 3: Drag & Drop Resume Upload**
   - Native drag-and-drop zone supporting PDF and DOCX files (up to 5 MB).
   - Target Job Description input for AI keyword matching and ATS benchmarking.

4. **Page 4: AI Resume Analysis Dashboard**
   - **Quality Score (0-100)**: Visual gauge with transparent "AI-generated estimate" disclaimer.
   - **Multi-Category Review**: Summary, Technical Skills, Soft Skills, Grammar, Weaknesses, and Missing Info.
   - **Job Match Percentage**: Target keyword alignment score.

5. **Page 5: AI Resume Improvement**
   - Instant AI suggestions for objective/summary, bullet points, and action verbs.
   - Strict factual preservation: improves phrasing without fabricating qualifications.

6. **Page 6: Interactive Resume Builder**
   - 3 Professional Templates: *Modern Professional*, *Minimal Clean*, and *Corporate Executive*.
   - Live editable fields for personal info, summary, experience, education, and skills.
   - One-click downloads for PDF and DOCX.

7. **Page 7: User Dashboard**
   - Metrics overview: Total resumes processed, average quality score, improvement rate.
   - Chronological history of past analyses with instant re-load.

---

## ⚡ Quick Start

### Option 1: Automatic One-Click Startup (Recommended)

Run the included startup script from the project root:

```bash
chmod +x start.sh
./start.sh
```

This will automatically create the Python virtual environment, install dependencies, and launch both backend and frontend.

- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API Docs**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

---

### Option 2: Manual Step-by-Step Setup

#### 1. Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

#### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## 🔑 AI Configuration

You can provide your OpenAI API Key either by:
1. Setting the `OPENAI_API_KEY` in `backend/.env`.
2. Or clicking the **API Settings** button in the top navigation bar of the web app.
*(If no API key is provided, the backend seamlessly switches to its built-in rule-based heuristic AI engine so all features remain 100% testable.)*

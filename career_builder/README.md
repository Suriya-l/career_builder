# Career Builder 🚀

An AI-powered web application that analyzes resumes and instantly finds the best matching jobs using the Gemini API. 

This project uses **React** + **Vite** for the frontend and **Python FastAPI** for the backend.

## Features
- 📄 **Instant Resume Parsing**: Upload any PDF resume.
- 🧠 **AI Profile Analysis**: Extracts core skills, experience level, and primary domains.
- 💼 **Job Recommendations**: Suggests 5-10 highly relevant job roles currently trending in the market.
- 🔗 **Direct Apply Links**: Generates one-click search links to LinkedIn and Indeed tailored to your exact profile.
- 🌓 **Light & Dark Theme**: Beautiful, responsive glassmorphism UI with a theme toggle.
- 🔒 **Secure BYOK**: Bring Your Own Key architecture ensures your data is sent securely to your own Gemini API instance.

## Prerequisites
- Node.js (v18+)
- Python (3.10+)
- A [Google Gemini API Key](https://aistudio.google.com/app/apikey)

## Setup Instructions

### 1. Backend Setup (FastAPI)
The backend handles PDF parsing and communicating with the Gemini API.

```bash
cd backend

# Create a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows use: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the backend server
uvicorn main:app --reload --port 8000
```
*The backend will run on http://localhost:8000*

### 2. Frontend Setup (React + Vite)
The frontend provides the beautiful user interface.

Open a **new terminal window**:
```bash
cd frontend

# Install dependencies
npm install

# Run the development server
npm run dev
```
*The frontend will run on http://localhost:5173*

## Usage
1. Open the frontend in your browser (`http://localhost:5173`).
2. Paste your **Gemini API Key** into the settings field.
3. Drag and drop your PDF resume.
4. Click **Find Matching Jobs** and watch the AI do the heavy lifting!

## Architecture Details
- **Frontend**: React, Vite, Lucide Icons, React-Markdown.
- **Backend**: FastAPI, pdfplumber, google-generativeai.
- **Model**: Dynamically selects the best available Gemini model authorized by your API key (defaulting to `gemini-1.5-flash` for blazing speed).

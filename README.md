# MediConnect AI - AI First CRM

## Project Overview

MediConnect AI is an AI-first CRM application designed for pharmaceutical field representatives to log Healthcare Professional (HCP) interactions using natural language.

Instead of manually filling CRM forms, users simply describe the interaction, and the AI automatically extracts structured information, performs sentiment analysis, generates summaries, recommends follow-up actions, and stores everything in PostgreSQL.

---

## Tech Stack

### Frontend

- React
- Vite
- CSS

### Backend

- FastAPI
- LangGraph
- Groq LLM
- SQLAlchemy
- PostgreSQL

---

## Features

- AI-powered interaction logging
- Automatic HCP information extraction
- Structured CRM form generation
- Sentiment Analysis
- AI Generated Summary
- Next Best Action Recommendation
- PostgreSQL Database Integration
- LangGraph Multi-tool Workflow

---

## Project Structure

```
mediconnect-ai
│
├── frontend
│
├── backend
│
└── README.md
```

---

## How to Run

### Clone Repository

```bash
git clone <repository-url>
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

### Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

---

## Database

PostgreSQL

Create a database named

```
mediconnect_ai
```

Update `.env`

```
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/mediconnect_ai
```

---

## Author

Gugan J
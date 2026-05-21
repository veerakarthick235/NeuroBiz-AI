<div align="center">

<img src="public/logo.png" alt="NeuroBiz AI" width="80" />

# NeuroBiz AI

### AI Business Operating System

**The all-in-one AI-powered platform for CRM, analytics, automation, invoicing, and business intelligence — built for modern teams that move fast.**

[![Next.js](https://img.shields.io/badge/Next.js-16.x-black?logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb)](https://www.mongodb.com/atlas)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

[Live Demo](#) · [Features](#features) · [Quick Start](#quick-start) · [Documentation](#api-reference)

---

</div>

## Overview

**NeuroBiz AI** is a production-ready, enterprise-grade AI Business Operating System that consolidates your entire business stack into one intelligent platform. Inspired by the design excellence of Stripe and Vercel, the organizational depth of Notion and HubSpot, and the AI-first experience of ChatGPT — unified into a single futuristic OS for modern businesses.

> Built with a **Next.js 15** frontend + **FastAPI** Python backend, featuring a glassmorphism dark-mode design system, real-time AI analytics, and seamless workflow automation.

---

## ✨ Features

### 🤖 AI-Powered Intelligence
- **AI Business Chatbot** — Context-aware assistant trained on your CRM, revenue, and lead data
- **AI Insights Engine** — Automated opportunity detection, churn risk alerts, and revenue forecasting
- **AI Website Builder** — Generate complete HTML/CSS landing pages from a single text prompt

### 📊 Analytics & Reporting
- Real-time revenue tracking with interactive bar charts
- Conversion funnel visualization (Visitors → Leads → Closed)
- Lead pipeline stage analysis with value tracking
- MoM growth trends across all key business metrics

### 👥 CRM & Lead Management
- Full customer relationship database with deal history
- Smart lead scoring (0–100) with AI-generated priority ranking
- Multi-filter lead table with sort by score, value, and name
- One-click email, phone, and WhatsApp actions per contact

### ⚡ Workflow Automation
- Pre-built automation rules (Welcome Email, WhatsApp Follow-ups, Lead Score Alerts)
- Rule-based trigger → action engine
- Real-time run statistics and success rate tracking
- Pause/resume automation sequences

### 🧾 Invoice Management
- Create, send, and track invoices with status (Draft → Sent → Paid/Overdue)
- Financial summary cards (Paid / Pending / Overdue totals)
- Download invoices as PDF-ready documents

### 🌐 AI Website Generator
- Generate complete multi-section websites from a text prompt
- Live browser-like preview with mock address bar
- Switch between Preview and HTML Code view
- One-click download of the generated `.html` file

### 🔐 Authentication & Security
- JWT-based session management (24h expiry)
- bcrypt password hashing
- Protected dashboard routes with automatic redirect
- Role-based access control (Admin / User)

---

## 🖥️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | Next.js 15 (App Router) + TypeScript |
| **Styling** | Tailwind CSS + Custom Glassmorphism Design System |
| **Animations** | Framer Motion |
| **Icons** | Lucide React |
| **Backend** | FastAPI (Python 3.11+) |
| **Database** | MongoDB Atlas (via Motor async driver) |
| **Auth** | JWT (python-jose) + bcrypt (passlib) |
| **AI** | OpenAI API (GPT-4o) — pluggable |
| **Deployment** | Vercel (frontend) + Railway / Render (backend) |

---

## 📁 Project Structure

```
neurobiz-ai/
├── src/
│   ├── app/
│   │   ├── page.tsx                   # Landing page
│   │   ├── login/page.tsx             # Login page
│   │   ├── register/page.tsx          # Registration page
│   │   ├── dashboard/
│   │   │   ├── layout.tsx             # Dashboard shell (sidebar + topbar)
│   │   │   ├── page.tsx               # Main dashboard overview
│   │   │   ├── analytics/page.tsx     # Revenue & funnel analytics
│   │   │   ├── crm/page.tsx           # Customer relationship manager
│   │   │   ├── leads/page.tsx         # Lead management table
│   │   │   ├── insights/page.tsx      # AI business insights
│   │   │   ├── chatbot/page.tsx       # AI chat assistant
│   │   │   ├── website-builder/page.tsx  # AI website generator
│   │   │   ├── automation/page.tsx    # Workflow automations
│   │   │   ├── invoices/page.tsx      # Invoice management
│   │   │   └── settings/page.tsx      # Account & preferences
│   │   └── api/
│   │       ├── auth/login/route.ts    # POST /api/auth/login
│   │       ├── auth/register/route.ts # POST /api/auth/register
│   │       ├── ai/chat/route.ts       # POST /api/ai/chat
│   │       ├── ai/insights/route.ts   # POST /api/ai/insights
│   │       └── ai/website/route.ts    # POST /api/ai/website
│   ├── components/
│   │   └── landing/                   # Navbar, Hero, Features, Pricing, FAQ, Footer
│   └── lib/
│       ├── data.ts                    # Centralized mock data
│       └── utils.ts                   # Utility helpers (formatCurrency, cn, etc.)
│
├── backend/
│   ├── main.py                        # FastAPI app entry point
│   ├── config.py                      # Environment settings
│   ├── database.py                    # MongoDB Motor connection
│   ├── models.py                      # Pydantic schemas
│   ├── requirements.txt               # Python dependencies
│   ├── routers/
│   │   ├── auth.py                    # /api/auth routes
│   │   └── ai.py                      # /api/ai routes
│   └── services/
│       ├── auth.py                    # JWT + bcrypt logic
│       └── ai.py                      # AI business logic
│
├── next.config.ts                     # Next.js config (API proxy)
├── tailwind.config.ts                 # Tailwind configuration
└── package.json
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and **npm** 9+
- **Python** 3.11+
- **MongoDB** (local or [Atlas](https://www.mongodb.com/atlas))

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/neurobiz-ai.git
cd neurobiz-ai
```

---

### 2. Frontend Setup (Next.js)

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
JWT_SECRET=your-super-secret-jwt-key
```

```bash
# Start development server
npm run dev
```

Frontend runs at → **http://localhost:3000**

---

### 3. Backend Setup (FastAPI)

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

Create `backend/.env`:

```env
SECRET_KEY=your-super-secret-jwt-key
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=neurobiz_ai
OPENAI_API_KEY=sk-...   # Optional — for real AI responses
```

```bash
# Start the backend server
python main.py
```

Backend runs at → **http://localhost:8000**
Swagger docs at → **http://localhost:8000/docs**

---

### 4. Demo Login

Without any database setup, you can log in immediately using:

| Field | Value |
|---|---|
| Email | `demo@neurobiz.ai` |
| Password | `demo1234` |

---

## 🔌 API Reference

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Login and get JWT token |
| `GET` | `/api/auth/me` | Get current user info |

### AI Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/ai/chat` | Send a chat message to AI assistant |
| `POST` | `/api/ai/insights` | Generate business insights |
| `POST` | `/api/ai/website` | Generate an HTML website from a prompt |

#### Example — AI Chat Request

```bash
curl -X POST http://localhost:3000/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Show me revenue trends"}'
```

#### Example — Website Generator Request

```bash
curl -X POST http://localhost:3000/api/ai/website \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Create a modern beauty salon website"}'
```

---

## 🎨 Design System

NeuroBiz AI uses a custom premium dark-mode design system built on Tailwind CSS. Key classes:

| Class | Description |
|---|---|
| `.glass` | Glassmorphism card with backdrop blur |
| `.card-elevated` | Elevated card with subtle glow |
| `.gradient-text` | Indigo-to-cyan gradient text |
| `.btn-primary` | Primary gradient button |
| `.btn-ghost` | Ghost/outline button |

**Color Palette:**

```
Background:   #050510  (deep space black)
Surface:      #0a0a1a  (sidebar)
Primary:      Indigo (#6366f1) → Cyan (#06b6d4)
Success:      Emerald (#10b981)
Warning:      Amber (#f59e0b)
Danger:       Rose (#f43f5e)
```

---

## 🌍 Deployment

### Frontend → Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Set environment variables in Vercel dashboard:
- `JWT_SECRET`
- `NEXT_PUBLIC_APP_URL`

### Backend → Railway / Render

1. Push `backend/` to a separate GitHub repo (or monorepo)
2. Connect to [Railway](https://railway.app) or [Render](https://render.com)
3. Set runtime to **Python 3.11**
4. Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add environment variables (`MONGODB_URL`, `SECRET_KEY`, `OPENAI_API_KEY`)

### Database → MongoDB Atlas

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Whitelist your IP / set `0.0.0.0/0` for cloud
3. Copy the connection string into `MONGODB_URL`

---

## 🔮 Roadmap

- [ ] **Real OpenAI GPT-4o integration** for chatbot & insights
- [ ] **WhatsApp Business API** integration (Twilio / Meta Cloud API)
- [ ] **Stripe payments** for subscription billing
- [ ] **Multi-tenant** workspace support
- [ ] **Email campaigns** with SendGrid
- [ ] **Real-time notifications** via WebSockets
- [ ] **Mobile app** (React Native / Expo)
- [ ] **Zapier / n8n** webhook integrations
- [ ] **Export to PDF** for invoices and reports

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 🙌 Acknowledgements

- [Next.js](https://nextjs.org/) — The React framework for production
- [FastAPI](https://fastapi.tiangolo.com/) — Modern, fast web framework for Python
- [Framer Motion](https://www.framer.com/motion/) — Animation library for React
- [Lucide React](https://lucide.dev/) — Beautiful & consistent icon set
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [Motor](https://motor.readthedocs.io/) — Async MongoDB driver for Python

---

<div align="center">

**Built with ❤️ by the NeuroBiz Team**

[Website](https://neurobiz.ai) · [Twitter](https://twitter.com/neurobizai) · [LinkedIn](https://linkedin.com/company/neurobizai)

</div>

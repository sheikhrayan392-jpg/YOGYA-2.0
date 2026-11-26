# YOGYA 🇮🇳 — One Profile. Every Opportunity.

> **National Opportunity Discovery & Deterministic Eligibility Engine for Indian Citizens**

YOGYA 2.0 is a citizen-centric GovTech platform that re-engineers how Indian citizens discover, evaluate, and track government welfare schemes, competitive examinations, merit scholarships, and research fellowships.

Instead of requiring citizens to repeatedly search through fragmented department portals with conflicting guidelines, YOGYA establishes a **"Single Citizen Profile"** model: citizens input their demographic, educational, and financial parameters once, and a deterministic eligibility engine matches them against published gazette rules.

---

## 📌 Problem Statement

1. **Information Asymmetry & Portal Fragmentation**: India operates thousands of central, state, and departmental portals (UPSC, SSC, NSP, MyGov, state welfare departments). Citizens frequently miss life-altering opportunities simply because they are unaware of their existence or application windows.
2. **Eligibility Ambiguity**: Official notification documents often span 40–100 pages of dense legal and administrative criteria. Citizens struggle to verify whether their age category relaxations (SC/ST/OBC/PwD), qualification stream equivalents, or family income ceilings qualify them before applying.
3. **AI Hallucination Risk in Public Governance**: Generative AI / Large Language Models (LLMs) are prone to factual hallucinations when summarizing statutory eligibility rules. An incorrect AI guess on age limit or reservation cutoff can lead to disqualified applications and lost application fees.
4. **Document Friction**: Citizens often discover late in the application lifecycle that they lack a mandatory certificate (such as an updated Income Certificate or Domicile Certificate), missing strict application deadlines.

---

## 🏛️ System Architecture

YOGYA 2.0 uses a **deterministic, rule-based matching engine** coupled with a clean web interface and local persistent storage.

```mermaid
flowchart TD
    subgraph Client ["Frontend Layer (Browser)"]
        UI["React 18 SPA + Tailwind CSS"]
        PW["Profile Builder (4-Step Wizard)"]
        DB_VIEW["Opportunities Dashboard & Filter"]
        WYM["'Why You Match' Matrix Modal"]
        DL["Document Readiness Checklist"]
        DT["Deadline Tracker"]
        AST["Natural Language Rule Navigator"]
    end

    subgraph Server ["Backend Layer (FastAPI)"]
        API["FastAPI REST Endpoints (/api)"]
        ENGINE["Deterministic Eligibility Engine (engine.py)"]
        NAV["Grounded Rule Navigator (assistant.py)"]
        DEADLINE["Dynamic Deadline Calculator (models.py)"]
    end

    subgraph Storage ["Persistence Layer (SQLite)"]
        SQLITE[("Local Database (yogya.db)")]
        T_OPP["opportunities table"]
        T_PROF["user_profiles table"]
        T_BM["bookmarks table"]
    end

    UI -->|JSON API Requests| API
    PW -->|POST /api/profile| API
    API -->|Read/Write User Data| SQLITE
    API -->|Evaluate Eligibility| ENGINE
    API -->|Process Queries| NAV
    ENGINE -->|Fetch Rules & Calculate| DEADLINE
    ENGINE -->|Return MatchResult & Table| API
    SQLITE --> T_OPP
    SQLITE --> T_PROF
    SQLITE --> T_BM
```

---

## 🌟 Key Features

### 1. Single Citizen Profile Builder
A 4-step wizard capturing:
- **Demographic & Domicile**: Age, Date of Birth, Gender, State, Area Type (Urban/Rural).
- **Academic Qualifications**: Highest qualification (10th pass through Doctorate), degree discipline/stream, score format (automatic CGPA to percentage conversion via `CGPA × 9.5`), institution type.
- **Socio-Economic Parameters**: Annual family income, social reservation category (`General`, `OBC`, `OBC-NCL`, `SC`, `ST`, `EWS`), employment status (`Student`, `Unemployed`, `Self-Employed/Business`, `Farmer/Artisan`).
- **Affirmative & Special Quotas**: Persons with Benchmark Disabilities (PwD) with percentage, minority community, single girl child, ex-servicemen dependents, sports quota.

### 2. Deterministic Eligibility & Scoring Engine
- **100% Explainable & Hallucination-Free**: Pure rule-based Python logic mapping gazette rules without black-box probabilistic guesswork.
- **Dynamic Age Relaxation**: Calculates affirmative age relaxations for OBC (+3 years), SC/ST (+5 years), and PwD (+10 years) against base age brackets.
- **Weighted Relevance Fit Score (0–100%)**:
  - Education & Stream Alignment: 30%
  - Age Criteria: 20%
  - Annual Family Income Cap: 20%
  - State Domicile: 15%
  - Social Reservation Category: 10%
  - Special Demographic Criteria: 5%

### 3. "Why You Match" Verification Matrix
Every opportunity provides a side-by-side comparative table showing:
- Official requirement threshold vs. Citizen's submitted value.
- Exact criteria status (`✓ Satisfied` vs. `✗ Mismatch`).
- Specific explanation breakdown (e.g., *Age within limit with +3 yrs OBC relaxation*).

### 4. Dynamic Deadline & Countdown Tracker
- Calculates days remaining dynamically using `deadline_date - today`.
- Visual urgency indicators: Urgent (≤ 5 days left), Closing Soon (≤ 15 days left), Active (> 15 days left), and Expired status.
- Bookmark management to pin priority schemes for immediate tracking.

### 5. Document Readiness Checklist
- Interactive inventory of 14 standard government certificates (Aadhaar, Marksheets, Caste, Income, Domicile, Non-Creamy Layer, BPL Ration Card, GATE Scorecard).
- Real-time calculation of certificate readiness percentage for each target opportunity.

### 6. Grounded Natural Language Rule Navigator ("Ask YOGYA")
- A rule-based conversational assistant that answers citizen queries strictly using indexed database records and active profile parameters.
- Employs deterministic intent routing with official portal citations and zero hallucination risk.

### 7. Administration & Opportunity Management Portal
- Interface to publish, preview, and delete opportunity records with structured eligibility criteria.
- Parameterized SQLite persistence with automatic startup seeding.

---

## 🛠️ Technology Stack

| Component | Technology | Description |
|---|---|---|
| **Backend Framework** | Python 3.10+ / FastAPI | High-performance asynchronous REST API framework |
| **Data Validation** | Pydantic v2 | Strict data contracts, type enforcement, and dynamic deadline validators |
| **Database** | SQLite 3 | Embedded, zero-configuration relational storage via Python's standard library `sqlite3` |
| **Server Engine** | Uvicorn (ASGI) | Lightning-fast ASGI production web server |
| **Frontend Framework** | React 18 | Declarative component UI rendered client-side |
| **JSX Compilation** | Babel Standalone | In-browser JSX transformation without heavy local Node build steps |
| **Styling** | Tailwind CSS CDN | Modern utility-first CSS framework with Indian GovTech color palette |
| **Testing** | Python `unittest` + Starlette `TestClient` | Comprehensive unit and integration test coverage |

---

## 📂 Project Folder Structure

```
yogya2.0/
├── backend/
│   ├── app.py                 # FastAPI application, CORS middleware, route handlers
│   ├── assistant.py           # Grounded rule-based NLP query processor
│   ├── database.py            # SQLite database manager, connection pool & seed migration
│   ├── engine.py              # Deterministic eligibility evaluation & fit scoring engine
│   ├── models.py              # Pydantic schemas (UserProfile, Opportunity, MatchResult, etc.)
│   └── seed_data.py           # Initial database seed (20 verified Indian opportunities)
├── frontend/
│   ├── css/
│   │   └── style.css          # Custom styling, tricolor ribbons & animation utilities
│   ├── js/
│   │   ├── components/
│   │   │   ├── AdminPanel.js        # Admin opportunity publishing & management
│   │   │   ├── AIAssistant.js       # Grounded conversational navigator interface
│   │   │   ├── Dashboard.js         # Opportunity cards, search, filters & statistics
│   │   │   ├── DeadlineTracker.js   # Closing soon & saved bookmarks dashboard
│   │   │   ├── DetailsModal.js      # 'Why You Match' side-by-side comparison matrix
│   │   │   ├── DocumentLocker.js    # Document checklist & readiness gauge
│   │   │   ├── Hero.js              # Landing page banner, personas & workflow guide
│   │   │   ├── Navbar.js            # GovTech top banner, navigation & persona switcher
│   │   │   ├── OpportunityCard.js   # Opportunity card with match badges & direct links
│   │   │   └── ProfileWizard.js     # 4-step interactive profile builder
│   │   ├── data/
│   │   │   └── defaultProfiles.js   # 4 pre-configured demo citizen personas
│   │   └── app.js                   # Root React component, state coordination & API integration
│   └── index.html             # Single Page Application entry point
├── tests/
│   └── test_engine.py         # Test suite covering engine, deadlines & persistence
├── .gitignore                 # Standardized ignore rules (excludes .db, .venv, pycache)
├── README.md                  # Comprehensive technical documentation
└── requirements.txt           # Python application dependencies
```

---

## 🚀 Installation & Setup

### Prerequisites
- Python 3.10, 3.11, 3.12, 3.13, or 3.14 installed.
- Git installed on your system.

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/yogya2.0.git
cd yogya2.0
```

### 2. Create and Activate a Virtual Environment
- **On Linux/macOS:**
  ```bash
  python3 -m venv .venv
  source .venv/bin/activate
  ```
- **On Windows (Command Prompt / PowerShell):**
  ```powershell
  python -m venv .venv
  .venv\Scripts\activate
  ```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

---

## 💻 Running the Application

### Start the Server
Run the Uvicorn server from the root of the project:
```bash
python -m uvicorn backend.app:app --host 127.0.0.1 --port 8000 --reload
```

### Access the Web Application
Open your web browser and navigate to:
👉 **http://127.0.0.1:8000**

- **Interactive API Documentation (Swagger UI)**:  
  👉 **http://127.0.0.1:8000/docs**
- **Alternative API Documentation (ReDoc)**:  
  👉 **http://127.0.0.1:8000/redoc**

---

## 🧪 Running Automated Tests

To execute the test suite covering the deterministic eligibility engine, dynamic deadline metrics, and SQLite database persistence across restarts:

```bash
python -m unittest tests/test_engine.py
```

Expected output:
```
Ran 17 tests in ~0.25s
OK
Total opportunities seeded: 20
```

---

## 📡 REST API Overview

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Health check endpoint returning status and count of indexed opportunities |
| `GET` | `/api/opportunities` | List all opportunities with optional `?category=` and `?search=` filters |
| `GET` | `/api/opportunities/{id}` | Retrieve detailed information for a single opportunity |
| `GET` | `/api/profile` | Retrieve the active user profile from database |
| `POST` | `/api/profile` | Update and persist the user profile in database |
| `POST` | `/api/match` | Evaluate and return all opportunities ranked against a user profile |
| `GET` | `/api/match/{opp_id}` | Evaluate match result for a single opportunity against stored profile |
| `POST` | `/api/assistant/chat` | Query the grounded rule-based assistant for profile-specific guidance |
| `GET` | `/api/bookmarks` | List all saved bookmark opportunity IDs |
| `POST` | `/api/bookmarks/{opp_id}` | Toggle bookmark status for an opportunity |
| `POST` | `/api/admin/opportunities` | Publish or update an opportunity record |
| `DELETE` | `/api/admin/opportunities/{id}`| Delete an opportunity record from database |

---

## 🔍 Feature Status: Implemented vs. Planned

To maintain transparency during technical evaluations and hackathons, features are categorized below:

### ✅ Currently Implemented & Functional
- [x] **Deterministic Eligibility Engine**: Age, educational level hierarchy, stream matching, academic score calculation (CGPA and percentage conversion), income ceiling enforcement, state domicile verification, reservation category matching, employment status checking, and affirmative criteria (PwD, minority, single girl child).
- [x] **Transparent Comparison Table**: Generated `ComparisonRow` matrix explaining reasons for eligibility or disqualification.
- [x] **Dynamic Deadline Computation**: Computed in real-time relative to current date (`deadline - date.today()`).
- [x] **Local SQLite Persistence**: Automatic initialization and seeding of 20 verified opportunities; user profile, bookmarks, and admin edits persist across server restarts.
- [x] **Pre-configured Citizen Personas**: 4 instant demo personas (Engineering student, UPSC aspirant, Rural girl child, Science researcher) for evaluation and testing.
- [x] **Search, Filter & Sort**: Category pills (Exams, Scholarships, Schemes, Jobs/Fellowships), text search, and sorting by fit score, deadline, and recency.
- [x] **Bookmark System**: Persistent saved opportunities tracker.
- [x] **Admin Opportunity Management**: CRUD endpoints with immediate re-indexing in the matching engine.

### 📋 Planned Roadmap / Not Claimed as Implemented
- [ ] **Official DigiLocker OAuth / API Integration**: Document Locker is currently an interactive checklist simulator. Direct API integration with DigiLocker / MeriPehchan OAuth is planned for subsequent phases.
- [ ] **LLM / Generative AI Integration**: The assistant is intentionally a deterministic rule-based NLP router to guarantee zero hallucinations in statutory eligibility. Direct integration with Google Gemini API for generalized conversational guidance with guardrails is on the future roadmap.
- [ ] **Production Multi-User Authentication**: Current architecture demonstrates a single citizen dossier model. Multi-tenant authentication (SMS OTP / Aadhaar e-KYC / JWT sessions) is planned for production deployment.
- [ ] **State Gazette Web Scrapers**: Automated crawling pipelines for automatic ingestion of gazette notifications.
- [ ] **Regional Language Localization (Bhashini API)**: Full multi-lingual UI translation beyond English.

---

## ⚠️ Current Limitations

1. **Seed Data Volume**: Prototype includes 20 verified representative opportunities across central ministries and key states (UPSC, SSC, IBPS, Railways, PM Vidya Lakshmi, NSP, AICTE, PM SVANidhi, PMRF, DRDO, etc.). Expanding to 500+ schemes is part of phase 2.
2. **Offline CDN Dependency**: The prototype currently loads React 18, Babel Standalone, and Tailwind CSS via CDNs (`unpkg.com`, `cdn.tailwindcss.com`). An offline evaluation requires local vendoring of these assets.
3. **Admin Route Authorization**: Admin endpoints currently do not enforce role-based access control (RBAC).

---

## 📜 Official Source Disclaimer

> **YOGYA is an opportunity discovery and matching assistance platform.**  
> While statutory eligibility criteria are deterministically modeled against published government notifications, citizens must always verify current guidelines, reservation policies, and deadlines on the official government portal cited before submitting formal applications or paying examination fees.

---

## 📄 License & Attribution

Developed for Indian GovTech Innovation & Smart India Hackathon (SIH) Evaluation.  
Distributed under the MIT License. See `LICENSE` for details.

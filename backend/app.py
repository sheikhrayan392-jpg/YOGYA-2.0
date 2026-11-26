import os
from typing import List, Optional
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse

from backend.models import (
    UserProfile, Opportunity, MatchResult, ChatRequest, ChatMessage
)
from backend.database import db
from backend.engine import evaluate_eligibility
from backend.assistant import process_assistant_query

app = FastAPI(
    title="YOGYA 🇮🇳 API",
    description="Deterministic Opportunity Discovery & Eligibility Engine for Indian Citizens",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
def health_check():
    return {"status": "online", "platform": "YOGYA 🇮🇳", "opportunities_indexed": len(db.get_all_opportunities())}

@app.get("/api/profile", response_model=UserProfile)
def get_current_profile():
    return db.get_profile()

@app.post("/api/profile", response_model=UserProfile)
def update_profile(profile: UserProfile):
    return db.save_profile(profile)

@app.get("/api/opportunities", response_model=List[Opportunity])
def list_opportunities(
    category: Optional[str] = Query(None, description="Filter by category: exam, scholarship, scheme, job_fellowship"),
    search: Optional[str] = Query(None, description="Search query in title or description")
):
    opps = db.get_all_opportunities()
    if category and category != "all":
        opps = [o for o in opps if o.category == category]
    if search:
        s = search.lower()
        opps = [o for o in opps if s in o.title.lower() or s in o.organization.lower() or s in o.description.lower()]
    return opps

@app.get("/api/opportunities/{opp_id}", response_model=Opportunity)
def get_opportunity_details(opp_id: str):
    opp = db.get_opportunity(opp_id)
    if not opp:
        raise HTTPException(status_code=404, detail="Opportunity not found")
    return opp

@app.post("/api/match", response_model=List[MatchResult])
def match_profile(profile: Optional[UserProfile] = None):
    p = profile or db.get_profile()
    all_opps = db.get_all_opportunities()
    results = [evaluate_eligibility(p, opp) for opp in all_opps]
    results.sort(key=lambda x: (x.is_eligible, x.match_score), reverse=True)
    return results

@app.get("/api/match/{opp_id}", response_model=MatchResult)
def match_single_opportunity(opp_id: str):
    opp = db.get_opportunity(opp_id)
    if not opp:
        raise HTTPException(status_code=404, detail="Opportunity not found")
    profile = db.get_profile()
    return evaluate_eligibility(profile, opp)

@app.post("/api/assistant/chat")
def chat_with_assistant(req: ChatRequest):
    profile = req.profile or db.get_profile()
    result = process_assistant_query(req.message, profile)
    return result

@app.post("/api/bookmarks/{opp_id}")
def toggle_bookmark(opp_id: str):
    is_bookmarked = db.toggle_bookmark(opp_id)
    return {"opportunity_id": opp_id, "is_bookmarked": is_bookmarked}

@app.get("/api/bookmarks")
def get_bookmarks():
    return db.get_bookmarks()

@app.post("/api/admin/opportunities", response_model=Opportunity)
def save_admin_opportunity(opp: Opportunity):
    saved = db.add_or_update_opportunity(opp)
    return saved

@app.delete("/api/admin/opportunities/{opp_id}")
def delete_admin_opportunity(opp_id: str):
    success = db.delete_opportunity(opp_id)
    if not success:
        raise HTTPException(status_code=404, detail="Opportunity not found")
    return {"status": "deleted", "id": opp_id}

frontend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "frontend"))
if os.path.exists(frontend_dir):
    app.mount("/static", StaticFiles(directory=frontend_dir), name="static")

@app.get("/")
def serve_index():
    index_file = os.path.join(frontend_dir, "index.html")
    if os.path.exists(index_file):
        return FileResponse(index_file)
    return {"message": "YOGYA backend online."}

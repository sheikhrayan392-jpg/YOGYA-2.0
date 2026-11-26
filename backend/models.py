from datetime import date, datetime
from typing import List, Optional, Dict, Any, Tuple
from pydantic import BaseModel, Field, model_validator

def calculate_deadline_metrics(deadline_str: str, ref_date: Optional[date] = None) -> Tuple[int, bool, bool]:
    """
    Computes (days_left, is_closing_soon, is_expired) given a deadline string 'YYYY-MM-DD'.
    Uses ref_date if provided, otherwise date.today().
    """
    if ref_date is None:
        ref_date = date.today()
    try:
        deadline_date = datetime.strptime(deadline_str.strip(), "%Y-%m-%d").date()
        days_left = (deadline_date - ref_date).days
        is_expired = days_left < 0
        is_closing_soon = (not is_expired) and (days_left <= 15)
        return days_left, is_closing_soon, is_expired
    except Exception:
        return 0, False, False

class UserProfile(BaseModel):
    id: Optional[str] = "user_default"
    full_name: str = "Priya Sharma"
    dob: Optional[str] = "2003-05-15"
    age: int = 21
    gender: str = "Female"
    state: str = "Maharashtra"
    district: Optional[str] = "Pune"
    domicile_status: bool = True
    area_type: str = "Urban"

    highest_qualification: str = "Graduate"
    degree_course: str = "B.Tech Computer Engineering"
    education_stream: str = "Engineering/Technology"
    current_status: str = "Pursuing"
    current_year: str = "3rd Year"
    score_type: str = "CGPA"  # "CGPA" or "Percentage"
    percentage_cgpa: float = 8.4  # Value (e.g., 8.4 if CGPA, 84.0 if Percentage)
    institution_type: str = "Government/Aided"

    annual_family_income: float = 250000.0
    category: str = "OBC"
    employment_status: str = "Student"
    bpl_card: bool = False

    is_disabled: bool = False
    disability_percentage: Optional[int] = 0
    is_minority: bool = False
    is_single_girl_child: bool = False
    is_ex_servicemen_dependent: bool = False
    sports_quota_eligible: bool = False
    possessed_documents: List[str] = Field(default_factory=lambda: [
        "Aadhaar Card",
        "10th Marksheet",
        "12th Marksheet",
        "College ID / Bonafide",
        "Bank Account Passbook"
    ])

class EligibilityRule(BaseModel):
    min_age: Optional[int] = 18
    max_age: Optional[int] = 30
    age_relaxations: Dict[str, int] = Field(default_factory=lambda: {
        "OBC": 3,
        "OBC-NCL": 3,
        "SC": 5,
        "ST": 5,
        "PwD": 10,
        "Female": 0
    })
    allowed_qualifications: List[str] = Field(default_factory=lambda: ["12th", "Diploma", "Graduate", "Post Graduate", "PhD"])
    allowed_streams: List[str] = Field(default_factory=lambda: ["Any"])
    min_percentage: Optional[float] = None
    max_income: Optional[float] = None
    allowed_categories: List[str] = Field(default_factory=lambda: ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"])
    allowed_states: List[str] = Field(default_factory=lambda: ["All India"])
    allowed_genders: List[str] = Field(default_factory=lambda: ["All"])
    allowed_employment_statuses: List[str] = Field(default_factory=lambda: ["All"])
    pwd_only: bool = False
    minority_only: bool = False
    single_girl_child_only: bool = False

class Opportunity(BaseModel):
    id: str
    title: str
    organization: str
    category: str  # "exam", "scholarship", "scheme", "job_fellowship"
    category_label: str  # "Government Exam", "Scholarship", "Government Scheme", "Job / Fellowship / Other"
    description: str
    benefit_summary: str
    deadline: str
    is_closing_soon: bool = False
    days_left: Optional[int] = None
    is_expired: bool = False
    eligibility_rule: EligibilityRule
    required_documents: List[str]
    application_process: List[str]
    official_url: str
    portal_name: str
    source_type: str = "Official Government Website"  # "Official Government Website", "Official State Government Portal", "Official Organization Source"
    is_government: bool = True
    last_verified_date: str = "2026-08-25"
    is_demo_data: bool = True
    featured: bool = False

    @model_validator(mode="after")
    def compute_dynamic_deadline(self) -> 'Opportunity':
        days, closing_soon, expired = calculate_deadline_metrics(self.deadline)
        self.days_left = days
        self.is_closing_soon = closing_soon
        self.is_expired = expired
        return self

    def refresh_deadline(self, ref_date: Optional[date] = None) -> 'Opportunity':
        days, closing_soon, expired = calculate_deadline_metrics(self.deadline, ref_date)
        self.days_left = days
        self.is_closing_soon = closing_soon
        self.is_expired = expired
        return self

class ComparisonRow(BaseModel):
    criterion: str
    required_value: str
    user_value: str
    is_satisfied: bool
    details: str

class MatchResult(BaseModel):
    opportunity_id: str
    opportunity: Opportunity
    is_eligible: bool
    match_score: int  # 0 to 100 Profile Fit Score
    score_breakdown: Dict[str, Dict[str, Any]]
    satisfied_reasons: List[str]
    unmet_reasons: List[str]
    comparison_table: List[ComparisonRow]
    missing_documents: List[str]
    possessed_documents: List[str]
    document_readiness_percentage: int

class ChatMessage(BaseModel):
    role: str
    content: str
    timestamp: Optional[str] = None
    related_opportunities: Optional[List[str]] = None

class ChatRequest(BaseModel):
    message: str
    profile: Optional[UserProfile] = None
    conversation_history: Optional[List[ChatMessage]] = Field(default_factory=list)

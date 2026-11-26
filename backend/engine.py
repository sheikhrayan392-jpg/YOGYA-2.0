from typing import List, Dict, Tuple, Any
from backend.models import UserProfile, Opportunity, MatchResult, ComparisonRow, EligibilityRule

QUALIFICATION_HIERARCHY = {
    "10th": 1,
    "10th Pass": 1,
    "12th": 2,
    "12th Pass": 2,
    "Diploma": 2,
    "Graduate": 3,
    "Graduation": 3,
    "Post Graduate": 4,
    "Post Graduation": 4,
    "PhD": 5,
    "Doctorate": 5
}

def normalize_income_str(income: float) -> str:
    if income >= 10000000:
        return f"₹{income / 10000000:.2f} Cr"
    elif income >= 100000:
        return f"₹{income / 100000:.2f} Lakhs"
    else:
        return f"₹{income:,.0f}"

def format_academic_score(score_type: str, score_val: float) -> Tuple[str, float]:
    """Returns formatted display string (e.g., 'CGPA: 8.4' or 'Percentage: 84%') and equivalent percentage."""
    if score_type == "CGPA" or (score_val <= 10.0 and score_type != "Percentage"):
        equiv_pct = score_val * 9.5
        display_str = f"CGPA: {score_val:.1f} / 10"
        return display_str, equiv_pct
    else:
        display_str = f"Percentage: {score_val:.1f}%"
        return display_str, score_val

def evaluate_eligibility(profile: UserProfile, opp: Opportunity) -> MatchResult:
    opp.refresh_deadline()
    rule = opp.eligibility_rule
    satisfied_reasons: List[str] = []
    unmet_reasons: List[str] = []
    comparison_table: List[ComparisonRow] = []
    
    score_weights = {
        "education": 30,
        "age": 20,
        "income": 20,
        "state": 15,
        "category": 10,
        "special": 5
    }
    
    score_breakdown: Dict[str, Dict[str, Any]] = {}
    total_score = 0
    is_fully_eligible = True

    # 1. AGE EVALUATION (Weight: 20%)
    base_max = rule.max_age if rule.max_age is not None else 100
    base_min = rule.min_age if rule.min_age is not None else 0
    
    # Calculate relaxation
    relaxation = 0
    cat = profile.category
    if cat in rule.age_relaxations:
        relaxation = max(relaxation, rule.age_relaxations[cat])
    elif cat == "OBC-NCL" and "OBC" in rule.age_relaxations:
        relaxation = max(relaxation, rule.age_relaxations["OBC"])
    
    if profile.is_disabled and "PwD" in rule.age_relaxations:
        relaxation = max(relaxation, rule.age_relaxations["PwD"])
        
    effective_max = base_max + relaxation
    
    age_ok = (profile.age >= base_min) and (profile.age <= effective_max)
    age_req_str = f"{base_min}–{base_max} yrs" + (f" (+{relaxation} yrs {cat} relaxation = up to {effective_max} yrs)" if relaxation > 0 else "")
    
    if age_ok:
        total_score += score_weights["age"]
        score_breakdown["age"] = {"score": score_weights["age"], "max": score_weights["age"], "status": "pass"}
        rel_text = f" (with +{relaxation} yrs {cat} relaxation)" if relaxation > 0 else ""
        satisfied_reasons.append(f"Age requirement met: Your age ({profile.age} yrs) is within {base_min}–{effective_max} years{rel_text}.")
    else:
        is_fully_eligible = False
        partial = max(0, score_weights["age"] - abs(profile.age - effective_max) * 4)
        total_score += int(partial)
        score_breakdown["age"] = {"score": int(partial), "max": score_weights["age"], "status": "fail"}
        if profile.age < base_min:
            unmet_reasons.append(f"Age below requirement: Minimum required age is {base_min} yrs (You are {profile.age} yrs).")
        else:
            unmet_reasons.append(f"Age exceeds limit: Maximum allowed age is {effective_max} yrs (You are {profile.age} yrs).")
            
    comparison_table.append(ComparisonRow(
        criterion="Age Limit",
        required_value=age_req_str,
        user_value=f"{profile.age} Years",
        is_satisfied=age_ok,
        details="Age criteria satisfied" if age_ok else "Age does not meet eligibility threshold"
    ))

    # 2. EDUCATION & STREAM EVALUATION (Weight: 30%)
    user_level = profile.highest_qualification
    user_level_val = QUALIFICATION_HIERARCHY.get(user_level, 2)
    
    allowed_quals = rule.allowed_qualifications
    min_qual_val = 1
    if allowed_quals:
        min_qual_val = min(QUALIFICATION_HIERARCHY.get(q, 2) for q in allowed_quals)
        
    qual_ok = (user_level in allowed_quals) or (user_level_val >= min_qual_val)
    stream_ok = ("Any" in rule.allowed_streams) or (profile.education_stream in rule.allowed_streams)
    
    # Format score properly and check equivalent percentage
    score_display, user_equiv_pct = format_academic_score(profile.score_type, profile.percentage_cgpa)
    
    pct_ok = True
    if rule.min_percentage is not None:
        pct_ok = user_equiv_pct >= rule.min_percentage
        
    edu_ok = qual_ok and stream_ok and pct_ok
    
    edu_req_str = ", ".join(allowed_quals)
    if "Any" not in rule.allowed_streams:
        edu_req_str += f" ({', '.join(rule.allowed_streams)})"
    if rule.min_percentage:
        edu_req_str += f" [Min {rule.min_percentage}%]"
        
    if edu_ok:
        total_score += score_weights["education"]
        score_breakdown["education"] = {"score": score_weights["education"], "max": score_weights["education"], "status": "pass"}
        satisfied_reasons.append(f"Education criteria met: {profile.highest_qualification} ({profile.degree_course}) fulfills required qualification.")
    else:
        is_fully_eligible = False
        edu_score = 0
        if qual_ok:
            edu_score += 15
        if stream_ok:
            edu_score += 10
        if pct_ok:
            edu_score += 5
        total_score += edu_score
        score_breakdown["education"] = {"score": edu_score, "max": score_weights["education"], "status": "fail"}
        
        if not qual_ok:
            unmet_reasons.append(f"Qualification mismatch: Requires {edu_req_str} (Your level: {profile.highest_qualification}).")
        if not stream_ok:
            unmet_reasons.append(f"Stream requirement: Only {', '.join(rule.allowed_streams)} streams are eligible (Your stream: {profile.education_stream}).")
        if not pct_ok:
            unmet_reasons.append(f"Score threshold: Requires minimum {rule.min_percentage}% / equivalent CGPA (Your score: {score_display}).")

    comparison_table.append(ComparisonRow(
        criterion="Education & Qualification",
        required_value=edu_req_str,
        user_value=f"{profile.highest_qualification} - {profile.degree_course} ({score_display})",
        is_satisfied=edu_ok,
        details="Education qualification fulfilled" if edu_ok else "Does not match qualification or stream criteria"
    ))

    # 3. INCOME EVALUATION (Weight: 20%)
    income_ok = True
    income_req_str = "No Income Limit"
    if rule.max_income is not None:
        income_req_str = f"Up to {normalize_income_str(rule.max_income)} / year"
        income_ok = profile.annual_family_income <= rule.max_income
        
    if income_ok:
        total_score += score_weights["income"]
        score_breakdown["income"] = {"score": score_weights["income"], "max": score_weights["income"], "status": "pass"}
        if rule.max_income is not None:
            satisfied_reasons.append(f"Income criteria met: Annual income {normalize_income_str(profile.annual_family_income)} is below the ceiling of {normalize_income_str(rule.max_income)}.")
        else:
            satisfied_reasons.append("No income restriction applies to this opportunity.")
    else:
        is_fully_eligible = False
        over_ratio = profile.annual_family_income / (rule.max_income or 1)
        income_score = max(0, int(score_weights["income"] * (2 - over_ratio))) if over_ratio < 2 else 0
        total_score += income_score
        score_breakdown["income"] = {"score": income_score, "max": score_weights["income"], "status": "fail"}
        unmet_reasons.append(f"Income ceiling exceeded: Maximum allowed income is {normalize_income_str(rule.max_income)} (Your family income: {normalize_income_str(profile.annual_family_income)}).")

    comparison_table.append(ComparisonRow(
        criterion="Annual Family Income",
        required_value=income_req_str,
        user_value=normalize_income_str(profile.annual_family_income),
        is_satisfied=income_ok,
        details="Family income is within eligible limit" if income_ok else "Exceeds prescribed income cap"
    ))

    # 4. STATE / DOMICILE EVALUATION (Weight: 15%)
    state_ok = ("All India" in rule.allowed_states) or (profile.state in rule.allowed_states)
    state_req_str = ", ".join(rule.allowed_states)
    
    if state_ok:
        total_score += score_weights["state"]
        score_breakdown["state"] = {"score": score_weights["state"], "max": score_weights["state"], "status": "pass"}
        if "All India" in rule.allowed_states:
            satisfied_reasons.append("Open to all Indian citizens across all states & UTs.")
        else:
            satisfied_reasons.append(f"State domicile requirement met for {profile.state}.")
    else:
        is_fully_eligible = False
        score_breakdown["state"] = {"score": 0, "max": score_weights["state"], "status": "fail"}
        unmet_reasons.append(f"State specific: Only available for residents of {state_req_str} (Your state: {profile.state}).")

    comparison_table.append(ComparisonRow(
        criterion="State / Domicile",
        required_value=state_req_str,
        user_value=profile.state,
        is_satisfied=state_ok,
        details="Domicile criteria satisfied" if state_ok else "Opportunity restricted to specific states"
    ))

    # 5. SOCIAL CATEGORY EVALUATION (Weight: 10%)
    cat_ok = ("General" in rule.allowed_categories and profile.category in ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"]) or              (profile.category in rule.allowed_categories) or              ("All" in rule.allowed_categories)
    
    if "General" not in rule.allowed_categories and profile.category == "General":
        cat_ok = False
        
    cat_req_str = ", ".join(rule.allowed_categories)
    if cat_ok:
        total_score += score_weights["category"]
        score_breakdown["category"] = {"score": score_weights["category"], "max": score_weights["category"], "status": "pass"}
        satisfied_reasons.append(f"Social category requirement met: ({profile.category}).")
    else:
        is_fully_eligible = False
        score_breakdown["category"] = {"score": 0, "max": score_weights["category"], "status": "fail"}
        unmet_reasons.append(f"Category requirement: Opportunity is reserved for {cat_req_str} candidates (Your category: {profile.category}).")

    comparison_table.append(ComparisonRow(
        criterion="Category / Reservation",
        required_value=cat_req_str,
        user_value=profile.category,
        is_satisfied=cat_ok,
        details="Social category eligible" if cat_ok else "Reserved for specific social categories"
    ))

    # 6. SPECIAL / GENDER CRITERIA (Weight: 5%)
    special_ok = True
    gender_ok = ("All" in rule.allowed_genders) or (profile.gender in rule.allowed_genders)
    
    if not gender_ok:
        special_ok = False
        is_fully_eligible = False
        unmet_reasons.append(f"Gender requirement: Only open for {', '.join(rule.allowed_genders)} applicants.")
        
    if rule.pwd_only and not profile.is_disabled:
        special_ok = False
        is_fully_eligible = False
        unmet_reasons.append("Reserved specifically for Persons with Benchmark Disabilities (PwD).")
        
    if rule.minority_only and not profile.is_minority:
        special_ok = False
        is_fully_eligible = False
        unmet_reasons.append("Reserved for recognized religious / linguistic minority communities.")
        
    if rule.single_girl_child_only and not profile.is_single_girl_child:
        special_ok = False
        is_fully_eligible = False
        unmet_reasons.append("Designated specifically for Single Girl Child beneficiaries.")

    # 7. EMPLOYMENT STATUS EVALUATION
    employment_ok = ("All" in rule.allowed_employment_statuses) or (profile.employment_status in rule.allowed_employment_statuses)
    
    if not employment_ok:
        is_fully_eligible = False
        unmet_reasons.append(f"Employment status mismatch: Opportunity is reserved for {', '.join(rule.allowed_employment_statuses)} (Your status: {profile.employment_status}).")
    else:
        if "All" not in rule.allowed_employment_statuses:
            satisfied_reasons.append(f"Employment status requirement met: ({profile.employment_status}).")

    combined_special_ok = special_ok and employment_ok
    if combined_special_ok:
        total_score += score_weights["special"]
        score_breakdown["special"] = {"score": score_weights["special"], "max": score_weights["special"], "status": "pass"}
        satisfied_reasons.append("Gender and special affirmative criteria satisfied.")
    else:
        score_breakdown["special"] = {"score": 0, "max": score_weights["special"], "status": "fail"}

    special_req_desc = []
    if "All" not in rule.allowed_genders:
        special_req_desc.append(f"Gender: {', '.join(rule.allowed_genders)}")
    if rule.pwd_only:
        special_req_desc.append("PwD Only")
    if rule.minority_only:
        special_req_desc.append("Minority Community")
    if rule.single_girl_child_only:
        special_req_desc.append("Single Girl Child")
    if not special_req_desc:
        special_req_desc.append("Open to all demographics")
        
    user_special_desc = f"{profile.gender}"
    if profile.is_disabled:
        user_special_desc += f" | PwD ({profile.disability_percentage}%)"
    if profile.is_single_girl_child:
        user_special_desc += " | Single Girl Child"

    comparison_table.append(ComparisonRow(
        criterion="Special Criteria / Gender",
        required_value=" | ".join(special_req_desc),
        user_value=user_special_desc,
        is_satisfied=special_ok,
        details="Demographic requirements met" if special_ok else "Special demographic requirements not met"
    ))

    emp_req_str = ", ".join(rule.allowed_employment_statuses)
    comparison_table.append(ComparisonRow(
        criterion="Employment Status",
        required_value=emp_req_str,
        user_value=profile.employment_status,
        is_satisfied=employment_ok,
        details="Employment status satisfied" if employment_ok else f"Requires {emp_req_str}"
    ))

    # 7. DOCUMENT READINESS CHECK
    possessed_set = set(d.lower().strip() for d in profile.possessed_documents)
    req_docs = opp.required_documents
    possessed_docs = []
    missing_docs = []
    
    for doc in req_docs:
        doc_lower = doc.lower().strip()
        matched = False
        for user_doc in possessed_set:
            if (doc_lower in user_doc) or (user_doc in doc_lower) or                ("aadhaar" in doc_lower and "aadhaar" in user_doc) or                ("income" in doc_lower and "income" in user_doc) or                ("caste" in doc_lower and "caste" in user_doc) or                ("marksheet" in doc_lower and "marksheet" in user_doc) or                ("bank" in doc_lower and "bank" in user_doc) or                ("domicile" in doc_lower and "domicile" in user_doc):
                matched = True
                break
        if matched:
            possessed_docs.append(doc)
        else:
            missing_docs.append(doc)
            
    doc_readiness = int(round((len(possessed_docs) / len(req_docs) * 100))) if req_docs else 100

    # Fit score calculation
    final_score = max(5, min(100, total_score))
    if not is_fully_eligible and final_score > 85:
        final_score = 85

    return MatchResult(
        opportunity_id=opp.id,
        opportunity=opp,
        is_eligible=is_fully_eligible,
        match_score=final_score,
        score_breakdown=score_breakdown,
        satisfied_reasons=satisfied_reasons,
        unmet_reasons=unmet_reasons,
        comparison_table=comparison_table,
        missing_documents=missing_docs,
        possessed_documents=possessed_docs,
        document_readiness_percentage=doc_readiness
    )

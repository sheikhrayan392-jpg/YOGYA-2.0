from typing import List, Dict, Any, Optional
from backend.models import UserProfile, MatchResult, ChatMessage
from backend.engine import evaluate_eligibility, normalize_income_str, format_academic_score
from backend.database import db

def process_assistant_query(query: str, profile: UserProfile) -> Dict[str, Any]:
    query_lower = query.lower().strip()
    all_opps = db.get_all_opportunities()
    
    matches: List[MatchResult] = [evaluate_eligibility(profile, opp) for opp in all_opps]
    eligible_matches = [m for m in matches if m.is_eligible]
    eligible_matches.sort(key=lambda x: x.match_score, reverse=True)
    
    score_display, _ = format_academic_score(profile.score_type, profile.percentage_cgpa)
    
    related_ids = []
    response_text = ""
    
    if any(w in query_lower for w in ["scholarship", "scholarships", "fee", "stipend", "grant"]):
        sch_matches = [m for m in matches if m.opportunity.category == "scholarship" and m.is_eligible]
        total_sch = len([o for o in all_opps if o.category == "scholarship"])
        if sch_matches:
            response_text = f"Based on your profile as a **{profile.highest_qualification} student ({profile.category} category, {score_display}, annual family income {normalize_income_str(profile.annual_family_income)})**, you are eligible for **{len(sch_matches)} of {total_sch} indexed scholarships**:\n\n"
            for m in sch_matches:
                related_ids.append(m.opportunity_id)
                response_text += f"- **{m.opportunity.title}** ({m.match_score}% Fit Score)\n  - **Benefit**: {m.opportunity.benefit_summary}\n  - **Deadline**: {m.opportunity.deadline}\n  - **Official Portal**: [{m.opportunity.portal_name}]({m.opportunity.official_url})\n  - **Status**: Demo Data — Verify on Official Source\n\n"
            response_text += "\n💡 *Tip: Check your Document Readiness score in the Document Locker before applying on official portals.*"
        else:
            response_text = f"Currently, 0 of {total_sch} indexed scholarships in our database match your exact profile parameters. You may consider checking **PM Vidya Lakshmi** if pursuing higher education loans or updated central notifications on scholarships.gov.in."

    elif any(w in query_lower for w in ["exam", "exams", "upsc", "ssc", "ibps", "railway", "rrb", "afcat", "mpsc"]):
        exam_matches = [m for m in matches if m.opportunity.category == "exam" and m.is_eligible]
        total_exams = len([o for o in all_opps if o.category == "exam"])
        if exam_matches:
            response_text = f"Here are the government examinations matched for your profile (Age: **{profile.age} yrs**, Qualification: **{profile.highest_qualification}** — **{len(exam_matches)} Eligible of {total_exams} Total Exams**):\n\n"
            for m in exam_matches:
                related_ids.append(m.opportunity_id)
                response_text += f"- **{m.opportunity.title}** ({m.match_score}% Fit Score)\n  - **Post/Pay**: {m.opportunity.benefit_summary}\n  - **Deadline**: {m.opportunity.deadline} {'🔥 *Closing Soon*' if m.opportunity.is_closing_soon else ''}\n  - **Official Portal**: [{m.opportunity.portal_name}]({m.opportunity.official_url})\n  - **Status**: Demo Data — Verify on Official Source\n\n"
            response_text += "Official registration links are available directly on each opportunity card."
        else:
            response_text = f"Based on your age ({profile.age} years) or qualification ({profile.highest_qualification}), standard exams may require age relaxation or specific stream eligibility. You can view all {total_exams} exam criteria in the Dashboard."

    elif any(w in query_lower for w in ["document", "documents", "certificate", "readiness", "proof"]):
        response_text = f"📋 **Document Readiness Assessment for {profile.full_name}**:\n\n"
        response_text += f"You currently possess: **{', '.join(profile.possessed_documents)}**.\n\n"
        
        missing_set = set()
        for m in eligible_matches:
            for doc in m.missing_documents:
                missing_set.add(doc)
                
        if missing_set:
            response_text += f"⚠️ **Key missing documents required by your eligible opportunities**:\n"
            for doc in sorted(missing_set):
                response_text += f"- **{doc}**\n"
            response_text += "\n💡 *Acquiring an updated Income Certificate or Domicile Certificate significantly improves your eligibility across Central & State schemes.*"
        else:
            response_text = "✅ Excellent! You possess all primary documents required for your matched opportunities."

    elif any(w in query_lower for w in ["closing", "deadline", "urgent", "soon", "expire"]):
        closing_matches = [
            m for m in matches 
            if not m.opportunity.is_expired and (m.opportunity.is_closing_soon or (m.opportunity.days_left is not None and 0 <= m.opportunity.days_left <= 15))
        ]
        closing_matches.sort(key=lambda x: x.opportunity.days_left or 99)
        if closing_matches:
            response_text = "🚨 **Opportunities Closing Soon (High Priority)**:\n\n"
            for m in closing_matches:
                related_ids.append(m.opportunity_id)
                status_color = "🔴 Urgent" if (m.opportunity.days_left or 0) <= 5 else "🟠 Action Needed"
                response_text += f"- **{m.opportunity.title}**\n  - **Status**: {status_color} ({m.opportunity.days_left} days left - Deadline: {m.opportunity.deadline})\n  - **Eligibility**: {'✓ Eligible (' + str(m.match_score) + '% Fit Score)' if m.is_eligible else 'Check criteria'}\n  - **Official Source**: [{m.opportunity.portal_name}]({m.opportunity.official_url})\n\n"
        else:
            response_text = "There are no eligible opportunities closing in the next 15 days. You have sufficient time to prepare your applications."

    elif any(w in query_lower for w in ["why", "eligible", "reason", "match score", "how match"]):
        top_match = eligible_matches[0] if eligible_matches else matches[0]
        related_ids.append(top_match.opportunity_id)
        response_text = f"### Why You Match with {top_match.opportunity.title}\n\n"
        response_text += f"- **Eligibility Status**: {'✅ ELIGIBLE' if top_match.is_eligible else '❌ INELIGIBLE'}\n"
        response_text += f"- **Profile Fit Score**: {top_match.match_score}% (Relevance Alignment)\n\n"
        response_text += "**Deterministic Rule Assessment**:\n"
        for reason in top_match.satisfied_reasons:
            response_text += f"- {reason}\n"
        if top_match.unmet_reasons:
            response_text += "\n**Requirements requiring attention**:\n"
            for unmet in top_match.unmet_reasons:
                response_text += f"- {unmet}\n"
        response_text += f"\n**Document Readiness**: {top_match.document_readiness_percentage}% ready.\n"
        response_text += f"**Official Source**: [{top_match.opportunity.portal_name}]({top_match.opportunity.official_url}) (Demo Data — Verify on Official Source)"

    elif any(w in query_lower for w in ["hello", "hi", "hey", "namaste", "help", "who are you"]):
        response_text = f"Namaste {profile.full_name}! 👋 I am your **YOGYA Opportunity Navigator**.\n\n"
        response_text += f"Based on your profile (**{profile.age} yrs**, **{profile.highest_qualification} in {profile.education_stream}**, **{score_display}**, **{profile.category}**, **{profile.state}**, Income: **{normalize_income_str(profile.annual_family_income)}**):\n\n"
        response_text += f"- **Eligible Matches**: **{len(eligible_matches)}** (out of **{len(all_opps)} Total Opportunities**)\n"
        if eligible_matches:
            response_text += f"- **Top Fit**: {eligible_matches[0].opportunity.title} ({eligible_matches[0].match_score}% Fit Score)\n"
        response_text += f"- **Closing Soon (&lt; 15 days)**: {len([m for m in eligible_matches if m.opportunity.is_closing_soon])} opportunities\n\n"
        response_text += "You can ask me specific questions like:\n"
        response_text += "- *'What scholarships am I eligible for?'*\n"
        response_text += "- *'Which exams are closing this week?'*\n"
        response_text += "- *'What documents am I missing for NSP?'*\n"
        response_text += "- *'Why am I eligible for my top match?'*\n\n"
        response_text += "🔒 *Disclaimer: YOGYA provides discovery and matching assistance. Always verify current eligibility, deadlines and application instructions on the official government source.*"

    else:
        # Fallback when information cannot be verified or is out of database scope
        response_text = "Information could not be verified. Please check the official government source or explore the indexed opportunities in your dashboard.\n\n"
        response_text += "🔒 *YOGYA provides discovery and matching assistance based strictly on indexed rules. Always verify current eligibility, deadlines and application instructions on the official government source.*"

    return {
        "reply": response_text,
        "related_opportunity_ids": related_ids
    }

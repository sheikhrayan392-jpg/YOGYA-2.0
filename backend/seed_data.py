from typing import List
from backend.models import Opportunity, EligibilityRule

def create_opp(id, title, org, cat, cat_lbl, desc, ben, dl, soon, days,
               min_a, max_a, rels, quals, streams, min_pct, max_inc, cats, states, gens, emp,
               docs, steps, url, portal, verified="2026-08-25", feat=False):
    return Opportunity(
        id=id, title=title, organization=org, category=cat, category_label=cat_lbl,
        description=desc, benefit_summary=ben, deadline=dl, is_closing_soon=soon, days_left=days,
        eligibility_rule=EligibilityRule(
            min_age=min_a, max_age=max_a, age_relaxations=rels,
            allowed_qualifications=quals, allowed_streams=streams,
            min_percentage=min_pct, max_income=max_inc,
            allowed_categories=cats, allowed_states=states,
            allowed_genders=gens, allowed_employment_statuses=emp
        ),
        required_documents=docs, application_process=steps,
        official_url=url, portal_name=portal, last_verified_date=verified, featured=feat
    )

SEED_OPPORTUNITIES: List[Opportunity] = []

SEED_OPPORTUNITIES.extend([
    create_opp("exam-upsc-cse-2026", "UPSC Civil Services Examination (CSE) 2026", "Union Public Service Commission (UPSC)",
               "exam", "Government Exam", "Premier competitive examination for recruitment to IAS, IPS, IFS, and Group A Central Services.",
               "Group 'A' Gazetted Officer, Pay Level 10 (₹56,100 to ₹1,77,500/mo) + DA + Govt Accommodation",
               "2026-10-15", False, 44, 21, 32, {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10},
               ["Graduate", "Post Graduate", "PhD"], ["Any"], None, None, ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"], ["All India"], ["All"], ["All"],
               ["Aadhaar Card / Photo ID", "Graduation Degree / Marksheet", "Caste Certificate (if applicable)", "Disability Certificate (if PwD)"],
               ["Register on UPSC OTR portal (upsconline.nic.in)", "Fill Part-I Application", "Pay ₹100 fee (Exempted for SC/ST/Women/PwD)", "Select Exam Center and upload photo", "Submit Part-II and get receipt"],
               "https://upsc.gov.in", "UPSC Official Portal", "2026-08-28", True),

    create_opp("exam-ssc-cgl-2026", "Staff Selection Commission - Combined Graduate Level (SSC CGL) 2026", "Staff Selection Commission (SSC)",
               "exam", "Government Exam", "National recruitment for Group B & C posts across Central Ministries, CBI, Income Tax, and CAG.",
               "Group 'B' & 'C' Central Govt positions, Pay Level 4 to Level 8 (₹25,500 to ₹1,51,100) + DA + HRA",
               "2026-09-15", True, 14, 18, 30, {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10},
               ["Graduate", "Post Graduate", "PhD"], ["Any"], None, None, ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"], ["All India"], ["All"], ["All"],
               ["Aadhaar Card", "10th Board Certificate", "Graduation Degree Certificate", "Caste Certificate (OBC-NCL/SC/ST/EWS)"],
               ["Create profile on ssc.gov.in", "Upload live photo", "Select city preferences", "Pay ₹100 fee online", "Download completed form"],
               "https://ssc.gov.in", "SSC Official Portal", "2026-08-30", True),

    create_opp("exam-ibps-po-2026", "IBPS Probationary Officer (PO / MT-XVI) 2026", "Institute of Banking Personnel Selection (IBPS)",
               "exam", "Government Exam", "Common Recruitment Process for Probationary Officers in 11 Public Sector Commercial Banks.",
               "Assistant Manager in Public Sector Banks, Starting basic pay ₹36,000 + allowances (~₹55,000/mo)",
               "2026-09-08", True, 7, 20, 30, {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10},
               ["Graduate", "Post Graduate", "PhD"], ["Any"], None, None, ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"], ["All India"], ["All"], ["All"],
               ["Aadhaar / Voter ID / PAN", "Graduation Marksheet", "Handwritten Declaration", "Category Certificate"],
               ["Visit ibps.in and register", "Enter academic marks and select Bank Preferences", "Upload documents and pay fee", "Print confirmation"],
               "https://ibps.in", "IBPS Official Website", "2026-08-20", False),

    create_opp("exam-rrb-ntpc-2026", "Railway Recruitment Board Non-Technical Categories (RRB NTPC)", "Ministry of Railways (Indian Railways)",
               "exam", "Government Exam", "Recruitment for Station Master, Goods Guard, Senior Clerk, and Commercial Apprentice across railway zones.",
               "Central Railway Employee benefits, Free train passes, Railway Quarters, Level 2 to Level 6 Pay",
               "2026-10-25", False, 54, 18, 33, {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10},
               ["12th", "Diploma", "Graduate", "Post Graduate"], ["Any"], 50.0, None, ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"], ["All India"], ["All"], ["All"],
               ["Aadhaar Card", "10th / 12th Certificate or Degree", "Caste Certificate", "Bank Account details"],
               ["Choose RRB Zone", "Submit online application", "Pay exam fee with partial refund on appearing in CBT", "Print application summary"],
               "https://rrbapply.gov.in", "Indian Railways Portal", "2026-08-24", False),

    create_opp("exam-afcat-2026", "Air Force Common Admission Test (AFCAT 02/2026)", "Indian Air Force (IAF)",
               "exam", "Government Exam", "Commissioned Officer recruitment in Flying and Ground Duty branches of the Indian Air Force.",
               "Commissioned IAF Flying Officer, Level 10 Pay (₹56,100 to ₹1,77,500) + Flying Pay + Defence Perks",
               "2026-09-04", True, 3, 20, 24, {"Commercial Pilot Licence Holders": 2},
               ["Graduate", "Post Graduate"], ["Engineering/Technology", "Science", "General"], 60.0, None, ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"], ["All India"], ["All"], ["All"],
               ["Aadhaar Card", "10+2 Marksheet with Physics and Math", "Graduation Degree (Min 60%)", "Passport Size Photo"],
               ["Register on afcat.cdac.in portal", "Select Flying or Ground Duty preferences", "Pay registration fee ₹550", "Select AFSB Center for interview"],
               "https://afcat.cdac.in", "Indian Air Force Career Portal", "2026-08-15", False),

    create_opp("exam-mpsc-state-services-2026", "Maharashtra State Services Gazetted Combined Exam 2026", "Maharashtra Public Service Commission (MPSC)",
               "exam", "Government Exam", "Recruitment for Group A and B state administrative posts in Maharashtra including Deputy Collector & Tehsildar.",
               "State Gazetted Officer, Class 1 / Class 2 posting in Maharashtra with salary ₹56,100–₹1,77,500/mo",
               "2026-09-22", False, 21, 19, 38, {"OBC": 5, "SC": 5, "ST": 5, "PwD": 7},
               ["Graduate", "Post Graduate", "PhD"], ["Any"], None, None, ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"], ["Maharashtra"], ["All"], ["All"],
               ["Maharashtra Domicile Certificate", "Aadhaar Card", "Degree Certificate", "Non-Creamy Layer Certificate (for OBC/VJNT)"],
               ["Login to mpsconline.gov.in", "Update profile with domicile and caste proof", "Apply for Preliminary Exam", "Pay fee online"],
               "https://mpsc.gov.in", "MPSC Maharashtra Portal", "2026-08-10", False)
])
print("Exams added")

SEED_OPPORTUNITIES.extend([
    create_opp("sch-pm-vidya-lakshmi-2026", "PM Vidya Lakshmi Education Support & Interest Subsidy Scheme 2026", "Ministry of Education & Department of Higher Education",
               "scholarship", "Scholarship", "Central Government initiative providing collateral-free education loans and 3% interest subvention for higher studies in top 860 NIRF institutions.",
               "Full tuition fee coverage up to ₹10 Lakhs with zero collateral + 3% interest subsidy",
               "2026-10-31", False, 60, 17, 35, {},
               ["12th", "Diploma", "Graduate", "Post Graduate"], ["Engineering/Technology", "Medical/Healthcare", "Management", "Science", "Law", "Commerce"], 50.0, 800000.0,
               ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"], ["All India"], ["All"], ["All"],
               ["Admission Letter from NIRF Institution", "Income Certificate (Family income <= ₹8 Lakhs)", "Aadhaar Card of Student & Parent", "10th, 12th / Graduation Marksheet", "Active Bank Account Passbook"],
               ["Register on pmvidyalaxmi.gov.in", "Fill Common Educational Loan Application Form (CELAF)", "Select eligible NIRF institution and loan scheme", "Upload income certificate and marksheets", "Track digital approval from bank"],
               "https://www.pmvidyalaxmi.gov.in", "PM Vidya Lakshmi Portal", "2026-08-25", True),

    create_opp("sch-nsp-post-matric-sc-st-2026", "Post-Matric Scholarship Scheme for SC/ST Students (NSP)", "Ministry of Social Justice and Empowerment",
               "scholarship", "Scholarship", "100% Tuition Fee Waiver and maintenance allowance for SC/ST students studying at post-matriculation level.",
               "100% Tuition Fee Waiver + Annual Maintenance Allowance up to ₹13,500/year directly via DBT",
               "2026-09-30", False, 29, 16, 35, {},
               ["10th", "12th", "Diploma", "Graduate", "Post Graduate", "PhD"], ["Any"], None, 250000.0,
               ["SC", "ST"], ["All India"], ["All"], ["All"],
               ["SC/ST Caste Certificate", "Income Certificate (<= ₹2.5 Lakhs/yr)", "Aadhaar-seeded Bank Account Passbook", "College Bonafide / Fee Receipt", "Previous Year Marksheet"],
               ["Go to National Scholarship Portal (scholarships.gov.in)", "Complete Aadhaar e-KYC verification", "Fill scholarship form under Ministry of Social Justice", "Upload Bonafide and Income certificates", "Submit to Institute Nodal Officer"],
               "https://scholarships.gov.in", "National Scholarship Portal", "2026-08-27", True),

    create_opp("sch-pm-yasasvi-2026", "PM Young Achievers Scholarship Award Scheme (PM YASASVI)", "Ministry of Social Justice & Empowerment / NTA",
               "scholarship", "Scholarship", "Scholarship award for meritorious students from OBC, EBC, and DNT categories studying in top schools/colleges.",
               "₹75,000 to ₹1,25,000 per year directly to student bank account for tuition & hostel expenses",
               "2026-09-18", True, 17, 14, 25, {},
               ["10th", "12th", "Diploma", "Graduate"], ["Any"], 60.0, 250000.0,
               ["OBC", "OBC-NCL", "EWS"], ["All India"], ["All"], ["All"],
               ["OBC / EBC / DNT Category Certificate", "Income Certificate (<= ₹2.5 Lakhs)", "Aadhaar Card", "Marksheet of previous qualifying exam (Min 60%)", "Bank Account Passbook"],
               ["Register on yet.nta.ac.in or NSP Portal", "Fill academic credentials and family income", "Upload category & income certificates", "Submit for verification"],
               "https://yet.nta.ac.in", "NTA PM-YASASVI Portal", "2026-08-20", False),

    create_opp("sch-aicte-pragati-girls-2026", "AICTE Pragati Scholarship for Girl Students 2026", "All India Council for Technical Education (AICTE)",
               "scholarship", "Scholarship", "Empowering young women to pursue technical education (Degree or Diploma) in AICTE-approved institutions.",
               "₹50,000 per annum for every year of study towards college fees, laptop, and books",
               "2026-10-20", False, 49, 16, 28, {},
               ["12th", "Diploma", "Graduate"], ["Engineering/Technology", "Medical/Healthcare", "Science"], None, 800000.0,
               ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"], ["All India"], ["Female"], ["All"],
               ["Admission letter to 1st year Degree/Diploma in AICTE college", "Tuition fee receipt of current session", "Income Certificate (< ₹8 Lakhs)", "Aadhaar Card", "Parent Declaration (Max 2 girls)"],
               ["Register on NSP under AICTE Schemes", "Select Pragati Scholarship Scheme for Girl Students", "Enter AICTE College Permanent ID", "Upload income certificate and fee receipts", "College principal verifies the application"],
               "https://www.aicte-india.org/schemes/students-development-schemes/Pragati", "AICTE Official Portal", "2026-08-26", True),

    create_opp("sch-central-sector-csss-2026", "Central Sector Scheme of Scholarship (CSSS - NSP)", "Department of Higher Education (MoE)",
               "scholarship", "Scholarship", "Merit-cum-means scholarship for top 80th percentile students in 12th Board exams pursuing regular degree courses.",
               "₹12,000/year for Graduation; ₹20,000/year for Post Graduation",
               "2026-10-15", False, 44, 17, 25, {},
               ["12th", "Graduate", "Post Graduate"], ["Any"], 75.0, 450000.0,
               ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"], ["All India"], ["All"], ["All"],
               ["12th Board Marksheet showing > 80th percentile", "Income Certificate (<= ₹4.5 Lakhs)", "College Admission Bonafide", "Aadhaar linked Bank Account"],
               ["Apply online on National Scholarship Portal", "Provide 12th Roll Number and Board name", "Submit institution verification form"],
               "https://scholarships.gov.in", "National Scholarship Portal", "2026-08-22", False)
])
print("Scholarships added")

SEED_OPPORTUNITIES.extend([
    create_opp("scheme-standup-india-2026", "Stand-Up India Scheme for SC, ST and Women Entrepreneurs", "Ministry of Finance (DFS) / SIDBI",
               "scheme", "Government Scheme", "Bank loans between ₹10 Lakhs and ₹1 Crore for setting up greenfield enterprises in manufacturing, services, or trading.",
               "Bank composite loans ₹10 Lakh to ₹1 Crore with concessional interest rates & 15% margin subsidy",
               "2026-12-31", False, 121, 18, 65, {},
               ["10th", "12th", "Diploma", "Graduate", "Post Graduate", "PhD"], ["Any"], None, None,
               ["SC", "ST", "General", "OBC", "EWS"], ["All India"], ["All"], ["All"],
               ["Aadhaar Card and PAN Card", "Proof of SC/ST category (OR Female applicant)", "Detailed Project Report (DPR)", "Land / Lease agreement for unit", "Bank Statement of last 6 months"],
               ["Visit standupmitra.in portal", "Register business proposal & select loan amount", "Choose preferred Scheduled Commercial Bank branch", "Track lead progress online"],
               "https://www.standupmitra.in", "Stand-Up Mitra Portal", "2026-08-12", True),

    create_opp("scheme-pm-svanidhi-2026", "PM Street Vendor AtmaNirbhar Nidhi (PM SVANidhi)", "Ministry of Housing and Urban Affairs (MoHUA)",
               "scheme", "Government Scheme", "Special micro-credit scheme providing working capital loans to urban street vendors, retailers, and artisans with 7% interest subsidy.",
               "Tranches of ₹10,000, ₹20,000 & ₹50,000 collateral-free loan with 7% interest subsidy & cashback",
               "2026-12-31", False, 121, 18, 65, {},
               ["10th", "12th", "Diploma", "Graduate", "Post Graduate"], ["Any"], None, 300000.0,
               ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"], ["All India"], ["All"], ["Self-Employed/Business", "Farmer/Artisan", "Unemployed"],
               ["Aadhaar Card linked with Mobile", "Vending Certificate / ULB Identity Card", "Active Savings Bank Account Passbook", "UPI QR Code details"],
               ["Apply via pmsvanidhi.mohua.gov.in or CSC centers", "Enter mobile number & authenticate with OTP", "Enter ULB reference number", "Receive loan disbursement in 72 hours"],
               "https://pmsvanidhi.mohua.gov.in", "PM SVANidhi Portal", "2026-08-14", False),

    create_opp("scheme-startup-india-seed-fund-2026", "Startup India Seed Fund Scheme (SISFS)", "Department for Promotion of Industry and Internal Trade (DPIIT)",
               "scheme", "Government Scheme", "Financial assistance to early-stage DPIIT-recognized startups for proof of concept, prototype development, and market entry.",
               "Up to ₹20 Lakhs grant for Proof of Concept + up to ₹50 Lakhs debt/convertibles for commercialization",
               "2026-11-30", False, 90, 18, 50, {},
               ["Diploma", "Graduate", "Post Graduate", "PhD"], ["Engineering/Technology", "Science", "Management", "Commerce", "General"], None, None,
               ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"], ["All India"], ["All"], ["All"],
               ["DPIIT Startup Recognition Certificate", "Certificate of Incorporation (CIN / LLP)", "Business Pitch Deck", "Shareholding Pattern (Indian promoters >= 51%)"],
               ["Login to seedfund.startupindia.gov.in", "Fill online startup proposal & milestones", "Select up to 3 approved incubators", "Present to Seed Management Committee"],
               "https://seedfund.startupindia.gov.in", "Startup India SISFS Portal", "2026-08-20", False),

    create_opp("scheme-ladki-bahin-maharashtra-2026", "Mukhyamantri Majhi Ladki Bahin Yojana (Maharashtra)", "Women and Child Development Department, Govt of Maharashtra",
               "scheme", "Government Scheme", "Welfare scheme by Government of Maharashtra providing direct monthly financial assistance to eligible women in the state.",
               "₹1,500 per month (₹18,000 per year) credited directly to beneficiary Aadhaar DBT Bank Account",
               "2026-09-30", False, 29, 21, 65, {},
               ["10th", "12th", "Diploma", "Graduate", "Post Graduate"], ["Any"], None, 250000.0,
               ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"], ["Maharashtra"], ["Female"], ["All"],
               ["Maharashtra Domicile Certificate / Ration Card", "Aadhaar Card", "Income Certificate (< ₹2.5 Lakhs) OR Yellow/Orange Ration Card", "Bank Passbook seeded with Aadhaar DBT"],
               ["Download Nari Shakti Doot App or apply at Setu Suvidha Kendra", "Fill in applicant personal, family, and bank details", "Upload photo of Aadhaar and Ration Card", "Monthly DBT installment initiated directly to account"],
               "https://ladakibahin.maharashtra.gov.in", "Govt of Maharashtra Portal", "2026-08-25", False)
])
print("Schemes added")

SEED_OPPORTUNITIES.extend([
    create_opp("job-pmrf-fellowship-2026", "Prime Minister's Research Fellowship (PMRF) 2026", "Ministry of Education / IIT Madras Coordinating Institute",
               "job_fellowship", "Job / Fellowship", "Prestigious doctoral fellowship designed to attract talent into frontier science & technology research at IISc, IITs, IISERs.",
               "₹70,000 to ₹80,000/month stipend + ₹2,00,000/year Research Contingency Grant",
               "2026-10-10", False, 39, 21, 32, {"OBC": 3, "SC": 5, "ST": 5, "PwD": 5, "Female": 3},
               ["Graduate", "Post Graduate", "PhD"], ["Engineering/Technology", "Science", "Medical/Healthcare"], 80.0, None,
               ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"], ["All India"], ["All"], ["All"],
               ["GATE Scorecard / UGC-NET JRF Certificate / High CGPA proof (>= 8.0)", "Detailed Ph.D. Research Proposal", "Two Letters of Recommendation", "Transcripts of B.Tech / M.Sc / M.Tech"],
               ["Secure admission to Ph.D. program in PMRF Granting Institutions", "Nomination submitted by Institute PMRF Coordinator", "Submit research proposal on PMRF online portal", "National Expert Committee evaluation"],
               "https://www.pmrf.in", "PMRF National Portal", "2026-08-22", True),

    create_opp("job-drdo-jrf-2026", "DRDO Junior Research Fellowship (JRF in Defence Technology)", "Defence Research & Development Organisation (DRDO)",
               "job_fellowship", "Job / Fellowship", "Recruitment of Junior Research Fellows at premier DRDO laboratories (CAIR, ADE, DRDL) in defence electronics & AI.",
               "₹37,000/month + HRA (27%) + Medical facilities + Contingency grant",
               "2026-09-12", True, 11, 21, 28, {"OBC": 3, "SC": 5, "ST": 5, "PwD": 10},
               ["Graduate", "Post Graduate"], ["Engineering/Technology", "Science"], 60.0, None,
               ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"], ["All India"], ["All"], ["All"],
               ["B.E. / B.Tech / M.E. / M.Tech with 1st Division", "Valid GATE Score Card", "Aadhaar Card and Caste Certificate", "CV with project publications"],
               ["Submit online application on rac.gov.in", "Upload GATE scorecard and transcripts", "Attend Technical Interview round", "Security clearance & lab joining"],
               "https://rac.gov.in", "DRDO RAC Portal", "2026-08-24", False),

    create_opp("job-niti-aayog-internship-2026", "NITI Aayog Internship Scheme 2026", "NITI Aayog (National Institution for Transforming India)",
               "job_fellowship", "Job / Fellowship", "Policy research and governance internship for students to contribute directly to national development policy verticals.",
               "Direct involvement with Union Government policy making + Official NITI Aayog Internship Certificate",
               "2026-09-10", True, 9, 18, 30, {},
               ["Graduate", "Post Graduate", "PhD"], ["Engineering/Technology", "Science", "Commerce", "Arts/Humanities", "Law", "Management", "General"], 70.0, None,
               ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"], ["All India"], ["All"], ["All"],
               ["No Objection Certificate (NOC) from College Dean", "College Bonafide Certificate", "12th and Graduation Marksheets (>= 70%)", "Statement of Purpose (500 words)"],
               ["Applications open 1st to 10th of every month on niti.gov.in", "Fill GPA scores and vertical preferences", "Upload institutional NOC & photo ID", "Shortlisting by Vertical Heads"],
               "https://www.niti.gov.in/internship", "NITI Aayog Official Website", "2026-08-28", False),

    create_opp("job-teach-for-india-2026", "Teach For India Fellowship 2026–2028", "Teach For India & Ministry of Education Partner Programs",
               "job_fellowship", "Job / Fellowship", "A transformative 2-year leadership fellowship where graduates serve as full-time teachers in under-resourced schools.",
               "Monthly stipend ₹23,040 + Housing Allowance (₹5,300 to ₹10,000) + Health Insurance",
               "2026-09-25", False, 24, 20, 35, {},
               ["Graduate", "Post Graduate", "PhD"], ["Any"], None, None,
               ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"], ["All India"], ["All"], ["All"],
               ["Graduation Degree Certificate", "Government Photo ID (Aadhaar / Passport)", "Resume / Work Experience Letters"],
               ["Submit online application on teachforindia.org", "Online Assessment Test (situational questions)", "Phone Interview & Assessment Day", "Final offer letter & city placement"],
               "https://www.teachforindia.org", "Teach For India Portal", "2026-08-15", False),

    create_opp("job-sbi-youth-for-india-2026", "SBI Youth for India Fellowship 2026-27", "State Bank of India (SBI) Foundation",
               "job_fellowship", "Job / Fellowship", "A 13-month flagship rural development fellowship for educated urban youth to live and work with rural communities.",
               "Monthly Allowance ₹16,000 + Local Transport Allowance ₹1,000/mo + Readjustment Allowance ₹60,000",
               "2026-10-05", False, 34, 21, 32, {},
               ["Graduate", "Post Graduate", "PhD"], ["Any"], None, None,
               ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"], ["All India"], ["All"], ["All"],
               ["Graduation Degree Certificate", "Aadhaar Card & PAN Card", "Two Academic References"],
               ["Register on youthforindia.org", "Complete Online Registration & Essays", "Personal Interview with SBI Foundation panel", "2-week rural NGO orientation"],
               "https://youthforindia.org", "SBI Foundation Official Website", "2026-08-19", False)
])
print(f"Total opportunities seeded: {len(SEED_OPPORTUNITIES)}")

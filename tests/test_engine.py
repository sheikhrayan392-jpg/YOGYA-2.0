import os
import unittest
from datetime import date
from backend.models import UserProfile, Opportunity, EligibilityRule, calculate_deadline_metrics
from backend.engine import evaluate_eligibility, format_academic_score
from backend.database import db, Database

class TestEligibilityEngine(unittest.TestCase):
    def setUp(self):
        self.opps = {opp.id: opp for opp in db.get_all_opportunities()}

    def test_cgpa_percentage_formatting(self):
        display_cgpa, equiv_pct = format_academic_score("CGPA", 8.4)
        self.assertEqual(display_cgpa, "CGPA: 8.4 / 10")
        self.assertAlmostEqual(equiv_pct, 8.4 * 9.5)

        display_pct, val_pct = format_academic_score("Percentage", 72.5)
        self.assertEqual(display_pct, "Percentage: 72.5%")
        self.assertEqual(val_pct, 72.5)

    def test_age_relaxation_sc_upsc(self):
        # Base UPSC age limit: 21-32. SC gets +5 yrs -> up to 37.
        sc_candidate = UserProfile(
            full_name="Ramesh Kumar", age=35, category="SC",
            highest_qualification="Graduate", education_stream="Arts/Humanities",
            score_type="Percentage", percentage_cgpa=65.0,
            annual_family_income=200000.0, state="Bihar"
        )
        upsc = self.opps.get("exam-upsc-cse-2026")
        res = evaluate_eligibility(sc_candidate, upsc)
        self.assertTrue(res.is_eligible)
        self.assertGreaterEqual(res.match_score, 85)

        # General candidate at 35 exceeds 32 limit
        gen_candidate = UserProfile(
            full_name="Amit Patel", age=35, category="General",
            highest_qualification="Graduate", education_stream="Arts/Humanities",
            score_type="Percentage", percentage_cgpa=65.0,
            annual_family_income=200000.0, state="Gujarat"
        )
        res_gen = evaluate_eligibility(gen_candidate, upsc)
        self.assertFalse(res_gen.is_eligible)

    def test_income_limit_scholarship(self):
        # NSP Post-Matric SC/ST has 2.5L limit
        nsp = self.opps.get("sch-nsp-post-matric-sc-st-2026")
        low_income_sc = UserProfile(
            full_name="Sunita", age=20, category="SC",
            annual_family_income=200000.0, highest_qualification="12th",
            education_stream="Arts/Humanities", state="Madhya Pradesh",
            score_type="Percentage", percentage_cgpa=68.0
        )
        res_low = evaluate_eligibility(low_income_sc, nsp)
        self.assertTrue(res_low.is_eligible)

        high_income_sc = UserProfile(
            full_name="Rohan", age=20, category="SC",
            annual_family_income=500000.0, highest_qualification="12th",
            education_stream="Arts/Humanities", state="Madhya Pradesh",
            score_type="Percentage", percentage_cgpa=68.0
        )
        res_high = evaluate_eligibility(high_income_sc, nsp)
        self.assertFalse(res_high.is_eligible)

    def test_state_specific_scheme(self):
        # Mukhyamantri Majhi Ladki Bahin Yojana is Maharashtra only
        ladki_bahin = self.opps.get("scheme-ladki-bahin-maharashtra-2026")
        maha_woman = UserProfile(
            full_name="Anjali", age=28, gender="Female",
            state="Maharashtra", annual_family_income=150000.0,
            highest_qualification="Graduate", score_type="CGPA", percentage_cgpa=8.0
        )
        res_maha = evaluate_eligibility(maha_woman, ladki_bahin)
        self.assertTrue(res_maha.is_eligible)

        delhi_woman = UserProfile(
            full_name="Pooja", age=28, gender="Female",
            state="Delhi (NCT)", annual_family_income=150000.0,
            highest_qualification="Graduate", score_type="CGPA", percentage_cgpa=8.0
        )
        res_delhi = evaluate_eligibility(delhi_woman, ladki_bahin)
        self.assertFalse(res_delhi.is_eligible)

    def test_comparison_table_generation(self):
        profile = UserProfile(score_type="CGPA", percentage_cgpa=8.4)
        upsc = self.opps.get("exam-upsc-cse-2026")
        res = evaluate_eligibility(profile, upsc)
        self.assertGreater(len(res.comparison_table), 0)
        self.assertIn("Age Limit", [r.criterion for r in res.comparison_table])
        self.assertIn("Employment Status", [r.criterion for r in res.comparison_table])
        edu_row = next(r for r in res.comparison_table if r.criterion == "Education & Qualification")
        self.assertIn("CGPA: 8.4 / 10", edu_row.user_value)
        self.assertNotIn("8.4%", edu_row.user_value)

    def test_employment_status_matching_svanidhi(self):
        # PM SVANidhi allows ["Self-Employed/Business", "Farmer/Artisan", "Unemployed"]
        svanidhi = self.opps.get("scheme-pm-svanidhi-2026")
        vendor = UserProfile(
            full_name="Rajesh Kumar", age=32, gender="Male",
            state="Uttar Pradesh", annual_family_income=150000.0,
            highest_qualification="10th", education_stream="General",
            category="General", employment_status="Self-Employed/Business"
        )
        res = evaluate_eligibility(vendor, svanidhi)
        self.assertTrue(res.is_eligible)
        emp_row = next(r for r in res.comparison_table if r.criterion == "Employment Status")
        self.assertTrue(emp_row.is_satisfied)
        self.assertEqual(emp_row.user_value, "Self-Employed/Business")

    def test_employment_status_non_matching_student_svanidhi(self):
        # A student must NOT be eligible for PM SVANidhi
        svanidhi = self.opps.get("scheme-pm-svanidhi-2026")
        student = UserProfile(
            full_name="Aman Sharma", age=22, gender="Male",
            state="Uttar Pradesh", annual_family_income=150000.0,
            highest_qualification="10th", education_stream="General",
            category="General", employment_status="Student"
        )
        res = evaluate_eligibility(student, svanidhi)
        self.assertFalse(res.is_eligible)
        emp_row = next(r for r in res.comparison_table if r.criterion == "Employment Status")
        self.assertFalse(emp_row.is_satisfied)
        self.assertEqual(emp_row.user_value, "Student")
        self.assertTrue(any("Employment status mismatch" in reason for reason in res.unmet_reasons))

    def test_employment_status_all_allowed(self):
        # When allowed_employment_statuses = ["All"], any status (e.g. Student) passes
        upsc = self.opps.get("exam-upsc-cse-2026")
        student = UserProfile(
            full_name="Neha Patil", age=23, gender="Female",
            state="Maharashtra", annual_family_income=300000.0,
            highest_qualification="Graduate", education_stream="Engineering/Technology",
            score_type="CGPA", percentage_cgpa=8.2,
            category="General", employment_status="Student"
        )
        res = evaluate_eligibility(student, upsc)
        self.assertTrue(res.is_eligible)
        emp_row = next(r for r in res.comparison_table if r.criterion == "Employment Status")
        self.assertTrue(emp_row.is_satisfied)

    def test_deadline_future_positive_days(self):
        ref_date = date(2026, 10, 1)
        future_dl = "2026-10-15"
        days, soon, expired = calculate_deadline_metrics(future_dl, ref_date=ref_date)
        self.assertEqual(days, 14)
        self.assertTrue(soon)
        self.assertFalse(expired)

    def test_deadline_today_zero_days(self):
        ref_date = date(2026, 10, 15)
        today_dl = "2026-10-15"
        days, soon, expired = calculate_deadline_metrics(today_dl, ref_date=ref_date)
        self.assertEqual(days, 0)
        self.assertTrue(soon)
        self.assertFalse(expired)

    def test_deadline_past_negative_expired(self):
        ref_date = date(2026, 10, 20)
        past_dl = "2026-10-15"
        days, soon, expired = calculate_deadline_metrics(past_dl, ref_date=ref_date)
        self.assertEqual(days, -5)
        self.assertFalse(soon)
        self.assertTrue(expired)

    def test_opportunity_refresh_deadline_dynamic(self):
        upsc = self.opps.get("exam-upsc-cse-2026")
        # UPSC deadline is 2026-10-15
        upsc.refresh_deadline(ref_date=date(2026, 10, 5))
        self.assertEqual(upsc.days_left, 10)
        self.assertTrue(upsc.is_closing_soon)
        self.assertFalse(upsc.is_expired)

        upsc.refresh_deadline(ref_date=date(2026, 10, 15))
        self.assertEqual(upsc.days_left, 0)
        self.assertFalse(upsc.is_expired)

        upsc.refresh_deadline(ref_date=date(2026, 10, 25))
        self.assertEqual(upsc.days_left, -10)
        self.assertTrue(upsc.is_expired)
        self.assertFalse(upsc.is_closing_soon)

class TestDatabasePersistence(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        import tempfile
        cls.test_db_dir = tempfile.mkdtemp()
        cls.test_db_path = os.path.join(cls.test_db_dir, "test_persistence.db")

    @classmethod
    def tearDownClass(cls):
        import shutil
        if os.path.exists(cls.test_db_dir):
            try:
                shutil.rmtree(cls.test_db_dir)
            except Exception:
                pass

    def test_fresh_database_has_20_seeds(self):
        # A fresh database should automatically seed the 20 opportunities
        db_instance = Database(db_path=self.test_db_path)
        opps = db_instance.get_all_opportunities()
        self.assertEqual(len(opps), 20)

    def test_opportunity_add_persistence_across_restart(self):
        db1 = Database(db_path=self.test_db_path)
        test_opp = Opportunity(
            id="test-persisted-scheme-1",
            title="National Solar Innovation Scheme",
            organization="Ministry of New and Renewable Energy",
            category="scheme",
            category_label="Government Scheme",
            description="Grant for solar innovation",
            benefit_summary="₹1,00,000 grant",
            deadline="2026-12-31",
            eligibility_rule=EligibilityRule(),
            required_documents=["Aadhaar Card"],
            application_process=["Apply online"],
            official_url="https://mnre.gov.in",
            portal_name="MNRE Portal"
        )
        db1.add_or_update_opportunity(test_opp)

        # Recreate Database instance simulating server restart
        db2 = Database(db_path=self.test_db_path)
        persisted_opp = db2.get_opportunity("test-persisted-scheme-1")
        self.assertIsNotNone(persisted_opp)
        self.assertEqual(persisted_opp.title, "National Solar Innovation Scheme")
        self.assertIsNotNone(persisted_opp.days_left)

    def test_opportunity_delete_persistence_across_restart(self):
        db1 = Database(db_path=self.test_db_path)
        deleted = db1.delete_opportunity("test-persisted-scheme-1")
        self.assertTrue(deleted)

        # Recreate Database instance simulating server restart
        db2 = Database(db_path=self.test_db_path)
        self.assertIsNone(db2.get_opportunity("test-persisted-scheme-1"))

    def test_profile_persistence_across_restart(self):
        db1 = Database(db_path=self.test_db_path)
        updated_profile = UserProfile(
            full_name="Vikrant Malhotra",
            age=27,
            highest_qualification="Post Graduate",
            education_stream="Science"
        )
        db1.save_profile(updated_profile)

        # Recreate Database instance simulating server restart
        db2 = Database(db_path=self.test_db_path)
        loaded_profile = db2.get_profile()
        self.assertEqual(loaded_profile.full_name, "Vikrant Malhotra")
        self.assertEqual(loaded_profile.age, 27)
        self.assertEqual(loaded_profile.highest_qualification, "Post Graduate")

    def test_bookmark_persistence_across_restart(self):
        db1 = Database(db_path=self.test_db_path)
        # Toggle a bookmark
        db1.toggle_bookmark("exam-upsc-cse-2026")

        # Recreate Database instance simulating server restart
        db2 = Database(db_path=self.test_db_path)
        bookmarks = db2.get_bookmarks()
        self.assertIn("exam-upsc-cse-2026", bookmarks)

if __name__ == "__main__":
    unittest.main()

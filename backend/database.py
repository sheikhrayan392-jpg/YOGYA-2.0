import os
import json
import sqlite3
from typing import List, Optional
from contextlib import contextmanager
from backend.models import Opportunity, UserProfile
from backend.seed_data import SEED_OPPORTUNITIES

DEFAULT_DB_PATH = os.path.abspath(os.path.join(os.path.dirname(__file__), "yogya.db"))

class Database:
    def __init__(self, db_path: Optional[str] = None):
        self.db_path = db_path or DEFAULT_DB_PATH
        self._init_db()

    @contextmanager
    def _get_connection(self):
        conn = sqlite3.connect(self.db_path, timeout=10.0)
        conn.row_factory = sqlite3.Row
        try:
            yield conn
            conn.commit()
        except Exception:
            conn.rollback()
            raise
        finally:
            conn.close()

    def _init_db(self):
        with self._get_connection() as conn:
            # 1. Opportunities Table
            conn.execute("""
                CREATE TABLE IF NOT EXISTS opportunities (
                    id TEXT PRIMARY KEY,
                    title TEXT NOT NULL,
                    organization TEXT NOT NULL,
                    category TEXT NOT NULL,
                    category_label TEXT NOT NULL,
                    description TEXT NOT NULL,
                    benefit_summary TEXT NOT NULL,
                    deadline TEXT NOT NULL,
                    eligibility_rule TEXT NOT NULL,
                    required_documents TEXT NOT NULL,
                    application_process TEXT NOT NULL,
                    official_url TEXT NOT NULL,
                    portal_name TEXT NOT NULL,
                    source_type TEXT NOT NULL,
                    is_government INTEGER NOT NULL DEFAULT 1,
                    last_verified_date TEXT NOT NULL,
                    is_demo_data INTEGER NOT NULL DEFAULT 1,
                    featured INTEGER NOT NULL DEFAULT 0
                )
            """)

            # 2. User Profiles Table
            conn.execute("""
                CREATE TABLE IF NOT EXISTS user_profiles (
                    id TEXT PRIMARY KEY,
                    data TEXT NOT NULL,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)

            # 3. Bookmarks Table
            conn.execute("""
                CREATE TABLE IF NOT EXISTS bookmarks (
                    opportunity_id TEXT PRIMARY KEY,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)

            # Seed opportunities if table is empty
            cursor = conn.execute("SELECT COUNT(*) FROM opportunities")
            count = cursor.fetchone()[0]
            if count == 0:
                for opp in SEED_OPPORTUNITIES:
                    rule_dict = opp.eligibility_rule.model_dump() if hasattr(opp.eligibility_rule, "model_dump") else opp.eligibility_rule
                    conn.execute("""
                        INSERT INTO opportunities (
                            id, title, organization, category, category_label,
                            description, benefit_summary, deadline, eligibility_rule,
                            required_documents, application_process, official_url,
                            portal_name, source_type, is_government, last_verified_date,
                            is_demo_data, featured
                        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """, (
                        opp.id, opp.title, opp.organization, opp.category, opp.category_label,
                        opp.description, opp.benefit_summary, opp.deadline,
                        json.dumps(rule_dict),
                        json.dumps(opp.required_documents),
                        json.dumps(opp.application_process),
                        opp.official_url, opp.portal_name, opp.source_type,
                        1 if opp.is_government else 0,
                        opp.last_verified_date,
                        1 if opp.is_demo_data else 0,
                        1 if opp.featured else 0
                    ))

            # Seed default profile if table is empty
            cursor = conn.execute("SELECT COUNT(*) FROM user_profiles WHERE id = 'user_default'")
            if cursor.fetchone()[0] == 0:
                default_profile = UserProfile()
                conn.execute(
                    "INSERT INTO user_profiles (id, data) VALUES ('user_default', ?)",
                    (default_profile.model_dump_json(),)
                )

            # Seed default bookmarks if table is empty
            cursor = conn.execute("SELECT COUNT(*) FROM bookmarks")
            if cursor.fetchone()[0] == 0:
                for b_id in ["exam-ssc-cgl-2026", "sch-pm-vidya-lakshmi-2026"]:
                    conn.execute(
                        "INSERT OR IGNORE INTO bookmarks (opportunity_id) VALUES (?)",
                        (b_id,)
                    )

    def _row_to_opportunity(self, row: sqlite3.Row) -> Opportunity:
        data = {
            "id": row["id"],
            "title": row["title"],
            "organization": row["organization"],
            "category": row["category"],
            "category_label": row["category_label"],
            "description": row["description"],
            "benefit_summary": row["benefit_summary"],
            "deadline": row["deadline"],
            "eligibility_rule": json.loads(row["eligibility_rule"]),
            "required_documents": json.loads(row["required_documents"]),
            "application_process": json.loads(row["application_process"]),
            "official_url": row["official_url"],
            "portal_name": row["portal_name"],
            "source_type": row["source_type"],
            "is_government": bool(row["is_government"]),
            "last_verified_date": row["last_verified_date"],
            "is_demo_data": bool(row["is_demo_data"]),
            "featured": bool(row["featured"]),
        }
        opp = Opportunity.model_validate(data)
        opp.refresh_deadline()
        return opp

    def get_all_opportunities(self) -> List[Opportunity]:
        with self._get_connection() as conn:
            cursor = conn.execute("SELECT * FROM opportunities ORDER BY rowid")
            rows = cursor.fetchall()
            return [self._row_to_opportunity(row) for row in rows]

    def get_opportunity(self, opp_id: str) -> Optional[Opportunity]:
        with self._get_connection() as conn:
            cursor = conn.execute("SELECT * FROM opportunities WHERE id = ?", (opp_id,))
            row = cursor.fetchone()
            if row:
                return self._row_to_opportunity(row)
            return None

    def add_or_update_opportunity(self, opp: Opportunity) -> Opportunity:
        rule_dict = opp.eligibility_rule.model_dump() if hasattr(opp.eligibility_rule, "model_dump") else opp.eligibility_rule
        with self._get_connection() as conn:
            conn.execute("""
                INSERT INTO opportunities (
                    id, title, organization, category, category_label,
                    description, benefit_summary, deadline, eligibility_rule,
                    required_documents, application_process, official_url,
                    portal_name, source_type, is_government, last_verified_date,
                    is_demo_data, featured
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(id) DO UPDATE SET
                    title = excluded.title,
                    organization = excluded.organization,
                    category = excluded.category,
                    category_label = excluded.category_label,
                    description = excluded.description,
                    benefit_summary = excluded.benefit_summary,
                    deadline = excluded.deadline,
                    eligibility_rule = excluded.eligibility_rule,
                    required_documents = excluded.required_documents,
                    application_process = excluded.application_process,
                    official_url = excluded.official_url,
                    portal_name = excluded.portal_name,
                    source_type = excluded.source_type,
                    is_government = excluded.is_government,
                    last_verified_date = excluded.last_verified_date,
                    is_demo_data = excluded.is_demo_data,
                    featured = excluded.featured
            """, (
                opp.id, opp.title, opp.organization, opp.category, opp.category_label,
                opp.description, opp.benefit_summary, opp.deadline,
                json.dumps(rule_dict),
                json.dumps(opp.required_documents),
                json.dumps(opp.application_process),
                opp.official_url, opp.portal_name, opp.source_type,
                1 if opp.is_government else 0,
                opp.last_verified_date,
                1 if opp.is_demo_data else 0,
                1 if opp.featured else 0
            ))
        opp.refresh_deadline()
        return opp

    def delete_opportunity(self, opp_id: str) -> bool:
        with self._get_connection() as conn:
            cursor = conn.execute("DELETE FROM opportunities WHERE id = ?", (opp_id,))
            return cursor.rowcount > 0

    def get_profile(self) -> UserProfile:
        with self._get_connection() as conn:
            cursor = conn.execute("SELECT data FROM user_profiles WHERE id = 'user_default'")
            row = cursor.fetchone()
            if row:
                return UserProfile.model_validate_json(row["data"])
            default_profile = UserProfile()
            conn.execute(
                "INSERT INTO user_profiles (id, data) VALUES ('user_default', ?)",
                (default_profile.model_dump_json(),)
            )
            return default_profile

    def save_profile(self, profile: UserProfile) -> UserProfile:
        with self._get_connection() as conn:
            conn.execute("""
                INSERT INTO user_profiles (id, data, updated_at) 
                VALUES ('user_default', ?, CURRENT_TIMESTAMP)
                ON CONFLICT(id) DO UPDATE SET 
                    data = excluded.data, 
                    updated_at = CURRENT_TIMESTAMP
            """, (profile.model_dump_json(),))
        return profile

    def toggle_bookmark(self, opp_id: str) -> bool:
        with self._get_connection() as conn:
            cursor = conn.execute("SELECT 1 FROM bookmarks WHERE opportunity_id = ?", (opp_id,))
            exists = cursor.fetchone() is not None
            if exists:
                conn.execute("DELETE FROM bookmarks WHERE opportunity_id = ?", (opp_id,))
                return False
            else:
                conn.execute("INSERT INTO bookmarks (opportunity_id) VALUES (?)", (opp_id,))
                return True

    def get_bookmarks(self) -> List[str]:
        with self._get_connection() as conn:
            cursor = conn.execute("SELECT opportunity_id FROM bookmarks ORDER BY rowid")
            rows = cursor.fetchall()
            return [row["opportunity_id"] for row in rows]

db = Database()

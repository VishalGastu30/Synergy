-- Synergy Database CHECK Constraints

ALTER TABLE "activity" ADD CONSTRAINT "chk_activity_dates" CHECK ("end_date" >= "start_date" OR "end_date" IS NULL);
ALTER TABLE "student_skill" ADD CONSTRAINT "chk_student_skill_prof" CHECK ("proficiency_level" >= 0 AND "proficiency_level" <= 1.0);
ALTER TABLE "mentorship_feedback" ADD CONSTRAINT "chk_feedback_rating" CHECK ("rating" BETWEEN 1 AND 5);
ALTER TABLE "mentorship_session" ADD CONSTRAINT "chk_msession_duration" CHECK ("duration_minutes" > 0 OR "duration_minutes" IS NULL);
ALTER TABLE "recruiter_ask" ADD CONSTRAINT "chk_rask_threshold" CHECK ("match_threshold" >= 0 AND "match_threshold" <= 100);
ALTER TABLE "candidate_match" ADD CONSTRAINT "chk_cmatch_percentage" CHECK ("match_percentage" >= 0 AND "match_percentage" <= 100);
ALTER TABLE "readiness_snapshot" ADD CONSTRAINT "chk_rsnap_readiness" CHECK ("readiness_score" >= 0 AND "readiness_score" <= 100);
ALTER TABLE "readiness_snapshot" ADD CONSTRAINT "chk_rsnap_target" CHECK ("target_role_match" >= 0 AND "target_role_match" <= 100 OR "target_role_match" IS NULL);
ALTER TABLE "department_metric_snapshot" ADD CONSTRAINT "chk_dmetrics_velocity" CHECK ("verification_velocity" >= 0);
ALTER TABLE "department_metric_snapshot" ADD CONSTRAINT "chk_dmetrics_readiness" CHECK ("avg_readiness" >= 0 AND "avg_readiness" <= 100);
ALTER TABLE "cohort_risk_assessment" ADD CONSTRAINT "chk_crisk_momentum" CHECK ("momentum_score" >= 0 AND "momentum_score" <= 100);
ALTER TABLE "ai_prediction" ADD CONSTRAINT "chk_aipred_score" CHECK ("score" >= 0 AND "score" <= 1 OR "score" IS NULL);
ALTER TABLE "ai_prediction" ADD CONSTRAINT "chk_aipred_conf" CHECK ("confidence" >= 0 AND "confidence" <= 1 OR "confidence" IS NULL);
ALTER TABLE "ai_recommendation" ADD CONSTRAINT "chk_airec_conf" CHECK ("confidence" >= 0 AND "confidence" <= 1 OR "confidence" IS NULL);

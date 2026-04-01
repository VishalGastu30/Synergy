-- Synergy Database Materialized Views

CREATE MATERIALIZED VIEW mv_student_dashboard AS
SELECT 
    s.user_id as student_id,
    s.readiness_score,
    s.target_role,
    (SELECT COUNT(*) FROM "activity" a WHERE a.student_id = s.user_id AND a.status = 'approved') as verified_activities_count,
    (SELECT COALESCE(AVG(proficiency_level), 0) FROM "student_skill" ss WHERE ss.student_id = s.user_id) as average_skill_score
FROM "student_profile" s;
CREATE UNIQUE INDEX idx_mv_student_dashboard_id ON mv_student_dashboard(student_id);

CREATE MATERIALIZED VIEW mv_faculty_verification_queue AS
SELECT 
    a.id as activity_id,
    a.student_id,
    a.status,
    a.created_at,
    u.name as student_name,
    t.name as activity_type
FROM "activity" a
JOIN "user" u ON a.student_id = u.id
JOIN "activity_type" t ON a.activity_type_id = t.id
WHERE a.status = 'pending';
CREATE UNIQUE INDEX idx_mv_faculty_queue_id ON mv_faculty_verification_queue(activity_id);

-- Synergy Database Partial Indexes

CREATE INDEX idx_activity_status_pending ON "activity"("status") WHERE "status" = 'pending';
CREATE INDEX idx_user_ghost_mode_true ON "student_profile"("user_id") WHERE "ghost_mode" = true;
CREATE INDEX idx_session_active_valid ON "session"("user_id") WHERE "is_revoked" = false AND "expires_at" > NOW();

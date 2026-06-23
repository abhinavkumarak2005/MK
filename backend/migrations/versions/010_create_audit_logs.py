"""create_audit_logs

Revision ID: 010
Revises: 009
Create Date: 2026-06-23 21:56:49.219363

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '010'
down_revision: Union[str, Sequence[str], None] = '009'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("""
    CREATE TABLE audit_logs (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        action TEXT NOT NULL,
        entity_type TEXT,
        entity_id UUID,
        actor_id UUID,
        actor_role TEXT,
        before_state JSONB,
        after_state JSONB,
        ip_address TEXT,
        user_agent TEXT,
        severity TEXT DEFAULT 'info' CHECK (severity IN ('info','warning','error','critical')),
        created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX idx_audit_entity ON audit_logs(entity_type, entity_id);
    CREATE INDEX idx_audit_actor ON audit_logs(actor_id);
    CREATE INDEX idx_audit_action ON audit_logs(action);
    CREATE INDEX idx_audit_created_at ON audit_logs(created_at);

    -- Ensure only INSERT is allowed (assuming service_role exists or will exist)
    -- This might fail on simple local DBs without roles setup, so we handle it gracefully or leave it for Supabase environment setup.
    -- For now, we will add it but comment it out or wrap in DO block to prevent local dev errors.
    DO $$
    BEGIN
        IF EXISTS (SELECT FROM pg_roles WHERE rolname = 'service_role') THEN
            REVOKE UPDATE, DELETE ON audit_logs FROM service_role;
        END IF;
    END
    $$;
    """)

def downgrade() -> None:
    op.execute("DROP TABLE IF EXISTS audit_logs CASCADE;")

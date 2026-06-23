"""create_conflict_rules

Revision ID: 007
Revises: 006
Create Date: 2026-06-23 21:56:47.227109

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '007'
down_revision: Union[str, Sequence[str], None] = '006'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("""
    CREATE TABLE conflict_rules (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        service_a_id UUID NOT NULL REFERENCES services(id),
        service_b_id UUID NOT NULL REFERENCES services(id),
        rule_type TEXT NOT NULL CHECK (rule_type IN (
            'mutual_exclusion','session_exclusive','a_blocks_b','requires_approval'
        )),
        direction TEXT DEFAULT 'bidirectional' CHECK (direction IN ('bidirectional','a_to_b')),
        notice_text TEXT,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMPTZ DEFAULT NOW()
    );
    """)

def downgrade() -> None:
    op.execute("DROP TABLE IF EXISTS conflict_rules CASCADE;")

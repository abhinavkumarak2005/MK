"""create_calendar_dates

Revision ID: 008
Revises: 007
Create Date: 2026-06-23 21:56:47.902934

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '008'
down_revision: Union[str, Sequence[str], None] = '007'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("""
    CREATE TABLE calendar_dates (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        date DATE UNIQUE NOT NULL,
        status TEXT DEFAULT 'open' CHECK (status IN ('open','blocked','partial')),
        notes TEXT,
        notes_tamil TEXT,
        allowed_service_ids JSONB DEFAULT '[]',
        created_by UUID REFERENCES users(id),
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX idx_calendar_date ON calendar_dates(date);
    """)

def downgrade() -> None:
    op.execute("DROP TABLE IF EXISTS calendar_dates CASCADE;")

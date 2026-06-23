"""create_slot_inventory

Revision ID: 003
Revises: 002
Create Date: 2026-06-23 21:56:44.455960

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '003'
down_revision: Union[str, Sequence[str], None] = '002'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("""
    CREATE TABLE slot_inventory (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        service_id UUID NOT NULL REFERENCES services(id),
        date DATE NOT NULL,
        session TEXT DEFAULT 'na',
        total_capacity INTEGER NOT NULL,
        confirmed_count INTEGER DEFAULT 0 CHECK (confirmed_count >= 0),
        pending_count INTEGER DEFAULT 0 CHECK (pending_count >= 0),
        is_blocked BOOLEAN DEFAULT FALSE,
        block_reason TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW(),
        UNIQUE (service_id, date, session)
    );
    CREATE INDEX idx_slot_service_date ON slot_inventory(service_id, date);
    CREATE INDEX idx_slot_date ON slot_inventory(date);
    """)

def downgrade() -> None:
    op.execute("DROP TABLE IF EXISTS slot_inventory CASCADE;")

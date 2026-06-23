"""create_services

Revision ID: 002
Revises: 001
Create Date: 2026-06-23 21:56:43.738503

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '002'
down_revision: Union[str, Sequence[str], None] = '001'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("""
    CREATE TABLE services (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name TEXT NOT NULL,
        name_tamil TEXT,
        category TEXT CHECK (category IN ('archanai','homam','seva','chariot','annadhanam','special')),
        description TEXT,
        description_tamil TEXT,
        price_paise INTEGER NOT NULL,
        max_persons INTEGER DEFAULT 5,
        advance_booking_days INTEGER DEFAULT 1,
        session TEXT CHECK (session IN ('morning','evening','both','na')) DEFAULT 'na',
        is_active BOOLEAN DEFAULT TRUE,
        image_url TEXT,
        sort_order INTEGER DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    """)

def downgrade() -> None:
    op.execute("DROP TABLE IF EXISTS services CASCADE;")

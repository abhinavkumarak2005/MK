"""create_users

Revision ID: 001
Revises: 
Create Date: 2026-06-23 21:56:43.006452

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '001'
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("""
    CREATE TABLE users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        phone TEXT UNIQUE,
        email TEXT UNIQUE,
        full_name TEXT,
        role TEXT DEFAULT 'devotee' CHECK (role IN ('devotee','staff','admin','super_admin')),
        is_active BOOLEAN DEFAULT TRUE,
        totp_secret TEXT,
        totp_enabled BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX idx_users_phone ON users(phone);
    CREATE INDEX idx_users_email ON users(email);
    """)

def downgrade() -> None:
    op.execute("DROP TABLE IF EXISTS users CASCADE;")

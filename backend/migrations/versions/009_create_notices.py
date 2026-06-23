"""create_notices

Revision ID: 009
Revises: 008
Create Date: 2026-06-23 21:56:48.558444

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '009'
down_revision: Union[str, Sequence[str], None] = '008'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("""
    CREATE TABLE notices (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        title TEXT NOT NULL,
        title_tamil TEXT,
        body TEXT NOT NULL,
        body_tamil TEXT,
        category TEXT CHECK (category IN ('general','booking','holiday','event','urgent')) DEFAULT 'general',
        priority INTEGER DEFAULT 0,
        status TEXT DEFAULT 'draft' CHECK (status IN ('draft','scheduled','active','expired')),
        published_at TIMESTAMPTZ,
        expires_at TIMESTAMPTZ,
        created_by UUID REFERENCES users(id),
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX idx_notices_status ON notices(status);
    CREATE INDEX idx_notices_published_at ON notices(published_at);
    """)

def downgrade() -> None:
    op.execute("DROP TABLE IF EXISTS notices CASCADE;")

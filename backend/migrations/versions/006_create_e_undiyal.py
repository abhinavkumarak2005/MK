"""create_e_undiyal

Revision ID: 006
Revises: 005
Create Date: 2026-06-23 21:56:46.538839

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '006'
down_revision: Union[str, Sequence[str], None] = '005'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("""
    CREATE TABLE e_undiyal_transactions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        transaction_reference TEXT UNIQUE NOT NULL,
        user_id UUID REFERENCES users(id),
        donor_name TEXT NOT NULL,
        donor_phone TEXT,
        donor_email TEXT,
        amount_paise INTEGER NOT NULL,
        donation_category TEXT,
        status TEXT DEFAULT 'initiated' CHECK (status IN (
            'initiated','success','failed','refunded'
        )),
        tax_certificate_eligible BOOLEAN DEFAULT TRUE,
        certificate_status TEXT DEFAULT 'pending_details' CHECK (certificate_status IN (
            'pending_details','processing','ready','dispatched','delivered'
        )),
        delivery_mode TEXT CHECK (delivery_mode IN ('in_person','courier')),
        donor_location_type TEXT CHECK (donor_location_type IN ('local','domestic','international')),
        donor_address JSONB,
        certificate_number TEXT UNIQUE,
        certificate_url TEXT,
        courier_tracking_id TEXT,
        courier_partner TEXT,
        dispatched_at TIMESTAMPTZ,
        details_submitted_at TIMESTAMPTZ,
        certificate_issued_by UUID REFERENCES users(id),
        certificate_issued_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX idx_e_undiyal_user_id ON e_undiyal_transactions(user_id);
    CREATE INDEX idx_e_undiyal_status ON e_undiyal_transactions(status);
    CREATE INDEX idx_e_undiyal_cert_status ON e_undiyal_transactions(certificate_status);
    """)

def downgrade() -> None:
    op.execute("DROP TABLE IF EXISTS e_undiyal_transactions CASCADE;")

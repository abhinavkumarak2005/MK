"""create_payments

Revision ID: 005
Revises: 004
Create Date: 2026-06-23 21:56:45.874873

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '005'
down_revision: Union[str, Sequence[str], None] = '004'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("""
    CREATE TABLE payments (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        booking_id UUID REFERENCES bookings(id),
        e_undiyal_id UUID,
        gateway_order_id TEXT UNIQUE NOT NULL,
        gateway_payment_id TEXT,
        gateway_refund_id TEXT,
        amount_paise INTEGER NOT NULL,
        currency TEXT DEFAULT 'INR',
        status TEXT DEFAULT 'initiated' CHECK (status IN (
            'initiated','success','failed','refunded','expired'
        )),
        payment_method TEXT,
        paid_at TIMESTAMPTZ,
        refunded_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX idx_payments_gateway_order_id ON payments(gateway_order_id);
    CREATE INDEX idx_payments_booking_id ON payments(booking_id);
    """)

def downgrade() -> None:
    op.execute("DROP TABLE IF EXISTS payments CASCADE;")

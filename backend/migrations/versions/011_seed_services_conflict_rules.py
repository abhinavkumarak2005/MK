"""seed_services_conflict_rules

Revision ID: 011
Revises: 010
Create Date: 2026-06-23 21:56:49.865855

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '011'
down_revision: Union[str, Sequence[str], None] = '010'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("""
    INSERT INTO services (id, name, category, price_paise, advance_booking_days, max_persons, session) VALUES
    ('11111111-1111-1111-1111-111111111111', 'Moolavar Abishegam', 'archanai', 100000, 1, 30, 'na'),
    ('22222222-2222-2222-2222-222222222222', 'Ganapathy Homam', 'homam', 500000, 5, 5, 'na'),
    ('33333333-3333-3333-3333-333333333333', 'Kaapu (Sandhana Kaappu)', 'seva', 250000, 1, 5, 'na'),
    ('44444444-4444-4444-4444-444444444444', 'Kaapu (Vennai Kaappu)', 'seva', 250000, 1, 5, 'na'),
    ('55555555-5555-5555-5555-555555555555', 'Kavasam', 'seva', 150000, 1, 5, 'na'),
    ('66666666-6666-6666-6666-666666666666', 'Gold Chariot', 'chariot', 1000000, 1, 5, 'both'),
    ('77777777-7777-7777-7777-777777777777', 'Silver Chariot', 'chariot', 750000, 1, 5, 'both'),
    ('88888888-8888-8888-8888-888888888888', 'Urchavar Thirukalyanam', 'special', 2000000, 1, 5, 'morning'),
    ('99999999-9999-9999-9999-999999999999', 'Annadhanam (Prasadha Thonnai)', 'annadhanam', 0, 1, 5, 'na'),
    ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Annadhanam (Meals)', 'annadhanam', 0, 1, 1, 'na');

    INSERT INTO conflict_rules (service_a_id, service_b_id, rule_type, direction) VALUES
    ('33333333-3333-3333-3333-333333333333', '55555555-5555-5555-5555-555555555555', 'mutual_exclusion', 'bidirectional'),
    ('44444444-4444-4444-4444-444444444444', '55555555-5555-5555-5555-555555555555', 'mutual_exclusion', 'bidirectional'),
    ('88888888-8888-8888-8888-888888888888', '66666666-6666-6666-6666-666666666666', 'a_blocks_b', 'a_to_b'),
    ('22222222-2222-2222-2222-222222222222', '66666666-6666-6666-6666-666666666666', 'requires_approval', 'bidirectional');
    """)

def downgrade() -> None:
    op.execute("DELETE FROM conflict_rules;")
    op.execute("DELETE FROM services;")

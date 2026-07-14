from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Text
from sqlalchemy import DateTime
from sqlalchemy.sql import func

from app.database.connection import Base


class Interaction(Base):

    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    hcp_name = Column(String)

    interaction_type = Column(String)

    hospital = Column(String)

    specialization = Column(String)

    date = Column(String)

    time = Column(String)

    attendees = Column(Text)

    topics = Column(Text)

    materials = Column(Text)

    samples = Column(String)

    sentiment = Column(String)

    outcome = Column(Text)

    follow_up = Column(Text)

    summary = Column(Text)

    next_best_action = Column(Text)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )
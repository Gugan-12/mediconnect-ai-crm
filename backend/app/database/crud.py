from app.database.models import Interaction


def save_interaction(db, data):

    interaction = Interaction(

        hcp_name=data["hcpName"],

        interaction_type=data["interactionType"],

        hospital=data["hospital"],

        specialization=data["specialization"],

        date=data["date"],

        time=data["time"],

        attendees=data["attendees"],

        topics=data["topics"],

        materials=",".join(data["materials"]),

        samples=data["samples"],

        sentiment=data["sentiment"],

        outcome=data["outcome"],

        follow_up=data["followUp"],

        summary=data["summary"],

        next_best_action=data["nextBestAction"]

    )

    db.add(interaction)

    db.commit()

    db.refresh(interaction)

    return interaction
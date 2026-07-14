from app.langgraph.graph import graph

from app.database.connection import SessionLocal
from app.database.crud import save_interaction


def analyze_interaction(notes: str):

    initial_state = {

        "notes": notes,

        "llm_output": {},

        "hcp_name": "",
        "interaction_type": "",
        "hospital": "",
        "specialization": "",
        "date": "",
        "time": "",
        "attendees": "",
        "topics": "",
        "materials": [],
        "samples": "",
        "sentiment": "",
        "outcome": "",
        "follow_up": "",
        "summary": "",
        "next_best_action": ""

    }

    # Run LangGraph
    result = graph.invoke(initial_state)

    # Prepare response for frontend
    response = {

        "hcpName": result["hcp_name"],
        "interactionType": result["interaction_type"],
        "hospital": result["hospital"],
        "specialization": result["specialization"],
        "date": result["date"],
        "time": result["time"],
        "attendees": result["attendees"],
        "topics": result["topics"],
        "materials": result["materials"],
        "samples": result["samples"],
        "sentiment": result["sentiment"],
        "outcome": result["outcome"],
        "followUp": result["follow_up"],
        "summary": result["summary"],
        "nextBestAction": result["next_best_action"]

    }

    # Save to PostgreSQL
    db = SessionLocal()

    try:
        save_interaction(db, response)
    finally:
        db.close()

    # Return to React
    return response
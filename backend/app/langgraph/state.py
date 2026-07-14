from typing import TypedDict, List, Dict, Any


class InteractionState(TypedDict):
    notes: str

    llm_output: Dict[str, Any]

    hcp_name: str
    interaction_type: str
    hospital: str
    specialization: str
    date: str
    time: str
    attendees: str
    topics: str
    materials: List[str]
    samples: str
    sentiment: str
    outcome: str
    follow_up: str
    summary: str
    next_best_action: str
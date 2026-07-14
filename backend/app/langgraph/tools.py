from langchain_core.tools import tool

from app.services.groq_service import extract_interaction

from app.database.mock_hcp import HCP_DATABASE

# -----------------------------
# Tool 1
# -----------------------------


@tool
def search_hcp(name: str):

    """
    Search doctor in CRM.
    """

    for doctor in HCP_DATABASE:

        if doctor["name"].lower() == name.lower():

            return doctor

    return {
        "crm_id": None,
        "name": name,
        "hospital": "",
        "specialization": "",
        "city": ""
    }

# -----------------------------
# Tool 2
# -----------------------------

@tool
def log_interaction(notes: str):
    """
    Extract structured interaction.
    """

    return extract_interaction(notes)


# -----------------------------
# Tool 3
# -----------------------------

@tool
def generate_summary(data: dict):
    """
    Generate CRM summary.
    """

    return data["summary"]


# -----------------------------
# Tool 4
# -----------------------------

@tool
def analyze_sentiment(data: dict):
    """
    Return doctor sentiment.
    """

    return data["sentiment"]


# -----------------------------
# Tool 5
# -----------------------------

@tool
def suggest_next_action(data: dict):
    """
    Return next action.
    """

    return data["next_best_action"]



from langchain_core.tools import tool


@tool
def edit_interaction(existing_data: dict, user_instruction: str):

    """
    Modify an existing interaction.
    """

    if "hospital" in user_instruction.lower():

        existing_data["hospital"] = "KMCH Hospital"

    return existing_data
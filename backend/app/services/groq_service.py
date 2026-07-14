import json
from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage

from app.config import GROQ_API_KEY, MODEL_NAME


llm = ChatGroq(
    api_key=GROQ_API_KEY,
    model=MODEL_NAME,
    temperature=0
)


def extract_interaction(notes: str):

    prompt = f"""
You are an AI CRM assistant for pharmaceutical sales representatives.

Extract ONLY valid JSON.

Required JSON structure:

{{
"hcp_name":"",
"interaction_type":"",
"hospital":"",
"specialization":"",
"date":"",
"time":"",
"attendees":"",
"topics":"",
"materials":[],
"samples":"",
"sentiment":"",
"outcome":"",
"follow_up":"",
"summary":"",
"next_best_action":""
}}

Interaction:

{notes}

Only return JSON.
"""

    response = llm.invoke(
        [HumanMessage(content=prompt)]
    )

    content = response.content

# Remove markdown if Groq returns ```json
    content = content.replace("```json", "").replace("```", "").strip()

    return json.loads(content)

from langgraph.graph import StateGraph, END

from app.langgraph.state import InteractionState

from app.langgraph.tools import (
    search_hcp,
    log_interaction,
    generate_summary,
    analyze_sentiment,
    suggest_next_action
)


def search_node(state: InteractionState):

    search_hcp.invoke({
    "name": state["hcp_name"]
})

    return state


def log_node(state):

    result = log_interaction.invoke(
        {"notes": state["notes"]}
    )

    state["llm_output"] = result

    state["hcp_name"] = result.get("hcp_name", "")
    state["interaction_type"] = result.get("interaction_type", "")
    state["hospital"] = result.get("hospital", "")
    state["specialization"] = result.get("specialization", "")
    state["date"] = result.get("date", "")
    state["time"] = result.get("time", "")
    state["attendees"] = result.get("attendees", "")
    state["topics"] = result.get("topics", "")
    state["materials"] = result.get("materials", [])
    state["samples"] = result.get("samples", "")
    state["sentiment"] = result.get("sentiment", "")
    state["outcome"] = result.get("outcome", "")
    state["follow_up"] = result.get("follow_up", "")
    state["summary"] = result.get("summary", "")
    state["next_best_action"] = result.get("next_best_action", "")

    return state

def summary_node(state: InteractionState):

    generate_summary.invoke(
        {"data": state["llm_output"]}
    )

    return state


def sentiment_node(state: InteractionState):

    analyze_sentiment.invoke(
        {"data": state["llm_output"]}
    )

    return state


def action_node(state: InteractionState):

    suggest_next_action.invoke(
        {"data": state["llm_output"]}
    )

    return state


builder = StateGraph(InteractionState)

builder.add_node("search", search_node)

builder.add_node("log", log_node)

builder.add_node("summary", summary_node)

builder.add_node("sentiment", sentiment_node)

builder.add_node("action", action_node)

builder.set_entry_point("log")

builder.add_edge("log", "search")

builder.add_edge("search", "summary")

builder.add_edge("summary", "sentiment")

builder.add_edge("sentiment", "action")

builder.add_edge("action", END)

graph = builder.compile()
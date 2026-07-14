import "./InteractionTabs.css";

function InteractionTabs({ activeTab, setActiveTab }) {
  return (
    <div className="interaction-tabs">
      <button
        className={activeTab === "form" ? "active" : ""}
        onClick={() => setActiveTab("form")}
      >
        📝 Structured Form
      </button>

      <button
        className={activeTab === "chat" ? "active" : ""}
        onClick={() => setActiveTab("chat")}
      >
        🤖 AI Conversation
      </button>
    </div>
  );
}

export default InteractionTabs;
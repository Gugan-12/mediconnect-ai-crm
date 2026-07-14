import "./InteractionForm.css";
import { useInteraction } from "../../context/InteractionContext";

function InteractionForm() {

    const { interaction } = useInteraction();

  return (
    <div className="interaction-form">

      <div className="form-header">
        <div>
          <h2>Interaction Details</h2>
          <p>AI extracted information will appear here.</p>
        </div>

        <span className="status waiting">Waiting for AI</span>
      </div>

      <div className="crm-card">

        {/* ---------------- BASIC DETAILS ---------------- */}

        <div className="section-title">
          <h3>HCP Information</h3>
        </div>

        <div className="grid-2">

          <div className="field">
            <label>HCP Name</label>
            <input

            value={interaction.hcpName || ""}

            placeholder="Waiting for AI..."

            readOnly

            />
          </div>

          <div className="field">
            <label>Interaction Type</label>
            <input

            value={interaction.interactionType || ""}

            placeholder="Waiting for AI..."

            readOnly

            />
          </div>

          <div className="field">
            <label>Date</label>
            <input

            value={interaction.date || ""}

            placeholder="Waiting for AI..."

            readOnly

            />
          </div>

          <div className="field">
            <label>Time</label>
            <input

            value={interaction.time || ""}

            placeholder="Waiting for AI..."

            readOnly

            />
          </div>

        </div>

        <hr />

        {/* ---------------- ATTENDEES ---------------- */}

        <div className="section-title">
          <h3>Attendees</h3>
        </div>

        <textarea
          rows="2"
          value={interaction.attendees || ""}
          readOnly
        />

        <hr />

        {/* ---------------- TOPICS ---------------- */}

        <div className="section-title">
          <h3>Topics Discussed</h3>
        </div>

        <textarea

        value={interaction.topics || ""}

        readOnly

/>

        <hr />

        {/* ---------------- MATERIALS ---------------- */}

        <div className="section-title">
          <h3>Materials Shared</h3>
        </div>

        <div className="chip-container">

            {(interaction.materials || []).map((item, index) => (
            <span key={index} className="chip">
            {item}
            </span>
            ))}

        </div>

        <hr />

        {/* ---------------- SAMPLES ---------------- */}

        <div className="section-title">
          <h3>Samples Distributed</h3>
        </div>

        <textarea
          rows="2"
          value={interaction.samples || ""}
          readOnly
        />

        <hr />

        {/* ---------------- SENTIMENT ---------------- */}

        <div className="section-title">
          <h3>Observed / Inferred HCP Sentiment</h3>
        </div>

        <div className="sentiment">

            <div
                className={`sentiment-card ${
                interaction.sentiment
                ? interaction.sentiment.toLowerCase()
                : ""
                }`}
            >

            {
            
            interaction.sentiment
            
            ?
            
            interaction.sentiment
            
            :
            
            "Waiting..."
            
            }

            </div>

        </div>

        <hr />

        {/* ---------------- OUTCOME ---------------- */}

        <div className="section-title">
          <h3>Outcome</h3>
        </div>

        <textarea

        value={interaction.outcome || ""}

        readOnly

        />
        <hr />

        {/* ---------------- FOLLOW-UP ---------------- */}

        <div className="section-title">
          <h3>Follow-up Action</h3>
        </div>

        <textarea
          rows="3"
          value={interaction.followUp || ""}
          readOnly
        />

        <hr />

        {/* ---------------- SUMMARY ---------------- */}

        <div className="section-title">
          <h3>AI Generated Summary</h3>
        </div>

        <textarea

        value={interaction.summary  || ""}

        readOnly

        />

      </div>

      <div className="footer">

        <button className="save-btn">
          Save Interaction
        </button>

      </div>

    </div>
  );
}

export default InteractionForm;
import MainLayout from "../components/layout/MainLayout";
import InteractionForm from "../components/interaction/InteractionForm";
import AIAssistant from "../components/interaction/AIAssistant";
import "./LogInteraction.css";

function LogInteraction() {
  return (
    <MainLayout>
      <div className="log-page">

        <div className="page-header">

          <div>
            <h1>Log HCP Interaction</h1>
            <p>
              AI-assisted interaction logging for Healthcare Professionals
            </p>
          </div>

        </div>

        <div className="content-grid">

          <div className="form-section">

            <InteractionForm />

          </div>

          <div className="assistant-section">

            <AIAssistant />

          </div>

        </div>

      </div>
    </MainLayout>
  );
}

export default LogInteraction;
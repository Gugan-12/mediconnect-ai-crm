import { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./AIAssistant.css";
import { useInteraction } from "../../context/InteractionContext";

function AIAssistant() {

    const { setInteraction } = useInteraction();

    const [userInput, setUserInput] = useState("");

    const [messages, setMessages] = useState([
        {
            sender: "ai",
            text: "👋 Hello! Describe today's HCP interaction."
        }
    ]);

    const chatEndRef = useRef(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages]);

    const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    const analyzeInteraction = async () => {

        if (!userInput.trim()) return;

        // Add user message
        setMessages(prev => [
            ...prev,
            {
                sender: "user",
                text: userInput
            }
        ]);

        try {

            // Show first AI message
            setMessages(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: "🔍 Searching HCP Database..."
                }
            ]);

            const response = await axios.post(
                "http://127.0.0.1:8000/api/interactions/analyze",
                {
                    notes: userInput
                }
            );

            // Populate CRM Form
            setInteraction(response.data);

            await wait(700);

            setMessages(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: "✅ HCP Found in CRM"
                }
            ]);

            await wait(700);

            setMessages(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: "📝 Extracting interaction details..."
                }
            ]);

            await wait(700);

            setMessages(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: "📄 Generating structured summary..."
                }
            ]);

            await wait(700);

            setMessages(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: `😊 Sentiment Detected: ${response.data.sentiment}`
                }
            ]);

            await wait(700);

            setMessages(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: `🚀 Follow-up: ${response.data.followUp}`
                }
            ]);

            await wait(700);

            setMessages(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: "💾 Saving interaction to PostgreSQL..."
                }
            ]);

            await wait(700);

            setMessages(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: "🎉 Interaction logged successfully!"
                }
            ]);

            setUserInput("");

        } catch (error) {

            console.error(error);

            setMessages(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: "❌ Failed to analyze interaction."
                }
            ]);

        }

    };

    return (

        <div className="assistant">

            <div className="assistant-header">

                <h2>🤖 AI Assistant</h2>

                <p>Log interaction details here via chat</p>

            </div>

            {/* Chat Messages */}

            <div className="chat-box">

                {
                    messages.map((msg, index) => (

                        <div
                            key={index}
                            className={`message ${msg.sender}`}
                        >

                            {msg.text}

                        </div>

                    ))
                }

                <div ref={chatEndRef}></div>

            </div>

            {/* Input Area */}

            <div className="chat-input">

                <textarea

                    rows="4"

                    value={userInput}

                    onChange={(e) => setUserInput(e.target.value)}

                    placeholder="Describe today's interaction..."

                />

                <button

                    className="analyze-btn"

                    onClick={analyzeInteraction}

                >

                    Analyze Interaction

                </button>

            </div>

        </div>

    );

}

export default AIAssistant;
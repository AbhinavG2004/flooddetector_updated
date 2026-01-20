import { useState } from "react";

export default function Chatbot({ lat, lng, risk }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);  // New loading state
  const [error, setError] = useState(null); // New error state for handling API errors

  const sendQuestion = async () => {
    if (!question) return; // Do not send empty question

    // Add user message to the chat
    const userMsg = { from: "user", text: question };
    setMessages((prev) => [...prev, userMsg]);

    // Set loading state to true while awaiting response
    setLoading(true);
    setError(null); // Reset error message before sending new request

    try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          flood_risk: risk,
          latitude: lat,
          longitude: lng,
        }),
      });

      // Check if the response is successful
      if (!response.ok) {
        throw new Error("Failed to fetch response from chatbot.");
      }

      const data = await response.json();

      // Add bot message to the chat
      const botMsg = { from: "bot", text: data.answer };
      setMessages((prev) => [...prev, botMsg]);

      setQuestion(""); // Clear the input after sending
    } catch (error) {
      // Handle any errors from the API request
      setError("Sorry, there was an issue fetching the response. Please try again.");
    } finally {
      setLoading(false); // Reset loading state after response
    }
  };

  return (
    <div style={{ marginTop: "30px", border: "1px solid #ccc", padding: "15px" }}>
      <h3>🤖 Flood Assistant</h3>

      {/* Display chat messages */}
      <div style={{ maxHeight: "200px", overflowY: "auto", marginBottom: "10px" }}>
        {messages.map((msg, i) => (
          <p key={i}>
            <b>{msg.from === "user" ? "You" : "Bot"}:</b> {msg.text}
          </p>
        ))}
      </div>

      {/* Display error message if any */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Text input for the question */}
      <input
        type="text"
        value={question}
        placeholder="Ask about flood risk, safety, etc..."
        onChange={(e) => setQuestion(e.target.value)}
        style={{ width: "80%", marginRight: "5px" }}
      />

      {/* Send button */}
      <button onClick={sendQuestion} disabled={loading}>
        {loading ? "Sending..." : "Send"}
      </button>
    </div>
  );
}

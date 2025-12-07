"use client";
import { useState } from "react";

export default function QueryForm() {
  const [q, setQ] = useState("");
  const [ans, setAns] = useState(null);
  const [loading, setLoading] = useState(false);

  async function sendQuery() {
    setLoading(true);
    const response = await fetch("/api/ai-route", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: q }),
    });

    const data = await response.json();
    setAns(data.answer);
    setLoading(false);
  }

  return (
    <div>
      <textarea
        rows={4}
        cols={60}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="e.g., What is the weather in Mumbai?"
      />

      <br />
      <br />

      <button onClick={sendQuery} disabled={loading || !q}>
        {loading ? "Processing..." : "Ask"}
      </button>

      <div style={{ marginTop: "20px" }}>
        <h3>Answer:</h3>
        <p>{ans ?? "No answer yet"}</p>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from "react";

const Dashboard = () => {
  const [time, setTime] = useState(0);
  const [switches, setSwitches] = useState(0);
  const [alert, setAlert] = useState(false);
  const [suggestion, setSuggestion] = useState("");
  const [thoughtType, setThoughtType] = useState("");
  const [priorityTask, setPriorityTask] = useState("");
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState("");

  // ⏱ Timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((t) => t + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // 🔄 Tab Tracking
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        setSwitches((s) => s + 1);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // 🧠 Score
  const addictionScore = time * 2 + switches * 5;

  // 🚨 Alert
  useEffect(() => {
    setAlert(addictionScore > 50);
  }, [addictionScore]);

  // 🧠 Thought Type
  useEffect(() => {
    if (addictionScore < 30) {
      setThoughtType("Focused");
    } else if (addictionScore < 60) {
      setThoughtType("Mild Distraction");
    } else if (addictionScore < 90) {
      setThoughtType("Heavy Distraction");
    } else {
      setThoughtType("Burnout");
    }
  }, [addictionScore]);

  // 🤖 Suggestions + Priority
  useEffect(() => {
    if (thoughtType === "Focused") {
      setSuggestion("✅ Stay consistent. Continue your task.");
      setPriorityTask("High Priority Task 🚀");
    } else if (thoughtType === "Mild Distraction") {
      setSuggestion("⚠️ Try Pomodoro (25 min focus).");
      setPriorityTask("Resume Important Task 🎯");
    } else if (thoughtType === "Heavy Distraction") {
      setSuggestion("🚨 Close unnecessary tabs.");
      setPriorityTask("Return to Core Work 💼");
    } else {
      setSuggestion("🧘 Take a break.");
      setPriorityTask("Rest & Reset 💤");
    }
  }, [thoughtType]);

  // 🤖 Chatbot
  const handleSend = () => {
    if (!input.trim()) return;

    let reply = "";

    if (input.toLowerCase().includes("focus")) {
      reply = "Try Pomodoro: 25 min focus + 5 min break.";
    } else if (input.toLowerCase().includes("tired")) {
      reply = "Take a short break and hydrate.";
    } else if (addictionScore > 60) {
      reply = "You seem distracted. Close extra tabs.";
    } else {
      reply = "You're doing great. Stay consistent!";
    }

    setChat((prev) => [...prev, { user: input, bot: reply }]);
    setInput("");
  };

  // 🎨 State Color
  const getColor = () => {
    if (thoughtType === "Focused") return "green";
    if (thoughtType === "Mild Distraction") return "gold";
    if (thoughtType === "Heavy Distraction") return "orange";
    return "red";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "30px",
        color: "white",
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
        fontFamily: "Arial"
      }}
    >
      <h1>🧠 AI Attention Defender</h1>

      {/* Stats */}
      <div
        style={{
          padding: "20px",
          borderRadius: "15px",
          background: "rgba(255,255,255,0.1)"
        }}
      >
        <h2>⏱ Time: {time}s</h2>
        <h2>🔄 Tab Switches: {switches}</h2>
        <h2>🔥 Score: {addictionScore}</h2>
        <h2 style={{ color: getColor() }}>🧠 State: {thoughtType}</h2>
      </div>
      <button
  onClick={() => {
    setTime(0);
    setSwitches(0);
  }}
  style={{
    marginTop: "15px",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer"
  }}
>
  🔄 Reset Session
</button>

      {/* Suggestions */}
      <h3 style={{ marginTop: "20px" }}>🤖 {suggestion}</h3>
      <h3>📌 Priority: {priorityTask}</h3>

      {/* Alert */}
      {alert && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            background: "red",
            borderRadius: "10px"
          }}
        >
          ⚠️ Distraction loop detected!
        </div>
      )}

      {/* Chatbot */}
      <div
        style={{
          marginTop: "40px",
          padding: "20px",
          background: "rgba(255,255,255,0.1)",
          borderRadius: "10px"
        }}
      >
        <h2>🤖 AI Coach</h2>

        <div style={{ maxHeight: "200px", overflowY: "auto" }}>
          {chat.map((c, i) => (
            <div key={i}>
              <p><b>You:</b> {c.user}</p>
              <p><b>AI:</b> {c.bot}</p>
            </div>
          ))}
        </div>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AI..."
          style={{
            width: "70%",
            padding: "10px",
            marginTop: "10px"
          }}
        />

        <button
          onClick={handleSend}
          style={{
            padding: "10px",
            marginLeft: "10px",
            cursor: "pointer"
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
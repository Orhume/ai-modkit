import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function Popup() {
  return (
    <main className="popup">
      <header className="header">
        <span className="mark">AM</span>
        <div>
          <h1>AI ModKit</h1>
          <p className="subtitle">Customize your AI workspace.</p>
        </div>
      </header>

      <section className="status">
        <span className="status-dot" />
        <div>
          <strong>Framework scaffold</strong>
          <p>The mod runtime is not implemented yet.</p>
        </div>
      </section>

      <footer>Early development · v0.1.0</footer>
    </main>
  );
}

const root = document.getElementById("root");

if (root) {
  createRoot(root).render(
    <React.StrictMode>
      <Popup />
    </React.StrictMode>,
  );
}

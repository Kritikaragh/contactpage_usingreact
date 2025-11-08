import React from "react";
import ContactForm from "./components/ContactForm";

 function App() {
  return (
    <div className="app-container">
      <header className="header">
        <h2>EZ Assignment</h2>
      </header>

      <main className="main-section">
        <ContactForm />
      </main>

      <footer className="footer">
        <p>© 2025 EZ Labs Demo</p>
      </footer>
    </div>
  );
}

export default App;
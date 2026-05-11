import React from "react";

import "./Homepage.css";

const Homepage = () => {
  return (
    <div className="homeMain">
      <header className="hero">
        <h1>Interview Prep</h1>
        <p>Structural Path to Success</p>
      </header>
      <main className="main-content">
        <div className="studymode">
          <h2>Study Mode</h2>
        </div>
        <div className="quizmode">
          <h2>Quiz Mode</h2>
        </div>
      </main>
      <footer className="footer">
        <p>&copy; 2026 Our Company. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Homepage;

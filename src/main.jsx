import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudyPage from "./Subs/StudyPage.jsx";
import QuizPage from "./Subs/QuizPage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<App />}
        />
        <Route
          path="/study"
          element={<StudyPage />}
        />
        <Route
          path="/quiz"
          element={<QuizPage />}
        />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);

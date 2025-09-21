import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./features/AppLayout";
import Projects from "./features/Projects";
import DarkModeProvider from "./darkmode/DarkModeContext";
function App() {
  return (
    <div>
      <DarkModeProvider>
        <Routes>
          <Route path="/user" element={<AppLayout />}>
            <Route index element={<Navigate to="projects" replace />} />
            <Route path="projects" element={<Projects />} />
          </Route>
        </Routes>
      </DarkModeProvider>
    </div>
  );
}

export default App;

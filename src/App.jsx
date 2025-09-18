import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./features/AppLayout";
import Projects from "./features/Projects";
function App() {
  return (
    <div>
      <Routes>
        <Route path="/user" element={<AppLayout />}>
          <Route index element={<Navigate to="projects" replace />} />
          <Route path="projects" element={<Projects />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;

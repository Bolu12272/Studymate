import { Routes, Route, Navigate } from "react-router-dom";
import { SubjectProvider } from "./context/SubjectContext";

import Subjects from "./pages/Subjects";
import SubjectDetail from "./pages/SubjectDetail";
import NotFound from "./pages/NotFound";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <SubjectProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/subjects" />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/subjects" element={<Subjects />} />

        <Route path="/subjects/:id" element={<SubjectDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </SubjectProvider>
  );
}

export default App;

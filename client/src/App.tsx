import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import SubjectManager from "./pages/SubjectManager";
import LessonManager from "./pages/LessonManager";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<Home />} />
      <Route path="/subjectManager" element={<SubjectManager />} />
      <Route path="/lessonManager" element={<LessonManager />} />
    </Routes>
  );
}


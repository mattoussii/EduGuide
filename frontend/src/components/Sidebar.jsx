import SubjectList from "./SubjectList";
import SessionList from "./SessionList";
import { GraduationCap } from "lucide-react";

export default function Sidebar({
  selectedSession,
  setSelectedSession,
  selectedSubject,
  setSelectedSubject,
}) {
  return (
    <div className="sidebar">
      <div className="logo">

        <div className="logo-icon">
          <GraduationCap
            size={34}
            strokeWidth={2.2}
          />
        </div>

        <div className="logo-text">

          <h1>EduGuide</h1>

          <span className="logo-subtitle">
            AI Learning Platform
          </span>

        </div>

      </div>

      <SubjectList
        selectedSubject={selectedSubject}
        setSelectedSubject={setSelectedSubject}
      />

      <SessionList
        selectedSession={selectedSession}
        setSelectedSession={setSelectedSession}
      />
    </div>
  );
}
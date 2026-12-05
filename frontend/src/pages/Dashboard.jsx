import { useState } from "react";

import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import DocumentsDrawer from "../components/DocumentsDrawer";

export default function Dashboard() {
  const [
    selectedSession,
    setSelectedSession,
  ] = useState(null);

  const [
    selectedSubject,
    setSelectedSubject,
  ] = useState(null);

  return (
    <div className="app">
      <Sidebar
        selectedSession={
          selectedSession
        }
        setSelectedSession={
          setSelectedSession
        }
        selectedSubject={
          selectedSubject
        }
        setSelectedSubject={
          setSelectedSubject
        }
      />

      <ChatWindow
        selectedSession={
          selectedSession
        }
        selectedSubject={
          selectedSubject
        }
      />

      <DocumentsDrawer
        selectedSubject={
          selectedSubject
        }
      />
    </div>
  );
}
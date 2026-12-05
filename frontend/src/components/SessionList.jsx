import { useEffect, useState } from "react";
import api from "../services/api";
import {
  MessageSquare,
  Plus,
  Trash2,
} from "lucide-react";
export default function SessionList({
  selectedSession,
  setSelectedSession,
}) {
  const [sessions, setSessions] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [newTitle, setNewTitle] = useState("");

  useEffect(() => {
    loadSessions();
  }, []);

  async function loadSessions() {
    try {
      const response = await api.get(
        "/chat-session/"
      );

      setSessions(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  async function createSession() {
    try {
      const response = await api.post(
        "/chat-session/",
        null,
        {
          params: {
            title: "New Chat",
          },
        }
      );

      const newSession = response.data;

      await loadSessions();

      setSelectedSession(newSession);

    } catch (error) {
      console.error(error);
    }
  }

  async function deleteSession(
    sessionId,
    event
  ) {
    event.stopPropagation();

    try {
      await api.delete(
        `/chat-session/${sessionId}`
      );

      if (
        selectedSession?.id === sessionId
      ) {
        setSelectedSession(null);
      }

      await loadSessions();

    } catch (error) {
      console.error(error);
    }
  }

  async function renameSession(
    sessionId
  ) {
    try {
      await api.put(
        `/chat-session/${sessionId}`,
        null,
        {
          params: {
            title: newTitle,
          },
        }
      );

      setEditingId(null);

      await loadSessions();

    } catch (error) {
      console.error(error);
    }
  }

  return (
    <>
      <h2 className="section-title">
        <MessageSquare size={20}/>
        Sessions
      </h2>
      <button
        className="new-chat-btn"
        onClick={createSession}
      >
        <>
  <Plus size={18}/>
  New Chat
</>
      </button>

      <ul className="session-list">
        {sessions.map((session) => (
          <li
            key={session.id}
            className={
              selectedSession?.id === session.id
                ? "active-session"
                : ""
            }
            onClick={() =>
              setSelectedSession(session)
            }
          >
            {editingId === session.id ? (
              <input
                autoFocus
                value={newTitle}
                onChange={(e) =>
                  setNewTitle(
                    e.target.value
                  )
                }
                onBlur={() =>
                  renameSession(
                    session.id
                  )
                }
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter"
                  ) {
                    renameSession(
                      session.id
                    );
                  }

                  if (
                    e.key === "Escape"
                  ) {
                    setEditingId(
                      null
                    );
                  }
                }}
              />
            ) : (
              <span
                onDoubleClick={() => {
                  setEditingId(
                    session.id
                  );

                  setNewTitle(
                    session.title
                  );
                }}
              >
                {session.title}
              </span>
            )}

            <button
              className="delete-btn"
              onClick={(e) =>
                deleteSession(
                  session.id,
                  e
                )
              }
            >
              🔥
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
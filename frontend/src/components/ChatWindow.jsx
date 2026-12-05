import { useEffect, useState, useRef } from "react";
import ReactMarkdown from "react-markdown";

import profileImage from "../assets/photo.webp";
import botImage from "../assets/bot.webp";

import MessageInput from "./MessageInput";
import DocumentsDrawer from "./DocumentsDrawer";
import api from "../services/api";
import {
  FolderOpen,
  Bot,
  Sparkles,
  BookOpenCheck,
} from "lucide-react";

export default function ChatWindow({
  selectedSession,
  selectedSubject,
}) {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDocuments, setShowDocuments] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (selectedSession) {
      loadMessages();
    } else {
      setMessages([]);
    }
  }, [selectedSession]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  async function loadMessages() {
    if (!selectedSession) return;

    try {
      const response = await api.get(
        `/chat-session/${selectedSession.id}/messages`
      );

      setMessages(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  const showWelcome =
    !selectedSession ||
    messages.length === 0;

  return (
    <div className="chat-area">

      {/* ================= HEADER ================= */}

      <div className="chat-header">

        <div className="chat-header-left">

          <div className="assistant-title">
            AI Assistant
          </div>

          {selectedSubject && (
            <span className="subject-badge">
              • {selectedSubject.name}
            </span>
          )}

        </div>

        {selectedSubject && (
          <button
            className="documents-btn"
            onClick={() =>
              setShowDocuments(prev => !prev)
            }
          >
<>
            <FolderOpen size={18}/>
            Documents
          </>
          </button>
        )}

      </div>

      {/* ================= CHAT ================= */}

      <div className="messages">

        {showWelcome ? (

          <div className="welcome-card">

            <div className="welcome-glow"></div>

            <div className="welcome-badge">
              AI POWERED LEARNING
            </div>

            <h1>EduGuide Assistant</h1>

            <p>
              Upload course documents,
              search instantly,
              ask questions and learn
              faster with AI.
            </p>

            <div className="welcome-features">

              <div className="feature-card">
                <div className="feature-icon">
                  <BookOpenCheck size={34}/>
                </div>

                <div>
                  Course Knowledge
                </div>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <Sparkles size={34}/>
                </div>

                <div>
                  Instant Answers
                </div>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <Bot size={34}/>
                </div>

                <div>
                  AI Assistant
                </div>
              </div>

            </div>

          </div>

        ) : (

          <>

            {messages.map((message) => (

              <div
                key={message.id}
                className={
                  message.role === "user"
                    ? "message-row user-row"
                    : "message-row assistant-row"
                }
              >

                {message.role === "assistant" && (
                  <div className="message-avatar">
                    <img
                      src={botImage}
                      alt="EduGuide AI"
                      className="avatar-image bot-avatar"
                    />
                  </div>
                )}

                <div
                  className={
                    message.role === "user"
                      ? "user-message"
                      : "assistant-message"
                  }
                >
                  {message.role === "assistant" ? (
                    <ReactMarkdown>
                      {message.content.replace(
                        "**Answer:**",
                        ""
                      )}
                    </ReactMarkdown>
                  ) : (
                    message.content
                  )}
                </div>
                  {message.role === "user" && (
                    <div className="message-avatar">
                      <img
                        src={profileImage}
                        alt="Profile"
                        className="avatar-image"
                      />
                    </div>
                  )}

              </div>

            ))}

            {isLoading && (

              <div className="message-row assistant-row">

                <div className="message-avatar">
                  <img
  src={botImage}
  className="avatar-image bot-avatar"
/>
                </div>

                <div className="assistant-message thinking">

                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>

                </div>

              </div>

            )}

            <div ref={messagesEndRef} />

          </>

        )}

      </div>

      {/* ================= INPUT ================= */}

      <MessageInput
        selectedSession={selectedSession}
        selectedSubject={selectedSubject}
        refreshMessages={loadMessages}
        setIsLoading={setIsLoading}
        messages={messages}
        setMessages={setMessages}
      />

      {/* ================= DRAWER ================= */}

      <DocumentsDrawer
        showDocuments={showDocuments}
        setShowDocuments={setShowDocuments}
        selectedSubject={selectedSubject}
      />

    </div>
  );
}
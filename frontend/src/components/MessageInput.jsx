import { useState } from "react";
import api from "../services/api";

export default function MessageInput({
  selectedSession,
  selectedSubject,
  refreshMessages,
  setIsLoading,
  messages,
  setMessages,
}) {
  const [question, setQuestion] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function sendMessage() {
    if (
      !selectedSession ||
      !selectedSubject
    ) {
      return;
    }

    if (!question.trim()) {
      return;
    }

    const currentQuestion =
      question;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        role: "user",
        content: currentQuestion,
      },
    ]);

    setQuestion("");

    try {
      setLoading(true);
      setIsLoading(true);

      await api.post(
        "/chat/message",
        {
          session_id:
            selectedSession.id,
          question:
            currentQuestion,
          subject_id:
            selectedSubject.id,
        }
      );

      await refreshMessages();
    } catch (error) {
      console.error(error);

      await refreshMessages();
    } finally {
      setLoading(false);
      setIsLoading(false);
    }
  }

  return (
    <div className="input-area">
      <input
        type="text"
        value={question}
        placeholder={
          selectedSubject
            ? `Ask about ${selectedSubject.name}...`
            : "Select a subject first..."
        }
        onChange={(e) =>
          setQuestion(
            e.target.value
          )
        }
        onKeyDown={(e) => {
          if (
            e.key === "Enter"
          ) {
            sendMessage();
          }
        }}
        disabled={
          !selectedSession ||
          !selectedSubject ||
          loading
        }
      />

      <button
        onClick={sendMessage}
        disabled={
          !selectedSession ||
          !selectedSubject ||
          loading
        }
      >
        {loading
          ? "Thinking..."
          : "Send"}
      </button>
    </div>
  );
}
import { useEffect, useState } from "react";
import api from "../services/api";
import {
  BookCopy,
  Plus,
  Trash2,
} from "lucide-react";
export default function SubjectList({
  selectedSubject,
  setSelectedSubject,
}) {
  const [subjects, setSubjects] =
    useState([]);

  const [newSubject, setNewSubject] =
    useState("");

  useEffect(() => {
    loadSubjects();
  }, []);

  async function loadSubjects() {
    try {
      const response =
        await api.get("/subjects/");

      setSubjects(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  async function createSubject() {
    if (!newSubject.trim()) {
      return;
    }

    try {
      await api.post(
        "/subjects/",
        {
          name: newSubject,
          description: "",
        }
      );

      setNewSubject("");

      loadSubjects();
    } catch (error) {
      console.error(error);
    }
  }

  async function deleteSubject(
    subjectId
  ) {
    const confirmed =
      window.confirm(
        "Delete this subject?"
      );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(
        `/subjects/${subjectId}`
      );

      if (
        selectedSubject?.id ===
        subjectId
      ) {
        setSelectedSubject(null);
      }

      loadSubjects();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div>
      <h2 className="section-title">
        <BookCopy size={20} />
        Subjects
      </h2>

      <div className="subjects-header">
        <input
          type="text"
          placeholder="New subject..."
          value={newSubject}
          onChange={(e) =>
            setNewSubject(
              e.target.value
            )
          }
          onKeyDown={(e) => {
            if (
              e.key === "Enter"
            ) {
              createSubject();
            }
          }}
        />

        <button
          className="add-subject-btn"
          onClick={createSubject}
        >
          <Plus size={20} />
        </button>
      </div>

      <ul className="subject-list">
        {subjects.map(
          (subject) => (
            <li
              key={subject.id}
              className={
                selectedSubject?.id ===
                subject.id
                  ? "subject-item active"
                  : "subject-item"
              }
            >
              <span
                className="subject-name"
                onClick={() =>
                  setSelectedSubject(
                    subject
                  )
                }
              >
                {subject.name}
              </span>

              <button
                className="delete-subject-btn"
                onClick={() =>
                  deleteSubject(
                    subject.id
                  )
                }
              >
                🔥
              </button>
            </li>
          )
        )}
      </ul>
    </div>
  );
}
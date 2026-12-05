import { useState } from "react";
import api from "../services/api";

import {
  BookOpen,
  NotebookPen,
  FlaskConical,
  FileText,
  BookMarked,
  ChevronDown,
  FolderOpen,
  CloudUpload,
} from "lucide-react";

export default function DocumentUpload({
  selectedSubject,
}) {
  const [file, setFile] =
    useState(null);

  const [documentType, setDocumentType] =
    useState("cours");

  const [dropdownOpen, setDropdownOpen] =
    useState(false);

  const [uploading, setUploading] =
    useState(false);

  const documentTypes = [
    {
      value: "cours",
      label: "Cours",
      icon: <BookOpen size={20} />,
    },
    {
      value: "td",
      label: "TD",
      icon: <NotebookPen size={20} />,
    },
    {
      value: "tp",
      label: "TP",
      icon: <FlaskConical size={20} />,
    },
    {
      value: "exam",
      label: "Examens",
      icon: <FileText size={20} />,
    },
    {
      value: "resume",
      label: "Résumés",
      icon: <BookMarked size={20} />,
    },
  ];

  const currentType =
    documentTypes.find(
      (t) => t.value === documentType
    );

  async function uploadDocument() {
    if (!file || !selectedSubject) {
      return;
    }

    try {
      setUploading(true);

      const formData =
        new FormData();

      formData.append(
        "file",
        file
      );

      formData.append(
        "title",
        file.name
      );

      formData.append(
        "document_type",
        documentType
      );

      formData.append(
        "subject_id",
        selectedSubject.id
      );

      const response =
        await api.post(
          "/documents/upload",
          formData,
          {
            headers: {
              "Content-Type":
                "multipart/form-data",
            },
          }
        );

      console.log(
        "UPLOAD SUCCESS",
        response.data
      );

      alert(
        "Document uploaded successfully"
      );

      setFile(null);

    } catch (error) {

      console.error(error);

      alert("Upload failed");

    } finally {

      setUploading(false);

    }
  }

  return (
    <div className="upload-box">

      <h3 className="upload-title">
        <FolderOpen
          size={32}
          strokeWidth={2.2}
        />
        Upload
      </h3>

      {!selectedSubject && (
        <p
          style={{
            marginBottom: "15px",
            color: "#94a3b8",
          }}
        >
          Select a subject first
        </p>
      )}

      <div className="custom-select">

        <button
          type="button"
          className="custom-select-btn"
          disabled={!selectedSubject}
          onClick={() =>
            setDropdownOpen(
              !dropdownOpen
            )
          }
        >

          <div className="custom-select-value">

            <span className="select-icon">
              {currentType.icon}
            </span>

            <span>
              {currentType.label}
            </span>

          </div>

          <ChevronDown
            size={20}
            className={`select-arrow ${
              dropdownOpen
                ? "open"
                : ""
            }`}
          />

        </button>

        {dropdownOpen && (

          <div className="custom-select-menu">

            {documentTypes.map(
              (item) => (

                <div
                  key={item.value}
                  className={`custom-option ${
                    item.value ===
                    documentType
                      ? "active"
                      : ""
                  }`}
                  onClick={() => {

                    setDocumentType(
                      item.value
                    );

                    setDropdownOpen(
                      false
                    );

                  }}
                >

                  <span className="select-icon">
                    {item.icon}
                  </span>

                  {item.label}

                </div>

              )
            )}

          </div>

        )}

      </div>

      <label className="file-dropzone">

        <input
          type="file"
          accept=".pdf,.doc,.docx,.ppt,.pptx"
          disabled={!selectedSubject}
          onChange={(e) =>
            setFile(
              e.target.files[0]
            )
          }
        />

        <CloudUpload
          size={44}
          strokeWidth={1.8}
          className="dropzone-icon"
        />

        <div className="file-dropzone-text">

          {file
            ? file.name
            : "Click to upload or drag a file"}

        </div>

        <div
          style={{
            marginTop: 8,
            fontSize: 13,
            color: "#94a3b8",
          }}
        >
          PDF • DOCX • PPTX
        </div>

      </label>

      <button
        onClick={uploadDocument}
        disabled={
          !file ||
          !selectedSubject ||
          uploading
        }
      >
        {uploading
          ? "Uploading..."
          : "Upload Document"}
      </button>

    </div>
  );
}
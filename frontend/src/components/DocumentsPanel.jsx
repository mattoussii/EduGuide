import { useEffect, useState } from "react";
import api from "../services/api";
import {
  FileStack,
  LayoutGrid,
  FileText,
  FileSpreadsheet,
  Presentation,
  Trash2,
  Search,
} from "lucide-react";
export default function DocumentsPanel({
  selectedSubject,
  selectedDocument,
  setSelectedDocument,
}) {
  const [documents, setDocuments] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [openCategory, setOpenCategory] =
    useState("cours");

  useEffect(() => {
    if (selectedSubject) {
      loadDocuments();
    } else {
      setDocuments(null);
    }
  }, [selectedSubject]);

  async function loadDocuments() {
    try {
      setLoading(true);

      const response =
        await api.get(
          `/documents/subject/${selectedSubject.id}`
        );

      setDocuments(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function deleteDocument(
    documentId
  ) {
    const confirmed =
      window.confirm(
        "Delete this document?"
      );

    if (!confirmed) return;

    try {
      await api.delete(
        `/documents/${documentId}`
      );

      loadDocuments();

      if (
        selectedDocument ===
        documentId
      ) {
        setSelectedDocument(null);
      }
    } catch (error) {
      console.error(error);
    }
  }

  function toggleCategory(
    category
  ) {
    setOpenCategory(
      openCategory === category
        ? null
        : category
    );
  }

  function getFileIcon(type) {
    switch (
      type?.toLowerCase()
    ) {
      case "pdf":
        return "📜";

      case "docx":
        return "📘";

      case "pptx":
        return "📙";

      default:
        return <FileText size={18}/>;
    }
  }

  if (!selectedSubject) {
    return null;
  }

  const totalDocuments =
    documents
      ? Object.values(documents)
          .flat()
          .length
      : 0;

  const totalCategories =
    documents
      ? Object.keys(documents)
          .length
      : 0;

  return (
    <div className="documents-panel">

      <h2 className="panel-title">
        Documents
      </h2>

      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-icon">
            <FileStack size={28}/>
          </div>

          <div className="stat-value">
            {totalDocuments}
          </div>

          <div className="stat-label">
            Documents
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <LayoutGrid size={28}/>
          </div>

          <div className="stat-value">
            {totalCategories}
          </div>

          <div className="stat-label">
            Categories
          </div>
        </div>

      </div>

      <input
        type="text"
        className="document-search"
        placeholder="🔎Search documents..."
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
      />

      {loading && (
        <p className="loading-text">
          Loading documents...
        </p>
      )}

      {documents &&
        Object.entries(
          documents
        ).map(
          ([category, docs]) => {

            const filteredDocs =
              docs.filter(
                (doc) =>
                  doc.title
                    .toLowerCase()
                    .includes(
                      search.toLowerCase()
                    )
              );

            return (
              <div
                key={category}
                className="document-category"
              >
                <div
                  className="category-header"
                  onClick={() =>
                    toggleCategory(
                      category
                    )
                  }
                >
                  <span>
                    {openCategory ===
                    category
                      ? "▼"
                      : "▶"}{" "}
                    {category
                      .charAt(0)
                      .toUpperCase() +
                      category.slice(
                        1
                      )}
                  </span>

                  <span>
                    {filteredDocs.length}
                  </span>
                </div>

                {openCategory ===
                  category && (

                  <>
                    {filteredDocs.length ===
                    0 ? (

                      <div className="empty-category">
                        No documents found
                      </div>

                    ) : (

                      <ul className="document-list">

                        {filteredDocs.map(
                          (doc) => (

                            <li
                              key={doc.id}
                              className={`document-item ${
                                selectedDocument ===
                                doc.id
                                  ? "active"
                                  : ""
                              }`}
                            >

                              <div
                                className="document-info"
                                onClick={() =>
                                  setSelectedDocument(
                                    doc.id
                                  )
                                }
                              >

                                <div className="document-name">
                                  {getFileIcon(
                                    doc.file_type
                                  )}{" "}
                                  {doc.title}
                                </div>

                                <div className="document-meta">
                                  {doc.file_type?.toUpperCase()}
                                </div>

                              </div>

                              <button
                                className="delete-doc-btn"
                                onClick={() =>
                                  deleteDocument(
                                    doc.id
                                  )
                                }
                              >
                                🔥
                              </button>

                            </li>

                          )
                        )}

                      </ul>

                    )}
                  </>
                )}
              </div>
            );
          }
        )}

    </div>
  );
}
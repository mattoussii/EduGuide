import { useEffect, useState } from "react";
import api from "../services/api";
import {
  FileText,
  X,
} from "lucide-react";
export default function DocumentViewer({
  documentId,
  onClose,
}) {
  const [document, setDocument] =
    useState(null);

  useEffect(() => {
    if (documentId) {
      loadDocument();
    }
  }, [documentId]);

  async function loadDocument() {
    try {
      const response =
        await api.get(
          `/documents/${documentId}/content`
        );

      setDocument(
        response.data
      );
    } catch (error) {
      console.error(error);
    }
  }

  if (!documentId) {
    return null;
  }

  return (
    <div className="document-viewer">

      <div className="viewer-header">

        <div className="viewer-info">

        <h3 className="viewer-title">
          <FileText size={24} />
          {document?.title}
        </h3>

        <span className="viewer-badge">
          DOCUMENT
        </span>

      </div>

        <button
          className="close-viewer"
          onClick={onClose}
        >
          <X size={22}/>
        </button>

      </div>

      <div className="viewer-content">

        <iframe
          title="Document Viewer"
          src={`http://localhost:8000/documents/${documentId}/file`}
        />

      </div>

    </div>
  );
}
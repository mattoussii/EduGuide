import { useState } from "react";

import DocumentUpload from "./DocumentUpload";
import DocumentsPanel from "./DocumentsPanel";
import DocumentViewer from "./DocumentViewer";
import {
  FolderOpen,
  X,
} from "lucide-react";
export default function DocumentsDrawer({
  selectedSubject,
  showDocuments,
  setShowDocuments,
}) {
  const [
    selectedDocument,
    setSelectedDocument,
  ] = useState(null);

  return (
    <div
      className={`documents-drawer ${
        showDocuments
          ? "open"
          : ""
      }`}
    >
      <div className="drawer-header">
        <h2>
          <FolderOpen size={26}/>
          Documents
        </h2>

        <button
          className="close-drawer"
          onClick={() =>
            setShowDocuments(false)
          }
        >
          <X size={22}/>
        </button>
      </div>

      <DocumentUpload
        selectedSubject={
          selectedSubject
        }
      />

      <DocumentsPanel
        selectedSubject={
          selectedSubject
        }
        selectedDocument={
          selectedDocument
        }
        setSelectedDocument={
          setSelectedDocument
        }
      />

      {selectedDocument && (
        <DocumentViewer
          documentId={
            selectedDocument
          }
          onClose={() =>
            setSelectedDocument(
              null
            )
          }
        />
      )}
    </div>
  );
}
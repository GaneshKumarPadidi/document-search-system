import { useState } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [documentName, setDocumentName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [addMessage, setAddMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!query.trim()) {
      setMessage("Please enter a keyword or question.");
      return;
    }

    setLoading(true);
    setMessage("");
    setResults([]);

    try {
      const [searchResponse, questionResponse] = await Promise.all([
        fetch(
          `http://localhost:5000/api/documents/search?q=${encodeURIComponent(query)}`
        ),
        fetch("http://localhost:5000/api/documents/query", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ query }),
        }),
      ]);

      const searchData = await searchResponse.json();
      const questionData = await questionResponse.json();

      if (!searchResponse.ok && !questionResponse.ok) {
        setMessage("Unable to search documents.");
        return;
      }

      const combinedResults = [
        ...(searchData.results || []),
        ...(questionData.documents || []),
      ];

      const uniqueResults = [];

      combinedResults.forEach((doc) => {
        const alreadyExists = uniqueResults.some(
          (item) =>
            item.document_name.toLowerCase() ===
            doc.document_name.toLowerCase()
        );

        if (!alreadyExists) {
          uniqueResults.push(doc);
        }
      });

      // Sort results by relevance score descending
      uniqueResults.sort((a, b) => {
        const scoreA = a.relevance_score ?? a.relevanceScore ?? 0;
        const scoreB = b.relevance_score ?? b.relevanceScore ?? 0;
        return scoreB - scoreA;
      });

      setResults(uniqueResults);

      setMessage(
        uniqueResults.length
          ? `${uniqueResults.length} document(s) found.`
          : "No matching documents found."
      );
    } catch {
      setMessage("Could not connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddDocument = async (event) => {
    event.preventDefault();

    if (
      !documentName.trim() ||
      !category.trim() ||
      !description.trim() ||
      !content.trim()
    ) {
      setAddMessage("Please fill in all document fields.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/documents", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          document_name: documentName,
          category,
          description,
          content,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setAddMessage(data.message || "Could not save the document.");
        return;
      }

      setAddMessage("Document saved successfully.");
      setDocumentName("");
      setCategory("");
      setDescription("");
      setContent("");
    } catch {
      setAddMessage("Could not connect to the server.");
    }
  };

  const isAddSuccess = addMessage === "Document saved successfully.";

  return (
    <div className="page-wrapper">
      <header className="top-header">
        <div className="brand-row">
          <div className="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <h1>Document Search System</h1>
            <p className="subtitle">
              Store project documents and search by keywords or natural-language questions.
            </p>
          </div>
        </div>
      </header>

      <main className="workspace-grid">
        <section className="panel store-panel">
          <div className="panel-header">
            <h2>Store a Document</h2>
            <p className="panel-subtitle">Add a new document to the database.</p>
          </div>

          <form onSubmit={handleAddDocument} className="store-form">
            <div className="field-group">
              <label htmlFor="doc-name">Document name</label>
              <input
                id="doc-name"
                type="text"
                className="form-input"
                value={documentName}
                onChange={(event) => setDocumentName(event.target.value)}
                placeholder="e.g. Database Architecture"
              />
            </div>

            <div className="field-group">
              <label htmlFor="doc-category">Category</label>
              <input
                id="doc-category"
                type="text"
                className="form-input"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                placeholder="e.g. Database, Technology"
              />
            </div>

            <div className="field-group">
              <label htmlFor="doc-description">Short description</label>
              <input
                id="doc-description"
                type="text"
                className="form-input"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Brief summary of the document"
              />
            </div>

            <div className="field-group">
              <label htmlFor="doc-content">Document content</label>
              <textarea
                id="doc-content"
                className="form-textarea"
                value={content}
                onChange={(event) => setContent(event.target.value)}
                placeholder="Write or paste the full document content..."
                rows={5}
              />
            </div>

            <button type="submit" className="primary-button full-width">
              Save Document
            </button>
          </form>

          {addMessage && (
            <p className={`feedback-banner ${isAddSuccess ? "success" : "error"}`}>
              {addMessage}
            </p>
          )}
        </section>

        <section className="panel search-panel">
          <div className="panel-header">
            <h2>Search Documents</h2>
            <p className="panel-subtitle">Search documents here.</p>
          </div>

          <form onSubmit={handleSubmit} className="search-form">
            <div className="search-input-wrap">
              <svg
                className="search-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by keyword or ask a question..."
                className="search-input"
              />
            </div>

            <button type="submit" disabled={loading} className="primary-button">
              {loading ? "Searching..." : "Search"}
            </button>
          </form>

          {message && <p className="status-message">{message}</p>}

          <div className="results-section">
            {results.map((document, index) => (
              <article
                key={document._id || document.document_name}
                className="document-card"
              >
                <div className="card-header">
                  <span className="category-pill">{document.category}</span>
                  <span className="score-pill">
                    Relevance: {document.relevance_score ?? document.relevanceScore}
                  </span>
                </div>

                <h3 className="document-title">
                  {index + 1}. {document.document_name}
                </h3>

                <p className="document-description">{document.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

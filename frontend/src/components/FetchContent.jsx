import { useState } from "react";

function FetchContent() {
  const [token, setToken] = useState("");
  const [content, setContent] = useState(null);
  const [contentType, setContentType] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchContentHandler() {
    if (!token.trim()) return;

    setIsLoading(true);
    setError("");
    setContent(null);
    setContentType(null);

    try {
      const response = await fetch(`https://pastemate-hjxw.vercel.app/api/fetch-content?token=${token}`);
      if (!response.ok) throw new Error("Failed to fetch content");

      const responseData = await response.json();

      if (responseData.data && responseData.data.length > 0) {
        const fetchedData = responseData.data[0];
        setContentType(fetchedData.type);

        if (fetchedData.type === "Text") {
          setContent(fetchedData.data.text);
        } else if (fetchedData.type === "File") {
          setContent(fetchedData.data.data);
        }
      } else {
        throw new Error("No content found for this token");
      }

      setToken("");
    } catch (error) {
      console.error("Fetch error:", error);
      setError("Failed to retrieve content. Please check your token and try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm">
      <h2 className="text-xl font-semibold tracking-tight">Fetch Content</h2>

      <div className="mt-4 space-y-2">
        <label className="text-sm text-muted-foreground">Token</label>
        <input
          type="text"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-offset-background transition focus:border-ring focus:ring-[3px] focus:ring-ring/50"
          placeholder="Paste your token here..."
        />
      </div>

      {error && (
        <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-300">
          {error}
        </div>
      )}

      <button
        className={`mt-4 w-full rounded-md px-4 py-2 text-sm font-medium transition ${
          isLoading || !token.trim()
            ? "cursor-not-allowed bg-muted text-muted-foreground"
            : "bg-foreground text-background hover:bg-foreground/90"
        }`}
        onClick={fetchContentHandler}
        disabled={isLoading || !token.trim()}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="size-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Fetching...
          </span>
        ) : (
          "Fetch Content"
        )}
      </button>

      {content && (
        <div className="mt-6">
          <h3 className="text-sm font-medium">Retrieved Content</h3>

          {contentType === "Text" ? (
            <div className="mt-2 rounded-lg border bg-muted/30 p-4">
              <pre className="whitespace-pre-wrap break-words text-sm">{content}</pre>
            </div>
          ) : (
            <div className="mt-2 rounded-lg border bg-muted/30 p-4">
              <p className="mb-3 text-sm">File: {content.name}</p>
              <a
                href={content.downloadPage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-md bg-foreground px-3 py-2 text-sm text-background transition hover:bg-foreground/90"
              >
                Download File
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default FetchContent;

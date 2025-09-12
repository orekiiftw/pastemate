import { useState } from "react";
import UploadFile from "./UploadFile";

function MultiInput() {
  const [selectedType, setSelectedType] = useState("Text");
  const [text, setText] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isUploaded, setIsUploaded] = useState(false);
  const [token, setToken] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function fileUploadHandler() {
    setIsLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", uploadedFile);

    try {
      const response = await fetch("https://pastemate-hjxw.vercel.app/api/upload-file", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Upload failed");

      const data = await response.json();
      setToken(data.token);
      setUploadedFile(null);
      setIsUploaded(true);
    } catch (error) {
      console.error("Upload error:", error);
      setError("Failed to upload file. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  async function TextUploadHandler() {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("https://pastemate-hjxw.vercel.app/api/upload-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) throw new Error("Upload failed");

      const data = await response.json();
      setToken(data.dbResponse.token);
      setText("");
    } catch (error) {
      console.error("Upload error:", error);
      setError("Failed to upload text. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleFileChange(file) {
    setUploadedFile(file);
    setIsUploaded(false);
  }

  function handleFileRemove() {
    setUploadedFile(null);
  }

  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm">
      <h2 className="text-xl font-semibold tracking-tight">Upload Content</h2>

      {/* Segmented control */}
      <div className="mt-4 rounded-lg border p-1">
        <div className="grid grid-cols-2 gap-1">
          <button
            onClick={() => setSelectedType("Text")}
            className={`rounded-md px-3 py-2 text-sm transition ${
              selectedType === "Text"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-muted/40"
            }`}
          >
            Text
          </button>
          <button
            onClick={() => setSelectedType("File")}
            className={`rounded-md px-3 py-2 text-sm transition ${
              selectedType === "File"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-muted/40"
            }`}
          >
            File
          </button>
        </div>
      </div>

      {selectedType === "Text" && (
        <div className="mt-5 space-y-2">
          <label className="text-sm text-muted-foreground">Text</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="min-h-[140px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm outline-none ring-offset-background transition focus:border-ring focus:ring-[3px] focus:ring-ring/50"
            placeholder="Enter your text here..."
          />
        </div>
      )}

      {selectedType === "File" && (
        <div className="mt-5 space-y-2">
          <label className="text-sm text-muted-foreground">File</label>
          <UploadFile
            onFileChange={handleFileChange}
            onFileRemove={handleFileRemove}
            isUploaded={isUploaded}
          />

          {uploadedFile && (
            <div className="rounded-lg border bg-muted/30 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{uploadedFile.name}</span>
                <span className="text-xs text-muted-foreground">
                  {(uploadedFile.size / 1024).toFixed(1)} KB
                </span>
              </div>

              {uploadedFile.type.startsWith("image/") && (
                <div className="mt-3 flex justify-center">
                  <img
                    src={URL.createObjectURL(uploadedFile)}
                    alt="Preview"
                    className="max-h-48 rounded-md object-contain"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {error && (
        <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-300">
          {error}
        </div>
      )}

      <button
        className={`mt-5 w-full rounded-md px-4 py-2 text-sm font-medium transition ${
          isLoading ||
          (selectedType === "Text" && !text.trim()) ||
          (selectedType === "File" && !uploadedFile)
            ? "cursor-not-allowed bg-muted text-muted-foreground"
            : "bg-foreground text-background hover:bg-foreground/90"
        }`}
        onClick={selectedType === "Text" ? TextUploadHandler : fileUploadHandler}
        disabled={
          isLoading ||
          (selectedType === "Text" && !text.trim()) ||
          (selectedType === "File" && !uploadedFile)
        }
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="size-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Uploading...
          </span>
        ) : (
          "Upload"
        )}
      </button>

      {token && (
        <div className="mt-6 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800 dark:border-green-900/40 dark:bg-green-900/20 dark:text-green-200">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono break-all">{token}</p>
            <button
              onClick={() => navigator.clipboard.writeText(token)}
              className="rounded-md border px-2 py-1 text-xs transition hover:bg-muted"
              title="Copy to clipboard"
            >
              Copy
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MultiInput;

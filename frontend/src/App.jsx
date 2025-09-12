import React, { useState } from "react";
import MultiInput from "./components/MultiInput";
import FetchContent from "./components/FetchContent";

function App() {
  const [activeComponent, setActiveComponent] = useState(null);

  return (
    <div className="App flex min-h-screen flex-col bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b bg-white/70 backdrop-blur-md dark:bg-black/40">
        <div className="container mx-auto flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded-md bg-black text-white dark:bg-white dark:text-black">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-4"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <span className="text-sm font-semibold tracking-tight">
              PasteMate
            </span>
          </div>
          <nav>
            <button
              onClick={() => setActiveComponent(null)}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Home
            </button>
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="container mx-auto flex w-full flex-1 px-4 py-10">
        {activeComponent === null ? (
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight">
              Share. Fetch. Simple.
            </h2>
            <p className="mt-2 text-muted-foreground">
              The easiest way to share text or files and retrieve them using a
              token.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="group rounded-xl border bg-card p-6 shadow-sm transition hover:shadow-md">
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full border">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-5 opacity-70"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium">Upload Content</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Share text or files and get a token to access them later.
                </p>
                <button
                  onClick={() => setActiveComponent("upload")}
                  className="mt-5 w-full rounded-md bg-foreground px-4 py-2 text-sm text-background transition hover:bg-foreground/90"
                >
                  Upload
                </button>
              </div>

              <div className="group rounded-xl border bg-card p-6 shadow-sm transition hover:shadow-md">
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full border">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-5 opacity-70"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 16l2.879-2.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242zM21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium">Fetch Content</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Retrieve shared content using a token.
                </p>
                <button
                  onClick={() => setActiveComponent("fetch")}
                  className="mt-5 w-full rounded-md bg-foreground px-4 py-2 text-sm text-background transition hover:bg-foreground/90"
                >
                  Fetch
                </button>
              </div>
            </div>
          </div>
        ) : activeComponent === "upload" ? (
          <div className="mx-auto w-full max-w-xl">
            <div className="mb-4">
              <button
                onClick={() => setActiveComponent(null)}
                className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Back
              </button>
            </div>
            <MultiInput />
          </div>
        ) : (
          <div className="mx-auto w-full max-w-xl">
            <div className="mb-4">
              <button
                onClick={() => setActiveComponent(null)}
                className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Back
              </button>
            </div>
            <FetchContent />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Anyshare
        </div>
      </footer>
    </div>
  );
}

export default App;

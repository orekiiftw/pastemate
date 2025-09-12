import React, { useState } from 'react';
import MultiInput from './components/MultiInput';
import FetchContent from './components/FetchContent';

function App() {
  const [activeComponent, setActiveComponent] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#111] to-[#0a0a0a] text-gray-200 font-mono">
      <header className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-b-xl shadow-2xl">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold tracking-wider">
            <span className="text-cyan-400">{'>'}</span> pastemate
          </h1>
          <nav>
            <button
              onClick={() => setActiveComponent(null)}
              className="text-gray-300 hover:text-cyan-300 transition-colors"
            >
              ~/
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {activeComponent === null ? (
          <div className="max-w-2xl mx-auto mt-20 text-center">
            <h2 className="text-3xl font-bold text-gray-100 mb-6">Welcome to pastemate</h2>
            <p className="text-lg text-gray-400 mb-10">Share & retrieve in a blink.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassCard
                title="upload"
                desc="Share text or files and get a token."
                action={() => setActiveComponent('upload')}
                accent="cyan"
              />
              <GlassCard
                title="fetch"
                desc="Retrieve content with a token."
                action={() => setActiveComponent('fetch')}
                accent="indigo"
              />
            </div>
          </div>
        ) : activeComponent === 'upload' ? (
          <div>
            <BackButton onBack={() => setActiveComponent(null)} />
            <MultiInput />
          </div>
        ) : (
          <div>
            <BackButton onBack={() => setActiveComponent(null)} />
            <FetchContent />
          </div>
        )}
      </main>

      <footer className="text-center text-gray-600 text-xs py-8">
        <p>© {new Date().getFullYear()} pastemate</p>
      </footer>
    </div>
  );
}

const GlassCard = ({ title, desc, action, accent }) => (
  <div
    onClick={action}
    className={`
      group relative overflow-hidden rounded-2xl border border-white/10
      bg-white/5 backdrop-blur-xl cursor-pointer
      hover:border-${accent}-400/50 hover:bg-white/10
      transition-all duration-300 p-8
    `}
  >
    <div className={`absolute top-0 right-0 text-7xl opacity-5 group-hover:opacity-10 text-${accent}-400`}>+</div>
    <h3 className="text-xl font-semibold mb-2 capitalize">{title}</h3>
    <p className="text-gray-400">{desc}</p>
  </div>
);

const BackButton = ({ onBack }) => (
  <button
    onClick={onBack}
    className="mb-6 flex items-center text-gray-400 hover:text-cyan-300 transition-colors"
  >
    <svg className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
    back
  </button>
);

export default App;

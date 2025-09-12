import { useState } from 'react';
import UploadFile from './UploadFile';

export default function MultiInput({ onBack }) {
  const [mode, setMode] = useState('Text');
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const upload = async () => {
    setLoading(true); setError('');
    try {
      const url = mode === 'Text'
        ? 'https://pastemate-hjxw.vercel.app/api/upload-text'
        : 'https://pastemate-hjxw.vercel.app/api/upload-file';
      const opts = mode === 'Text'
        ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) }
        : { method: 'POST', body: (() => { const d = new FormData(); d.append('file', file); return d; })() };
      const res = await fetch(url, opts);
      if (!res.ok) throw new Error(`Upload failed (status: ${res.status})`);
      const data = await res.json();
      console.log(`[DEBUG] ${mode} Upload Response:`, data); // DEBUG: Log raw response

      // FIX: Robust token extraction (tries common paths)
      let t = data.token || data.dbResponse?.token || data.data?.token;
      if (!t) {
        console.error('[DEBUG] No token found in response structure');
        throw new Error('Upload succeeded but no token received');
      }

      mode === 'Text' ? setText('') : setFile(null);
      setToken(t);
    } catch (err) {
      console.error('[DEBUG] Upload error:', err);
      setError('Upload failed – check console for details');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">
      <button onClick={onBack} className="mb-4 text-gray-400 hover:text-cyan-400">← back</button>
      <h2 className="text-xl font-bold mb-6">upload</h2>

      <div className="flex gap-2 mb-6">
        {['Text', 'File'].map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`flex-1 py-2 rounded transition-colors ${
              mode === m ? 'bg-cyan-900/30 border border-cyan-700 text-cyan-300' : 'bg-gray-800 hover:bg-gray-700'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {mode === 'Text' ? (
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full px-3 py-2 bg-[#0A0A0A] border border-gray-700 rounded focus:outline-none focus:border-cyan-600 resize-none h-32"
          placeholder="type here..."
        />
      ) : (
        <UploadFile onFileChange={setFile} onFileRemove={() => setFile(null)} />
      )}

      {error && <p className="mt-3 text-red-400 text-sm">{error}</p>}

      <button
        onClick={upload}
        disabled={loading || (mode === 'Text' ? !text.trim() : !file)}
        className={`mt-4 w-full py-2 rounded font-medium transition-all active:scale-[0.98] ${
          loading || (mode === 'Text' ? !text.trim() : !file)
            ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
            : 'bg-cyan-900/30 border border-cyan-800 text-cyan-300 hover:bg-cyan-900/40'
        }`}
      >
        {loading ? 'uploading...' : 'upload'}
      </button>

      {token && (
        <div className="mt-6 p-3 bg-green-900/20 border border-green-800 rounded text-green-300 text-sm break-all">
          token: {token}
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import UploadFile from './UploadFile';

export default function MultiInput() {  // Removed onBack prop – no internal back button needed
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

      // Robust token extraction (tries common paths)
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
      <h2 className="text-xl font-bold mb-6">upload</h2>

      <div className="flex gap-2 mb-6">
        {['Text', 'File'].map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`flex-1 py-2 rounded-xl transition-all duration-200 ${
              mode === m ? 'bg-cyan-900/40 border border-cyan-600 text-cyan-200 shadow-md' : 'bg-black/20 border border-white/10 hover:bg-cyan-900/20 hover:border-cyan-500/50'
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
          className="w-full px-3 py-2 bg-black/20 border border-white/10 rounded-xl resize-none h-32 focus:outline-none focus:border-cyan-400 transition-all duration-200"
          placeholder="type here..."
        />
      ) : (
        <UploadFile onFileChange={setFile} onFileRemove={() => setFile(null)} />
      )}

      {error && <p className="mt-3 text-red-400 text-sm">{error}</p>}

      <button
        onClick={upload}
        disabled={loading || (mode === 'Text' ? !text.trim() : !file)}
        className={`mt-4 w-full py-2 rounded-xl font-medium transition-all duration-200 active:scale-[0.98] ${
          loading || (mode === 'Text' ? !text.trim() : !file)
            ? 'bg-gray-800/50 text-gray-500 cursor-not-allowed'
            : 'bg-cyan-900/40 border border-cyan-600 text-cyan-200 hover:bg-cyan-900/60 hover:shadow-lg'
        }`}
      >
        {loading ? 'uploading...' : 'upload'}
      </button>

      {token && (
        <div className="mt-6 p-3 bg-green-900/20 border border-green-700 rounded-xl text-green-300 text-sm break-all shadow-md">
          token: {token}
        </div>
      )}
    </div>
  );
}

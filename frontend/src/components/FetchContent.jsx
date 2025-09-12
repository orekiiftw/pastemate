import { useState } from 'react';

export default function FetchContent() {
  const [token, setToken] = useState('');
  const [content, setContent] = useState(null);
  const [type, setType] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchHandler = async () => {
    if (!token.trim()) return;
    setLoading(true); setError(''); setContent(null); setType(null);
    try {
      const res = await fetch(`https://pastemate-hjxw.vercel.app/api/fetch-content?token=${token}`);
      if (!res.ok) throw new Error('Failed');
      const { data } = await res.json();
      if (!data?.[0]) throw new Error('Empty');
      const item = data[0];
      setType(item.type);
      setContent(item.type === 'Text' ? item.data.text : item.data.data);
      setToken('');
    } catch {
      setError('Invalid or expired token');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">
      <h2 className="text-xl font-bold mb-6">fetch</h2>

      <label className="block text-sm mb-2 text-gray-300">token</label>
      <input
        type="text"
        value={token}
        onChange={(e) => setToken(e.target.value)}
        className="w-full px-3 py-2 bg-black/20 border border-white/10 rounded-lg focus:outline-none focus:border-cyan-400"
        placeholder="paste token…"
      />

      {error && <p className="mt-3 text-red-400 text-sm">{error}</p>}

      <button
        onClick={fetchHandler}
        disabled={loading || !token.trim()}
        className={`mt-4 w-full py-2 rounded-lg font-medium transition-all active:scale-[0.98] ${
          loading || !token.trim()
            ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
            : 'bg-cyan-900/30 border border-cyan-700 text-cyan-300 hover:bg-cyan-900/50'
        }`}
      >
        {loading ? 'fetching…' : 'fetch'}
      </button>

      {content && (
        <div className="mt-6">
          <h3 className="font-semibold mb-2">retrieved</h3>
          <div className="p-3 bg-black/20 border border-white/10 rounded text-sm whitespace-pre-wrap">
            {type === 'Text' ? content : <a href={content.downloadPage} target="_blank" rel="noreferrer" className="text-cyan-400">download file</a>}
          </div>
        </div>
      )}
    </div>
  );
}

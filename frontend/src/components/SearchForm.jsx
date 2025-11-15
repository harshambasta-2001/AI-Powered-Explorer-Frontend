import { useState } from "react";
import axiosInstance from "../api/axiosInstance";

export default function SearchForm() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResults([]);
    setLoading(true);
    try {
      const res = await axiosInstance.post("/dashboard/search/", { prompt_or_query: query });
      const rawText = res.data.content?.[0]?.text;
      if (rawText) {
        const items = rawText.split('\n\n').slice(1); // Split by double newline and skip the header
        const parsedResults = items.map(item => {
          const lines = item.split('\n   '); // Split by the indented newlines
          const title = lines[0] || '';
          const url = (lines[1] || '').replace('URL: ', '');
          const summary = (lines[2] || '').replace('Summary: ', '');
          return { title, url, summary };
        }).filter(r => r.title && r.url); // Filter out any empty results
        setResults(parsedResults);
      } else {
        setResults([]);
      }
    } catch (err) {
      setError(err.response?.data?.detail || "Search failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 shadow rounded">
      <h2 className="text-xl font-bold mb-4">Web Search</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter search query"
          className="w-full border p-2 mb-3 rounded"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-blue-400"
          disabled={loading || !query.trim()}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>
      {error && <div className="mt-4 text-red-600">{error}</div>}
      {loading && <div className="mt-4">Loading...</div>}
      {results.length > 0 && !loading && (
        <div className="mt-4 border-t pt-4 space-y-4">
          {results.map((result, index) => (
            <div key={index} className="p-3 bg-gray-50 rounded">
              <h3 className="font-semibold text-blue-700">
                <a href={result.url} target="_blank" rel="noopener noreferrer">
                  {result.title}
                </a>
              </h3>
              <p className="text-sm text-green-600 break-words">{result.url}</p>
              <p className="text-sm mt-1">{result.summary}</p>
            </div>
          ))}
        </div>
      )}
      {results.length === 0 && !loading && query && <div className="mt-4 border-t pt-4">No results found.</div>}
    </div>
  );
}

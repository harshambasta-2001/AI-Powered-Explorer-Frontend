import { useState } from "react";
import axiosInstance from "../api/axiosInstance";

export default function ImageForm() {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setImageUrl("");
    setError("");
    try {
      const res = await axiosInstance.post("/dashboard/image/", { prompt_or_query: prompt });
      const imageResponse = JSON.parse(res.data.content.text);
      setImageUrl(imageResponse.imageUrl);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Image generation failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 shadow rounded">
      <h2 className="text-xl font-bold mb-4">Image Generation</h2>
      <form onSubmit={handleGenerate}>
        <input
          type="text"
          placeholder="Enter image prompt"
          className="w-full border p-2 mb-3 rounded"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded"
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </form>
      {error && <div className="mt-4 text-red-600">{error}</div>}
      {loading && <div className="mt-4">Loading...</div>}
      {imageUrl && !loading && (
        <img src={imageUrl} alt="Generated" className="mt-4 w-full rounded" />
      )}
    </div>
  );
}

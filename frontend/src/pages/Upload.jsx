import { useEffect, useRef, useState } from "react";
import { UploadCloud, Loader2 } from "lucide-react";
import { predict } from "../api.js";
import { addHistory } from "../history.js";
import ResultCard from "../components/ResultCard.jsx";

const OK_TYPES = ["image/jpeg", "image/png"];

export default function Upload() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  function choose(f) {
    setResult(null);
    setError("");
    if (!f) return;
    if (!OK_TYPES.includes(f.type)) return setError("Please choose a JPG or PNG image.");
    if (f.size > 10 * 1024 * 1024) return setError("Image must be 10 MB or smaller.");
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }

  async function run() {
    if (!file) return;
    setLoading(true);
    setError("");
    try {
      const data = await predict(file);
      setResult(data);
      addHistory(file.name, data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Upload MRI Image</h1>

      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); choose(e.dataTransfer.files[0]); }}
          className={`cursor-pointer border-2 border-dashed rounded-lg p-8 text-center transition ${
            dragging ? "border-blue-500 bg-blue-50" : "border-slate-300 hover:border-slate-400"
          }`}
        >
          {preview ? (
            <img src={preview} alt="Selected MRI" className="mx-auto max-h-56 rounded" />
          ) : (
            <UploadCloud className="mx-auto text-slate-500" size={40} />
          )}
          <p className="mt-3 font-medium">{file ? file.name : "Upload MRI Image"}</p>
          <p className="text-sm text-slate-500">Drag &amp; drop or click to upload (JPG / PNG)</p>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png"
            className="hidden"
            onChange={(e) => choose(e.target.files[0])}
          />
        </div>

        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

        <div className="mt-5 flex justify-center">
          <button
            onClick={run}
            disabled={!file || loading}
            className="inline-flex items-center gap-2 bg-brand text-white px-8 py-2 rounded-md font-medium disabled:opacity-50 hover:bg-blue-700"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            {loading ? "Analysing..." : "Predict Tumor"}
          </button>
        </div>
      </div>

      {result && <ResultCard result={result} />}
    </div>
  );
}

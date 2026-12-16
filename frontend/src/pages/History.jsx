import { useState } from "react";
import { clearHistory, getHistory } from "../history.js";
import ResultCard from "../components/ResultCard.jsx";

export default function History() {
  const [items, setItems] = useState(getHistory);
  const [openId, setOpenId] = useState(null);
  const open = items.find((i) => i.id === openId);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">History</h1>
        {items.length > 0 && (
          <button
            className="text-sm text-red-600 hover:underline"
            onClick={() => { clearHistory(); setItems([]); setOpenId(null); }}
          >
            Clear all
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="text-slate-500">No predictions yet. Upload an MRI image to get started.</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((i) => (
            <li key={i.id}>
              <button
                onClick={() => setOpenId(i.id === openId ? null : i.id)}
                className={`w-full text-left flex gap-3 items-center bg-white border rounded-lg p-3 hover:shadow ${
                  i.id === openId ? "border-blue-500" : "border-slate-200"
                }`}
              >
                <img src={i.result.gradcam_image} alt="" className="w-16 h-16 rounded object-cover" />
                <div className="min-w-0">
                  <div className="font-medium text-sm">
                    {i.result.prediction.name} · {(i.result.prediction.confidence * 100).toFixed(1)}%
                  </div>
                  <div className="text-xs text-slate-500 truncate">{i.fileName}</div>
                  <div className="text-xs text-slate-400">{new Date(i.date).toLocaleString()}</div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      {open && <ResultCard result={open.result} />}
    </div>
  );
}

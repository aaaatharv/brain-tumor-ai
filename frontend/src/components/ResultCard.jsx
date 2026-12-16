export default function ResultCard({ result }) {
  const { prediction, probabilities, original_image, gradcam_image } = result;
  const detected = prediction.tumor_detected;

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
      <h2 className="font-semibold text-lg mb-4">Prediction Result</h2>

      <div className="grid gap-4 md:grid-cols-3">
        <Panel title="Original Image">
          <img src={original_image} alt="Original MRI" className="rounded-md w-full bg-black" />
        </Panel>

        <Panel title="Model Prediction">
          <div className="bg-blue-50 rounded-md p-3 mb-4">
            <div className="text-blue-700 font-semibold">Class : {prediction.name}</div>
            <div className="text-sm text-slate-700">
              Confidence : {(prediction.confidence * 100).toFixed(1)}%
            </div>
          </div>
          <ul className="space-y-2">
            {probabilities.map((p) => (
              <li key={p.label} className="flex items-center gap-2 text-xs">
                <span className="w-20 shrink-0">{p.name}</span>
                <div className="flex-1 h-2 bg-slate-100 rounded">
                  <div
                    className="h-2 bg-blue-600 rounded"
                    style={{ width: `${Math.max(p.probability * 100, 1)}%` }}
                  />
                </div>
                <span className="w-12 text-right tabular-nums">{(p.probability * 100).toFixed(1)}%</span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Grad-CAM Heatmap">
          <img src={gradcam_image} alt="Grad-CAM overlay" className="rounded-md w-full bg-black" />
        </Panel>
      </div>

      <p
        className={`mt-4 text-sm rounded-md px-3 py-2 ${
          detected ? "bg-green-50 text-green-800" : "bg-slate-100 text-slate-700"
        }`}
      >
        {detected
          ? "Tumor detected. Heatmap shows the important region used for prediction."
          : "No tumor detected. Heatmap shows the regions that most influenced this prediction."}
      </p>
      <p className="mt-2 text-xs text-slate-500">
        Educational project only. Not a medical device. Grad-CAM shows where the model looked, not a verified segmentation.
      </p>
    </section>
  );
}

function Panel({ title, children }) {
  return (
    <div className="border border-slate-200 rounded-lg p-3">
      <div className="text-center text-sm font-medium mb-3">{title}</div>
      {children}
    </div>
  );
}

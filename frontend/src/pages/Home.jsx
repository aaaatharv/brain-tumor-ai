import { Link } from "react-router-dom";

const steps = [
  ["1", "Upload", "Drop a brain MRI slice (JPG / PNG)."],
  ["2", "Analyse", "The Flask API crops, resizes and runs an EfficientNetB1 classifier."],
  ["3", "Explain", "Grad-CAM highlights the region that drove the prediction."],
];

export default function Home() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Brain Tumor MRI Classification</h1>
        <p className="mt-2 text-slate-600 max-w-2xl">
          Classifies MRI slices into Glioma, Meningioma, Pituitary tumor or No tumor, and shows a Grad-CAM heatmap of
          where the model looked.
        </p>
        <Link to="/upload" className="inline-block mt-5 bg-brand text-white px-5 py-2 rounded-md hover:bg-blue-700">
          Upload an image
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {steps.map(([n, t, d]) => (
          <div key={n} className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 grid place-items-center font-semibold">{n}</div>
            <h3 className="mt-3 font-semibold">{t}</h3>
            <p className="text-sm text-slate-600 mt-1">{d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <div className="space-y-4 max-w-3xl">
      <h1 className="text-2xl font-semibold">About</h1>
      <p className="text-slate-700">
        BrainTumorAI is a three-tier project: a React frontend, a Flask backend that serves a trained EfficientNetB1
        model, and a Google Colab pipeline used for training, evaluation and Grad-CAM experiments. The trained model is
        stored in Google Drive.
      </p>
      <ul className="list-disc pl-5 text-slate-700 space-y-1">
        <li>Classes: Glioma, Meningioma, Pituitary tumor, No tumor</li>
        <li>Input: brain MRI cropped to the brain region, resized to 240×240</li>
        <li>Explainability: Grad-CAM on the last convolutional activation</li>
      </ul>
      <p className="rounded-md bg-amber-50 border border-amber-200 text-amber-900 text-sm p-3">
        Educational project only. It is not a medical device and must not be used for diagnosis or clinical decisions.
        The public dataset contains many slices per patient, so reported scores may be optimistic.
      </p>
    </div>
  );
}

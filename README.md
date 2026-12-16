# BrainTumorAI – MRI Tumor Classification with Grad-CAM

Implements the architecture in `architecture.png`:

```
User → React frontend → (HTTP upload) → Flask API → EfficientNetB1 + Grad-CAM → (JSON) → Result page
                                              ↑
                      Model trained in Google Colab, stored in Google Drive
```

| Folder | What it is |
|---|---|
| `ml/` | Colab notebook: data download, crop, train EfficientNetB1, evaluate, Grad-CAM, save to Drive |
| `backend/` | Flask API (`/api/predict`, `/api/health`) – same crop/resize/Grad-CAM code as the notebook |
| `frontend/` | React + Vite + Tailwind: Home, Upload Image, History, About |

> Educational project only. Not a medical device, not for clinical use.

## 1. Train the model (Google Colab)
1. Open `ml/Brain_Tumor_GradCAM_Colab.ipynb` in Colab, set **Runtime → T4 GPU**, run all cells.
2. The last cell copies `brain_tumor_effnetb1.keras` and `class_names.json` to `MyDrive/BrainTumorAI/`.

## 2. Get the model into the backend
Either download both files from Drive into `backend/models/`, or:
```bash
cd backend
python download_model.py <drive-link-or-id-of-model> <drive-link-or-id-of-class_names.json>
```
(Share the files as "Anyone with the link".) Class order defaults to
`glioma, meningioma, notumor, pituitary` (what the notebook produces) if `class_names.json` is absent.

## 3. Run the backend
```bash
cd backend
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python server.py                                    # http://localhost:5000
curl localhost:5000/api/health
```
Use a TensorFlow/Keras version close to the one in Colab, otherwise loading the `.keras` file may fail.
For production: `gunicorn -w 1 -b 0.0.0.0:5000 server:app`.

## 4. Run the frontend
```bash
cd frontend
npm install
npm run dev                                         # http://localhost:5173
```
Vite proxies `/api` to `localhost:5000`. To use a deployed API set `VITE_API_URL=https://your-api` and add the
frontend origin to the backend's `CORS_ORIGINS` env var.

## API
`POST /api/predict` – multipart form, field `image` (JPG/PNG, ≤10 MB)
```json
{
  "prediction": {"label": "glioma", "name": "Glioma", "confidence": 0.923, "tumor_detected": true},
  "probabilities": [{"label": "glioma", "name": "Glioma", "probability": 0.923}, ...],
  "original_image": "data:image/jpeg;base64,...",
  "gradcam_image": "data:image/jpeg;base64,..."
}
```

## Backend environment variables
`MODEL_PATH`, `CLASS_NAMES_PATH`, `CORS_ORIGINS` (comma-separated, default `http://localhost:5173`).

## Notes
- Inference preprocessing matches training: brain crop → 240×240 → raw 0–255 RGB (EfficientNet normalises internally).
- History is stored in the browser (`localStorage`, last 20 predictions).
- Grad-CAM shows where the model looked, not a verified tumor segmentation.

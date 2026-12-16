"""Flask API:  POST /api/predict (multipart field 'image')  ->  JSON with prediction, probabilities, Grad-CAM."""
import logging

from flask import Flask, jsonify, request
from flask_cors import CORS

from app import config
from app.model_service import ModelService
from app.preprocessing import decode_image

logging.basicConfig(level=logging.INFO)
log = logging.getLogger("brain-tumor-api")

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = config.MAX_UPLOAD_MB * 1024 * 1024
CORS(app, origins=config.CORS_ORIGINS)

service = ModelService()
load_error = None
try:
    service.load()
    log.info("Model loaded: %s | classes: %s", config.MODEL_PATH, service.class_names)
except Exception as exc:  # keep the server up so /api/health explains what is wrong
    load_error = str(exc)
    log.error("Model not loaded: %s", exc)


@app.get("/api/health")
def health():
    return jsonify(status="ok" if service.ready else "model_not_loaded",
                   classes=service.class_names, error=load_error)


@app.post("/api/predict")
def predict():
    if not service.ready:
        return jsonify(error=load_error or "Model not loaded"), 503
    file = request.files.get("image")
    if file is None or file.filename == "":
        return jsonify(error="No image uploaded (form field 'image')."), 400
    ext = file.filename.rsplit(".", 1)[-1].lower() if "." in file.filename else ""
    if ext not in config.ALLOWED_EXTENSIONS:
        return jsonify(error="Only JPG and PNG images are supported."), 400
    img = decode_image(file.read())
    if img is None:
        return jsonify(error="Could not read the image file."), 400
    try:
        return jsonify(service.predict(img))
    except Exception:
        log.exception("Inference failed")
        return jsonify(error="Inference failed. See server logs."), 500


@app.errorhandler(413)
def too_large(_):
    return jsonify(error=f"Image too large (max {config.MAX_UPLOAD_MB} MB)."), 413


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)

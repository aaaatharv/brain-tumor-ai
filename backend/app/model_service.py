import base64
import os

import cv2
import numpy as np
import tensorflow as tf

from . import config
from .gradcam import GradCAM, overlay_heatmap
from .preprocessing import prepare_for_model


def _to_data_url(img_rgb):
    ok, buf = cv2.imencode(".jpg", cv2.cvtColor(img_rgb, cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 90])
    return "data:image/jpeg;base64," + base64.b64encode(buf.tobytes()).decode()


class ModelService:
    def __init__(self):
        self.class_names = config.load_class_names()
        self.model = None
        self.gradcam = None

    @property
    def ready(self):
        return self.model is not None

    def load(self):
        if not os.path.exists(config.MODEL_PATH):
            raise FileNotFoundError(
                f"Model file not found at {config.MODEL_PATH}. Train it in ml/Brain_Tumor_GradCAM_Colab.ipynb "
                "and put it in backend/models/ (or run `python download_model.py`)."
            )
        self.model = tf.keras.models.load_model(config.MODEL_PATH)
        self.gradcam = GradCAM(self.model)

    def predict(self, img_bgr):
        rgb = prepare_for_model(img_bgr)
        heatmap, probs = self.gradcam.heatmap(rgb)
        idx = int(np.argmax(probs))
        label = self.class_names[idx]

        big = cv2.resize(rgb, (config.DISPLAY_SIZE, config.DISPLAY_SIZE), interpolation=cv2.INTER_CUBIC)
        overlay = overlay_heatmap(big, heatmap)

        ranked = sorted(
            ({"label": c, "name": config.DISPLAY_NAMES.get(c, c.title()), "probability": float(p)}
             for c, p in zip(self.class_names, probs)),
            key=lambda d: d["probability"], reverse=True,
        )
        return {
            "prediction": {
                "label": label,
                "name": config.DISPLAY_NAMES.get(label, label.title()),
                "confidence": float(probs[idx]),
                "tumor_detected": label != config.NO_TUMOR_CLASS,
            },
            "probabilities": ranked,
            "original_image": _to_data_url(big),
            "gradcam_image": _to_data_url(overlay),
        }

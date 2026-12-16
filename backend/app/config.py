import json
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

MODEL_PATH = os.environ.get("MODEL_PATH", os.path.join(BASE_DIR, "models", "brain_tumor_effnetb1.keras"))
CLASS_NAMES_PATH = os.environ.get("CLASS_NAMES_PATH", os.path.join(BASE_DIR, "models", "class_names.json"))

IMG_SIZE = 240            # must match the notebook
DISPLAY_SIZE = 480        # size of the images returned to the frontend
LAST_CONV_LAYER = "top_activation"
MAX_UPLOAD_MB = 10
ALLOWED_EXTENSIONS = {"jpg", "jpeg", "png"}
CORS_ORIGINS = os.environ.get("CORS_ORIGINS", "http://localhost:5173").split(",")

# Notebook uses image_dataset_from_directory -> alphabetical class order
DEFAULT_CLASS_NAMES = ["glioma", "meningioma", "notumor", "pituitary"]

DISPLAY_NAMES = {
    "glioma": "Glioma",
    "meningioma": "Meningioma",
    "notumor": "No Tumor",
    "pituitary": "Pituitary",
}
NO_TUMOR_CLASS = "notumor"


def load_class_names():
    if os.path.exists(CLASS_NAMES_PATH):
        with open(CLASS_NAMES_PATH) as f:
            return json.load(f)
    return DEFAULT_CLASS_NAMES

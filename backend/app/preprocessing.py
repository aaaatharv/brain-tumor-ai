"""Same preprocessing as the training notebook: crop black background, resize to 240x240."""
import cv2
import numpy as np

from .config import IMG_SIZE


def decode_image(data: bytes):
    arr = np.frombuffer(data, dtype=np.uint8)
    return cv2.imdecode(arr, cv2.IMREAD_COLOR)  # BGR or None


def crop_brain(img_bgr):
    gray = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2GRAY)
    blur = cv2.GaussianBlur(gray, (5, 5), 0)
    thr = cv2.threshold(blur, 45, 255, cv2.THRESH_BINARY)[1]
    thr = cv2.erode(thr, None, iterations=2)
    thr = cv2.dilate(thr, None, iterations=2)
    cnts, _ = cv2.findContours(thr, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not cnts:
        return img_bgr
    x, y, w, h = cv2.boundingRect(max(cnts, key=cv2.contourArea))
    if w < 20 or h < 20:
        return img_bgr
    return img_bgr[y:y + h, x:x + w]


def prepare_for_model(img_bgr):
    """Returns an RGB uint8 array (IMG_SIZE, IMG_SIZE, 3) in 0-255 (EfficientNet normalises internally)."""
    cropped = cv2.resize(crop_brain(img_bgr), (IMG_SIZE, IMG_SIZE))
    return cv2.cvtColor(cropped, cv2.COLOR_BGR2RGB)

import cv2
import numpy as np
import tensorflow as tf

from .config import LAST_CONV_LAYER


class GradCAM:
    def __init__(self, model, layer_name=LAST_CONV_LAYER):
        self.grad_model = tf.keras.Model(model.inputs, [model.get_layer(layer_name).output, model.output])

    def heatmap(self, img_rgb, pred_index=None):
        """img_rgb: (H, W, 3) 0-255. Returns (heatmap in [0,1], class probabilities)."""
        arr = tf.convert_to_tensor(img_rgb[None, ...].astype("float32"))
        with tf.GradientTape() as tape:
            conv_out, preds = self.grad_model(arr, training=False)
            if pred_index is None:
                pred_index = int(tf.argmax(preds[0]))
            score = preds[:, pred_index]
        grads = tape.gradient(score, conv_out)
        pooled = tf.reduce_mean(grads, axis=(0, 1, 2))
        hm = tf.squeeze(conv_out[0] @ pooled[..., tf.newaxis])
        hm = tf.maximum(hm, 0)
        hm = hm / (tf.reduce_max(hm) + 1e-8)
        return hm.numpy(), preds.numpy()[0]


def overlay_heatmap(img_rgb, heatmap, alpha=0.4):
    h, w = img_rgb.shape[:2]
    hm = np.uint8(255 * cv2.resize(heatmap, (w, h), interpolation=cv2.INTER_CUBIC).clip(0, 1))
    hm_color = cv2.cvtColor(cv2.applyColorMap(hm, cv2.COLORMAP_JET), cv2.COLOR_BGR2RGB)
    return cv2.addWeighted(img_rgb.astype("uint8"), 1 - alpha, hm_color, alpha, 0)

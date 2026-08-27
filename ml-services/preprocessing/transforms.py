# from torchvision import transforms
# from PIL import Image
# import torch

# IMG_SIZE = 512

# val_transform = transforms.Compose([
#     transforms.Resize((IMG_SIZE, IMG_SIZE)),
#     transforms.ToTensor(),
#     # Include ImageNet normalization if your model was trained with it:
#     # transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
# ])


# def preprocess_image(image: Image.Image) -> torch.Tensor:
#     """
#     Ensures RGB mode and applies the validation transform.
#     """
#     if image.mode != "RGB":
#         image = image.convert("RGB")
#     return val_transform(image)


import numpy as np
import torch
from torchvision import transforms
from PIL import Image
from typing import Tuple

IMG_SIZE = 512

val_transform = transforms.Compose([
    transforms.Resize((IMG_SIZE, IMG_SIZE)),
    transforms.ToTensor(),
    # Include ImageNet normalization if your model was trained with it:
    # transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])


def is_valid_fundus_image(image: Image.Image) -> Tuple[bool, str]:
    """
    Validates whether the provided PIL Image exhibits retinal fundus characteristics:
    1. Red channel dominance over blue/green channels.
    2. Dark/black circular aperture borders in corners.
    3. Valid luminance range (not blank, overexposed, or fully dark).
    """
    img_rgb = image.convert("RGB")
    np_img = np.array(img_rgb)

    # 1. Color Channel Dominance Check
    # Retinal fundus images are vascular and rich in red tones
    mean_r = float(np.mean(np_img[:, :, 0]))
    mean_g = float(np.mean(np_img[:, :, 1]))
    mean_b = float(np.mean(np_img[:, :, 2]))

    # If blue channel exceeds red or green, it is typically a UI/screenshot/diagram
    if mean_b > mean_r or mean_b > mean_g:
        return False, "Image does not match retinal color profile (cool/blue dominant)."

    # Minimum red-to-blue ratio check
    if (mean_r + 1e-5) / (mean_b + 1e-5) < 1.25:
        return False, "Low red-channel dominance. Uploaded image is not a retinal scan."

    # 2. Circular Field-of-View (FOV) Corner Check
    # True fundus captures have dark margins in the image corners
    h, w, _ = np_img.shape
    corner_h = max(int(h * 0.06), 1)
    corner_w = max(int(w * 0.06), 1)

    corners = [
        np_img[:corner_h, :corner_w],            # Top-Left
        np_img[:corner_h, -corner_w:],           # Top-Right
        np_img[-corner_h:, :corner_w:],          # Bottom-Left
        np_img[-corner_h:, -corner_w:],          # Bottom-Right
    ]
    avg_corner_intensity = float(np.mean([np.mean(c) for c in corners]))

    # Diagrams/screenshots have high brightness in corners (white/grey)
    if avg_corner_intensity > 90.0:
        return False, "Bright corners detected. Fundus images must have dark circular aperture margins."

    # 3. Luminance & Exposure Validation
    overall_mean = float(np.mean(np_img))
    if overall_mean < 15.0:
        return False, "Image is underexposed or completely black."
    if overall_mean > 240.0:
        return False, "Image is overexposed or blank."

    return True, "Valid fundus image."


def preprocess_image(image: Image.Image) -> torch.Tensor:
    """
    Ensures RGB mode and applies the validation transform.
    """
    if image.mode != "RGB":
        image = image.convert("RGB")
    return val_transform(image)
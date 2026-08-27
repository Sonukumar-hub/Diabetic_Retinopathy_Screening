import os
import uuid
from pathlib import Path
from typing import Optional

import cv2
import numpy as np
import torch
import torch.nn as nn
from PIL import Image
from pytorch_grad_cam import GradCAM
from pytorch_grad_cam.utils.image import show_cam_on_image
from pytorch_grad_cam.utils.model_targets import ClassifierOutputTarget


def generate_gradcam(
    model: nn.Module,
    input_tensor: torch.Tensor,
    image: Image.Image,
    predicted_class: int,
) -> np.ndarray:
    """Computes Grad-CAM saliency overlay over the input retinal fundus image."""
    # Target the final convolutional feature extraction block of EfficientNetV2-S
    target_layers = [model.features[-1]]

    cam = GradCAM(model=model, target_layers=target_layers)
    targets = [ClassifierOutputTarget(int(predicted_class))]

    # Calculate raw activation heatmap
    grayscale_cam = cam(input_tensor=input_tensor, targets=targets)[0]

    # Normalize base image into a 512x512 RGB float32 array
    display_image = image.convert("RGB").resize((512, 512))
    display_np = np.array(display_image, dtype=np.float32) / 255.0

    # Overlay heatmap on retinal fundus photo
    visualization = show_cam_on_image(
        display_np,
        grayscale_cam,
        use_rgb=True,
    )

    return visualization


class GradCAMExplainer:
    def __init__(self, model: nn.Module, results_dir: Optional[str] = None):
        self.model = model

        # Ensure absolute resolution to the ml-services/results directory
        if results_dir:
            self.results_dir = Path(results_dir).resolve()
        else:
            self.results_dir = Path(__file__).resolve().parents[1] / "results"

        self.results_dir.mkdir(parents=True, exist_ok=True)

    def generate_explanation(
        self,
        input_tensor: torch.Tensor,
        pil_image: Image.Image,
        target_class: int,
    ) -> str:
        # Generate RGB overlay matrix
        visualization = generate_gradcam(
            model=self.model,
            input_tensor=input_tensor,
            image=pil_image,
            predicted_class=target_class,
        )

        # Save to disk as JPEG for FastAPI static mount
        filename = f"cam_{uuid.uuid4().hex}.jpg"
        save_path = self.results_dir / filename
        cv2.imwrite(
            str(save_path), cv2.cvtColor(visualization, cv2.COLOR_RGB2BGR)
        )

        return f"/results/{filename}"

# import os
# import uuid
# import cv2
# import numpy as np
# import torch
# import torch.nn as nn
# from PIL import Image
# from pytorch_grad_cam import GradCAM
# from pytorch_grad_cam.utils.model_targets import ClassifierOutputTarget
# from pytorch_grad_cam.utils.image import show_cam_on_image


# def generate_gradcam(
#     model: nn.Module,
#     input_tensor: torch.Tensor,
#     image: Image.Image,
#     predicted_class: int
# ) -> np.ndarray:
#     """
#     Computes Grad-CAM saliency overlay over the input fundus image.
#     """
#     target_layers = [model.features[-1]]

#     cam = GradCAM(
#         model=model,
#         target_layers=target_layers
#     )

#     targets = [ClassifierOutputTarget(predicted_class)]

#     grayscale_cam = cam(
#         input_tensor=input_tensor,
#         targets=targets
#     )[0]

#     display_image = image.resize((512, 512))
#     display_np = np.array(display_image) / 255.0

#     visualization = show_cam_on_image(
#         display_np.astype(np.float32),
#         grayscale_cam,
#         use_rgb=True
#     )

#     return visualization


# class GradCAMExplainer:
#     def __init__(self, model: nn.Module, results_dir: str = "results"):
#         self.model = model
#         self.results_dir = results_dir
#         os.makedirs(self.results_dir, exist_ok=True)

#     def generate_explanation(
#         self,
#         input_tensor: torch.Tensor,
#         pil_image: Image.Image,
#         target_class: int
#     ) -> str:
#         # Generate the RGB overlay array
#         visualization = generate_gradcam(
#             model=self.model,
#             input_tensor=input_tensor,
#             image=pil_image,
#             predicted_class=target_class
#         )

#         # Save to disk as JPG for static serving
#         filename = f"cam_{uuid.uuid4().hex}.jpg"
#         save_path = os.path.join(self.results_dir, filename)
#         cv2.imwrite(save_path, cv2.cvtColor(visualization, cv2.COLOR_RGB2BGR))

#         return f"/results/{filename}"




# import os
# import uuid
# import cv2
# import numpy as np
# import torch
# import torch.nn as nn
# from pathlib import Path
# from PIL import Image
# from pytorch_grad_cam import GradCAM
# from pytorch_grad_cam.utils.model_targets import ClassifierOutputTarget
# from pytorch_grad_cam.utils.image import show_cam_on_image


# def generate_gradcam(
#     model: nn.Module,
#     input_tensor: torch.Tensor,
#     image: Image.Image,
#     predicted_class: int
# ) -> np.ndarray:
#     """
#     Computes Grad-CAM saliency overlay over the input retinal fundus image.
#     """
#     # Target the final convolutional block of EfficientNetV2-S
#     target_layers = [model.features[-1]]

#     # GradCAM needs gradients enabled on the input and model
#     cam = GradCAM(
#         model=model,
#         target_layers=target_layers
#     )

#     targets = [ClassifierOutputTarget(int(predicted_class))]

#     # Ensure input tensor is on correct device with gradients enabled
#     grayscale_cam = cam(
#         input_tensor=input_tensor,
#         targets=targets
#     )[0]

#     # Resize original image to 512x512 matching input dimension
#     display_image = image.convert("RGB").resize((512, 512))
#     display_np = np.array(display_image, dtype=np.float32) / 255.0

#     visualization = show_cam_on_image(
#         display_np,
#         grayscale_cam,
#         use_rgb=True
#     )

#     return visualization


# class GradCAMExplainer:
#     def __init__(self, model: nn.Module, results_dir: str = None):
#         self.model = model
        
#         # Always resolve to absolute ml-services/results path
#         if results_dir:
#             self.results_dir = Path(results_dir).resolve()
#         else:
#             self.results_dir = Path(__file__).resolve().parents[1] / "results"
            
#         self.results_dir.mkdir(parents=True, exist_ok=True)

#     def generate_explanation(
#         self,
#         input_tensor: torch.Tensor,
#         pil_image: Image.Image,
#         target_class: int
#     ) -> str:
#         # Generate the RGB overlay array
#         visualization = generate_gradcam(
#             model=self.model,
#             input_tensor=input_tensor,
#             image=pil_image,
#             predicted_class=target_class
#         )

#         # Save to disk as JPEG for static serving
#         filename = f"cam_{uuid.uuid4().hex}.jpg"
#         save_path = self.results_dir / filename
#         cv2.imwrite(str(save_path), cv2.cvtColor(visualization, cv2.COLOR_RGB2BGR))

#         # Return static route path
#         return f"/results/{filename}"
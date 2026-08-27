


# import io
# from pathlib import Path
# from typing import Any, Dict, Optional, Union
import io
import traceback
from pathlib import Path
from typing import Any, Dict, Optional, Union

import torch
from PIL import Image

try:
    from inference.gradcam import GradCAMExplainer
except ImportError:
    try:
        from gradcam import GradCAMExplainer
    except ImportError:
        from explainability.gradcam import GradCAMExplainer

from model.model import load_model
from preprocessing.transforms import val_transform


class DRPredictor:
    def __init__(
        self,
        weights_path: Optional[str] = None,
        device_setting: Optional[str] = None,
        results_dir: Optional[str] = None,
        **kwargs,
    ):
        # Resolve results directory relative to ml-services root
        project_root = Path(__file__).resolve().parents[1]
        self.results_dir = Path(results_dir).resolve() if results_dir else (project_root / "results")
        self.results_dir.mkdir(parents=True, exist_ok=True)

        try:
            self.model, self.device = load_model(
                weights_path=weights_path, device=device_setting
            )
        except TypeError:
            self.model, self.device = load_model()

        self.model.eval()

        # Initialize Grad-CAM Explainer
        try:
            self.explainer = GradCAMExplainer(
                model=self.model, results_dir=str(self.results_dir)
            )
            print("[INFO] GradCAMExplainer initialized successfully.")
        except Exception as e:
            print(f"[ERROR] Failed to initialize GradCAMExplainer: {e}")
            traceback.print_exc()
            self.explainer = None

        self.class_names = [
            "No DR",
            "Mild",
            "Moderate",
            "Severe",
            "Proliferative",
        ]

    def predict(
        self, image_input: Union[str, Path, bytes, Image.Image]
    ) -> Dict[str, Any]:
        if isinstance(image_input, (str, Path)):
            image = Image.open(str(image_input)).convert("RGB")
        elif isinstance(image_input, bytes):
            image = Image.open(io.BytesIO(image_input)).convert("RGB")
        elif isinstance(image_input, Image.Image):
            image = image_input.convert("RGB")
        else:
            raise ValueError(
                "Input must be a file path string, Path, bytes, or PIL Image object."
            )

        image_tensor = val_transform(image).unsqueeze(0).to(self.device)

        # 1. Forward Pass (Inference)
        with torch.no_grad():
            output = self.model(image_tensor)
            probabilities = torch.softmax(output, dim=1)

        predicted_class = torch.argmax(probabilities, dim=1).item()
        confidence = probabilities[0, predicted_class].item()
        diagnosis = self.class_names[predicted_class]
        referable = bool(predicted_class >= 2)

        recommendation = (
            "Further ophthalmic evaluation"
            if referable
            else "Routine screening follow-up"
        )

        # 2. Grad-CAM Generation Pass
        gradcam_url = None
        if self.explainer is not None:
            try:
                # pytorch-grad-cam requires gradients enabled during backward step
                with torch.set_grad_enabled(True):
                    gradcam_url = self.explainer.generate_explanation(
                        input_tensor=image_tensor.clone(),
                        pil_image=image,
                        target_class=predicted_class,
                    )
            except Exception as e:
                print(f"[ERROR] Grad-CAM generation failed: {e}")
                traceback.print_exc()

        return {
            "grade": predicted_class,
            "diagnosis": diagnosis,
            "confidence": round(confidence, 4),
            "referable": referable,
            "recommendation": recommendation,
            "gradcam_url": gradcam_url,
        }
# import torch
# from PIL import Image

# # Import GradCAMExplainer from the same directory or explainability module
# try:
#     from inference.gradcam import GradCAMExplainer
# except ImportError:
#     try:
#         from gradcam import GradCAMExplainer
#     except ImportError:
#         from explainability.gradcam import GradCAMExplainer

# from model.model import load_model
# from preprocessing.transforms import val_transform


# class DRPredictor:
#     def __init__(
#         self,
#         weights_path: Optional[str] = None,
#         device_setting: Optional[str] = None,
#         results_dir: Optional[str] = None,
#         **kwargs,
#     ):
#         self.results_dir = Path(results_dir) if results_dir else Path("results")
#         self.results_dir.mkdir(parents=True, exist_ok=True)

#         try:
#             self.model, self.device = load_model(
#                 weights_path=weights_path, device=device_setting
#             )
#         except TypeError:
#             self.model, self.device = load_model()

#         self.model.eval()

#         # Initialize Grad-CAM
#         try:
#             self.explainer = GradCAMExplainer(
#                 model=self.model, results_dir=str(self.results_dir)
#             )
#         except Exception as e:
#             print(f"[ERROR] Failed to initialize GradCAMExplainer: {e}")
#             self.explainer = None

#         self.class_names = [
#             "No DR",
#             "Mild",
#             "Moderate",
#             "Severe",
#             "Proliferative",
#         ]

#     def predict(
#         self, image_input: Union[str, Path, bytes, Image.Image]
#     ) -> Dict[str, Any]:
#         if isinstance(image_input, (str, Path)):
#             image = Image.open(str(image_input)).convert("RGB")
#         elif isinstance(image_input, bytes):
#             image = Image.open(io.BytesIO(image_input)).convert("RGB")
#         elif isinstance(image_input, Image.Image):
#             image = (
#                 image_input.convert("RGB")
#                 if image_input.mode != "RGB"
#                 else image_input
#             )
#         else:
#             raise ValueError(
#                 "Input must be a file path string, Path, bytes, or PIL Image object."
#             )

#         image_tensor = val_transform(image).unsqueeze(0).to(self.device)

#         with torch.no_grad():
#             output = self.model(image_tensor)
#             probabilities = torch.softmax(output, dim=1)

#         predicted_class = torch.argmax(probabilities, dim=1).item()
#         confidence = probabilities[0, predicted_class].item()
#         diagnosis = self.class_names[predicted_class]
#         referable = bool(predicted_class >= 2)

#         recommendation = (
#             "Further ophthalmic evaluation"
#             if referable
#             else "Routine screening follow-up"
#         )

#         # Generate Grad-CAM image
#         gradcam_url = None
#         if self.explainer is not None:
#             try:
#                 # GradCAM requires gradients: enable grad temporarily for the explainer pass
#                 with torch.set_grad_enabled(True):
#                     relative_path = self.explainer.generate_explanation(
#                         input_tensor=image_tensor,
#                         pil_image=image,
#                         target_class=predicted_class,
#                     )
#                 # Build complete absolute URL pointing to FastAPI static mount
#                 # gradcam_url = f"http://localhost:8000{relative_path}"
#                 gradcam_url = relative_path
#             except Exception as e:
#                 print(f"[ERROR] Grad-CAM generation failed: {e}")

#         return {
#             "grade": predicted_class,
#             "diagnosis": diagnosis,
#             "confidence": round(confidence, 4),
#             "referable": referable,
#             "recommendation": recommendation,
#             "gradcam_url": gradcam_url,
#         }

# import io
# import traceback
# from pathlib import Path
# from typing import Any, Dict, Optional, Union

# import torch
# from PIL import Image

# try:
#     from inference.gradcam import GradCAMExplainer
# except ImportError:
#     try:
#         from gradcam import GradCAMExplainer
#     except ImportError:
#         from explainability.gradcam import GradCAMExplainer

# from model.model import load_model
# from preprocessing.transforms import val_transform


# class DRPredictor:
#     def __init__(
#         self,
#         weights_path: Optional[str] = None,
#         device_setting: Optional[str] = None,
#         results_dir: Optional[str] = None,
#         **kwargs,
#     ):
#         # Resolve static results path
#         project_root = Path(__file__).resolve().parents[1]
#         self.results_dir = Path(results_dir).resolve() if results_dir else (project_root / "results")
#         self.results_dir.mkdir(parents=True, exist_ok=True)

#         try:
#             self.model, self.device = load_model(
#                 weights_path=weights_path, device=device_setting
#             )
#         except TypeError:
#             self.model, self.device = load_model()

#         self.model.eval()

#         # Initialize Grad-CAM Explainer
#         try:
#             self.explainer = GradCAMExplainer(
#                 model=self.model, results_dir=str(self.results_dir)
#             )
#             print("[INFO] GradCAMExplainer initialized successfully.")
#         except Exception as e:
#             print(f"[ERROR] Failed to initialize GradCAMExplainer: {e}")
#             traceback.print_exc()
#             self.explainer = None

#         self.class_names = [
#             "No DR",
#             "Mild",
#             "Moderate",
#             "Severe",
#             "Proliferative",
#         ]

#     def predict(
#         self, image_input: Union[str, Path, bytes, Image.Image]
#     ) -> Dict[str, Any]:
#         if isinstance(image_input, (str, Path)):
#             image = Image.open(str(image_input)).convert("RGB")
#         elif isinstance(image_input, bytes):
#             image = Image.open(io.BytesIO(image_input)).convert("RGB")
#         elif isinstance(image_input, Image.Image):
#             image = image_input.convert("RGB")
#         else:
#             raise ValueError(
#                 "Input must be a file path string, Path, bytes, or PIL Image object."
#             )

#         image_tensor = val_transform(image).unsqueeze(0).to(self.device)

#         # 1. Forward Pass
#         with torch.no_grad():
#             output = self.model(image_tensor)
#             probabilities = torch.softmax(output, dim=1)

#         predicted_class = torch.argmax(probabilities, dim=1).item()
#         confidence = probabilities[0, predicted_class].item()
#         diagnosis = self.class_names[predicted_class]
#         referable = bool(predicted_class >= 2)

#         recommendation = (
#             "Further ophthalmic evaluation"
#             if referable
#             else "Routine screening follow-up"
#         )

#         # 2. Grad-CAM Generation Pass
#         gradcam_url = None
#         if self.explainer is not None:
#             try:
#                 # pytorch-grad-cam requires gradients enabled during backward step
#                 with torch.set_grad_enabled(True):
#                     gradcam_url = self.explainer.generate_explanation(
#                         input_tensor=image_tensor.clone(),
#                         pil_image=image,
#                         target_class=predicted_class,
#                     )
#             except Exception as e:
#                 print(f"[ERROR] Grad-CAM generation failed: {e}")
#                 traceback.print_exc()

#         return {
#             "grade": predicted_class,
#             "diagnosis": diagnosis,
#             "confidence": round(confidence, 4),
#             "referable": referable,
#             "recommendation": recommendation,
#             "gradcam_url": gradcam_url,
#         }
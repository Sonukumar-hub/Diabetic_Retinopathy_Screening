# 

import torch
import torch.nn as nn
from pathlib import Path
from typing import Optional, Tuple
from torchvision.models import efficientnet_v2_s


def create_model(num_classes: int = 5) -> nn.Module:
    """
    Constructs the EfficientNetV2-S architecture configured for DR classification.
    """
    model = efficientnet_v2_s(weights=None)
    in_features = model.classifier[1].in_features
    model.classifier[1] = nn.Linear(in_features, num_classes)
    return model


def load_model(
    weights_path: Optional[str] = None,
    device: Optional[str] = None
) -> Tuple[nn.Module, torch.device]:
    """
    Instantiates the model, loads checkpoint weights, and moves it to the target compute device.
    """
    # 1. Determine Device
    if device is not None:
        target_device = torch.device(device if (device == "cuda" and torch.cuda.is_available()) else "cpu")
    else:
        target_device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

    # 2. Build Model
    model = create_model(num_classes=5)

    # 3. Resolve Checkpoint Weight Path
    if weights_path:
        weight_path = Path(weights_path).resolve()
    else:
        project_root = Path(__file__).resolve().parents[1]
        weight_path = project_root / "weights" / "best_finetuned_aptos.pth"

    if not weight_path.exists():
        raise FileNotFoundError(f"Weights file not found at: {weight_path}")

    # 4. Load State Dict
    checkpoint = torch.load(
        str(weight_path),
        map_location=target_device,
        weights_only=True
    )
    
    # Handle both raw state_dict and trainer checkpoint wrappers (e.g. {'model_state_dict': ...})
    state_dict = checkpoint.get("model_state_dict", checkpoint) if isinstance(checkpoint, dict) else checkpoint
    model.load_state_dict(state_dict)

    # 5. Move to Device & Set Evaluation Mode
    model = model.to(target_device)
    model.eval()

    return model, target_device
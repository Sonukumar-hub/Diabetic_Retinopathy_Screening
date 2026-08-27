import torch
import torch.nn as nn
from pathlib import Path
from torchvision.models import efficientnet_v2_s


def create_model():
    model = efficientnet_v2_s(
        weights=None
    )

    in_features = model.classifier[1].in_features

    model.classifier[1] = nn.Linear(
        in_features,
        5
    )

    return model


def load_model():
    device = torch.device(
        "cuda" if torch.cuda.is_available() else "cpu"
    )

    model = create_model()

    project_root = Path(
        __file__
    ).resolve().parents[1]

    weight_path = (
        project_root
        / "weights"
        / "best_finetuned_aptos.pth"
    )

    if not weight_path.exists():
        raise FileNotFoundError(f"Weights file not found at: {weight_path}")

    model.load_state_dict(
        torch.load(
            weight_path,
            map_location=device
        )
    )

    model = model.to(device)
    model.eval()

    return model, device
from torchvision import transforms
from PIL import Image
import torch

IMG_SIZE = 512

val_transform = transforms.Compose([
    transforms.Resize((IMG_SIZE, IMG_SIZE)),
    transforms.ToTensor(),
    # Include ImageNet normalization if your model was trained with it:
    # transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])


def preprocess_image(image: Image.Image) -> torch.Tensor:
    """
    Ensures RGB mode and applies the validation transform.
    """
    if image.mode != "RGB":
        image = image.convert("RGB")
    return val_transform(image)
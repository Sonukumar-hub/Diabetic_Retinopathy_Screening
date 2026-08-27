# import os
# from contextlib import asynccontextmanager
# from pathlib import Path
# from typing import Optional

# from fastapi import FastAPI, File, HTTPException, UploadFile, status
# from fastapi.middleware.cors import CORSMiddleware
# from fastapi.staticfiles import StaticFiles
# from pydantic import BaseModel, Field

# from inference.predictor import DRPredictor

# # Ensure directories exist before mounting static files
# BASE_DIR = Path(__file__).resolve().parent
# RESULTS_DIR = BASE_DIR / "results"
# RESULTS_DIR.mkdir(parents=True, exist_ok=True)

# MODEL_PATH = BASE_DIR / "weights" / "best_finetuned_aptos.pth"
# DEVICE = "cuda"  # Auto-handled in model loader or fallback


# @asynccontextmanager
# async def lifespan(app: FastAPI):
#     # Initialize predictor once at startup
#     app.state.predictor = DRPredictor(
#         weights_path=str(MODEL_PATH) if MODEL_PATH.exists() else None,
#         device_setting=DEVICE,
#         results_dir=str(RESULTS_DIR),
#     )
#     yield
#     app.state.predictor = None


# app = FastAPI(
#     title="Diabetic Retinopathy Screening API",
#     version="1.0.0",
#     lifespan=lifespan,
# )

# # Enable CORS for frontend/backend cross-origin requests
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # Mount static file route for serving Grad-CAM heatmaps
# app.mount("/results", StaticFiles(directory=str(RESULTS_DIR)), name="results")


# class PredictionResponse(BaseModel):
#     grade: int = Field(..., description="DR severity grade (0 to 4)")
#     diagnosis: str = Field(..., description="Diagnosis label")
#     confidence: float = Field(..., description="Prediction confidence score")
#     referable: bool = Field(..., description="Indicates referral needed")
#     recommendation: str = Field(..., description="Clinical recommendation")
#     gradcam_url: Optional[str] = Field(None, description="Path or URL to Grad-CAM heatmap")


# @app.get("/health", tags=["Health"])
# async def health_check():
#     predictor_ready = getattr(app.state, "predictor", None) is not None
#     return {
#         "status": "healthy" if predictor_ready else "degraded",
#         "ready": predictor_ready,
#     }


# @app.post(
#     "/predict",
#     response_model=PredictionResponse,
#     status_code=status.HTTP_200_OK,
#     tags=["Inference"],
# )
# async def predict(
#     image: UploadFile = File(...),  # Matches multipart field name 'image' from Express
# ):
#     if not image.content_type or not image.content_type.startswith("image/"):
#         raise HTTPException(
#             status_code=status.HTTP_400_BAD_REQUEST,
#             detail="Uploaded file must be a valid image.",
#         )

#     try:
#         contents = await image.read()
#         predictor: DRPredictor = app.state.predictor
#         if predictor is None:
#             raise RuntimeError("Model predictor is not initialized.")

#         result = predictor.predict(contents)
#         return result
#     except Exception as e:
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail=f"Inference failed: {str(e)}",
#         )

import io
import os
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, File, HTTPException, UploadFile, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from PIL import Image
from pydantic import BaseModel, Field

from inference.predictor import DRPredictor
from preprocessing.transforms import is_valid_fundus_image

# Ensure directories exist before mounting static files
BASE_DIR = Path(__file__).resolve().parent
RESULTS_DIR = BASE_DIR / "results"
RESULTS_DIR.mkdir(parents=True, exist_ok=True)

MODEL_PATH = BASE_DIR / "weights" / "best_finetuned_aptos.pth"
DEVICE = "cuda"  # Auto-handled in model loader or fallback


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize predictor once at startup
    app.state.predictor = DRPredictor(
        weights_path=str(MODEL_PATH) if MODEL_PATH.exists() else None,
        device_setting=DEVICE,
        results_dir=str(RESULTS_DIR),
    )
    yield
    app.state.predictor = None


app = FastAPI(
    title="Diabetic Retinopathy Screening API",
    version="1.0.0",
    lifespan=lifespan,
)

# Enable CORS for frontend/backend cross-origin requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static file route for serving Grad-CAM heatmaps
app.mount("/results", StaticFiles(directory=str(RESULTS_DIR)), name="results")


class PredictionResponse(BaseModel):
    grade: int = Field(..., description="DR severity grade (0 to 4)")
    diagnosis: str = Field(..., description="Diagnosis label")
    confidence: float = Field(..., description="Prediction confidence score")
    referable: bool = Field(..., description="Indicates referral needed")
    recommendation: str = Field(..., description="Clinical recommendation")
    gradcam_url: Optional[str] = Field(None, description="Path or URL to Grad-CAM heatmap")


@app.get("/health", tags=["Health"])
async def health_check():
    predictor_ready = getattr(app.state, "predictor", None) is not None
    return {
        "status": "healthy" if predictor_ready else "degraded",
        "ready": predictor_ready,
    }


@app.post(
    "/predict",
    response_model=PredictionResponse,
    status_code=status.HTTP_200_OK,
    tags=["Inference"],
)
async def predict(
    image: UploadFile = File(...),
):
    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file must be a valid image.",
        )

    # 1. Parse Image
    try:
        contents = await image.read()
        pil_image = Image.open(io.BytesIO(contents)).convert("RGB")
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unable to parse image data: {str(exc)}",
        )

    # 2. Pre-Screening Quality & Fundus Validation
    is_valid, reason = is_valid_fundus_image(pil_image)
    if not is_valid:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Invalid retinal fundus image: {reason}",
        )

    # 3. Model Inference & Grad-CAM Generation
    predictor: DRPredictor = getattr(app.state, "predictor", None)
    if predictor is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Model predictor is not initialized.",
        )

    try:
        result = predictor.predict(pil_image)
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Inference failed: {str(e)}",
        )
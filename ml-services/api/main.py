import io
from contextlib import asynccontextmanager
from typing import Optional

from fastapi import FastAPI, File, HTTPException, UploadFile, status
from pydantic import BaseModel, Field
from PIL import Image, UnidentifiedImageError

from inference.predictor import DRPredictor

# Singleton container for predictor
predictor: Optional[DRPredictor] = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    global predictor
    # Load model weights once during startup
    predictor = DRPredictor()
    yield
    # Clean up resources if needed on shutdown
    predictor = None


app = FastAPI(
    title="Diabetic Retinopathy Screening API",
    version="1.0.0",
    lifespan=lifespan,
)


class PredictionResponse(BaseModel):
    grade: int = Field(..., description="DR severity grade (0 to 4)")
    diagnosis: str = Field(..., description="Diagnosis label")
    confidence: float = Field(..., description="Prediction confidence score")
    referable: bool = Field(..., description="Indicates if referable to ophthalmologist")
    recommendation: str = Field(..., description="Clinical action recommendation")


@app.get("/health", tags=["Health"])
async def health_check():
    return {"status": "healthy", "model_loaded": predictor is not None}


@app.post(
    "/predict",
    response_model=PredictionResponse,
    status_code=status.HTTP_200_OK,
    tags=["Inference"],
)
async def predict_dr(file: UploadFile = File(...)):
    # Validate content type
    if not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file must be a valid image (JPEG, PNG, etc.).",
        )

    try:
        # Read file contents into memory and open with PIL
        image_bytes = await file.read()
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")

        # Run inference using the pre-loaded predictor
        result = predictor.predict(image)
        return result

    except UnidentifiedImageError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Failed to decode image. The file format may be unsupported or corrupted.",
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Inference error: {str(e)}",
        )
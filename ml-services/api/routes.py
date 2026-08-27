import io
import logging
from PIL import Image, UnidentifiedImageError
from fastapi import APIRouter, UploadFile, File, HTTPException, status, Request
from fastapi.responses import JSONResponse

logger = logging.getLogger("dr_inference")
router = APIRouter()

ALLOWED_MIME_TYPES = {"image/jpeg", "image/png", "image/jpg"}

@router.get("/health", status_code=status.HTTP_200_OK)
async def health_check(request: Request):
    predictor = getattr(request.app.state, "predictor", None)
    return {
        "status": "healthy" if predictor is not None else "degraded",
        "device": str(predictor.device) if predictor else "unassigned",
        "model": "EfficientNetV2-S",
        "input_resolution": "512x512"
    }

@router.post("/predict", status_code=status.HTTP_200_OK)
async def predict_retinal_image(request: Request, image: UploadFile = File(...)):
    predictor = getattr(request.app.state, "predictor", None)
    if predictor is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Inference engine not initialized."
        )

    if image.content_type not in ALLOWED_MIME_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid file format: {image.content_type}. Only JPEG, JPG, and PNG are allowed."
        )

    try:
        contents = await image.read()
        pil_image = Image.open(io.BytesIO(contents))
        pil_image.verify()
        pil_image = Image.open(io.BytesIO(contents))
    except (UnidentifiedImageError, Exception):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file is corrupted or not a valid image."
        )

    try:
        result = predictor.predict(pil_image)
        return JSONResponse(content=result)
    except Exception as e:
        logger.exception(f"Inference error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Inference computation failure."
        )
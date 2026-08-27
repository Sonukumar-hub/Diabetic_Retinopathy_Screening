from pathlib import Path

from inference.predictor import DRPredictor


PROJECT_ROOT = Path(__file__).resolve().parents[1]

TEST_IMAGE = (
    PROJECT_ROOT
    / "tests"
    / "test_image.png"
)


def main():

    print("=" * 60)
    print("DR MODEL RUNTIME TEST")
    print("=" * 60)

    print("Test image:", TEST_IMAGE)

    if not TEST_IMAGE.exists():
        print("ERROR: Test image not found.")
        return

    predictor = DRPredictor()

    result = predictor.predict(
        str(TEST_IMAGE)
    )

    print("\nPrediction Result")
    print("-----------------")
    print("Grade        :", result["grade"])
    print("Diagnosis    :", result["diagnosis"])
    print(
        "Confidence   :",
        f"{result['confidence'] * 100:.2f}%"
    )
    print(
        "Referable DR:",
        "YES" if result["referable"] else "NO"
    )
    print(
        "Recommendation:",
        result["recommendation"]
    )

    print("=" * 60)
    print("MODEL RUNTIME TEST PASSED")
    print("=" * 60)


if __name__ == "__main__":
    main()
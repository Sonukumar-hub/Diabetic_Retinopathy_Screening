import { useState } from 'react';
import { predictionApi } from '../api/predictionApi';

export function usePrediction() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const executePrediction = async (file) => {
    setLoading(true);
    setError(null);
    try {
      const response = await predictionApi.predict(file);
      if (response.data?.success) {
        setResult(response.data.result);
        return response.data.result;
      }
      throw new Error('Inference failed.');
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Error executing AI screening.';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const resetPrediction = () => {
    setLoading(false);
    setError(null);
    setResult(null);
  };

  return { loading, error, result, executePrediction, resetPrediction };
}
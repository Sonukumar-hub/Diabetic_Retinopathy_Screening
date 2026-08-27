import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import { ENV } from '../config/env.js';

export const mlService = {
  async predictImage(filePath) {
    const form = new FormData();
    form.append('image', fs.createReadStream(filePath));

    const mlUrl = `${ENV.ML_SERVICE_URL || 'http://127.0.0.1:8000'}/predict`;

    try {
      const response = await axios.post(mlUrl, form, {
        headers: {
          ...form.getHeaders(),
        },
        timeout: 30000, // 30s timeout for model inference
      });

      return response.data;
    } catch (error) {
      if (error.code === 'ECONNREFUSED') {
        throw new Error('ML microservice is offline or unreachable on port 8000.');
      }
      const message = error.response?.data?.detail || error.message || 'ML Inference failed';
      throw new Error(`ML Service Error: ${message}`);
    }
  },
};
import axios from 'axios';
import type { ImageResultType, DigitResultType, LetterResultType, CifarResultType } from '../types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8001',
});

export const classifyImage = async (file: File): Promise<ImageResultType> => {
  const fd = new FormData();
  fd.append('file', file);
  const { data } = await api.post<ImageResultType>('/predict/image', fd);
  return data;
};

export const classifyDigit = async (blob: Blob): Promise<DigitResultType> => {
  const fd = new FormData();
  fd.append('file', blob, 'digit.png');
  const { data } = await api.post<DigitResultType>('/predict/digit', fd);
  return data;
};

export const classifyLetter = async (blob: Blob): Promise<LetterResultType> => {
  const fd = new FormData();
  fd.append('file', blob, 'letter.png');
  const { data } = await api.post<LetterResultType>('/predict/letter', fd);
  return data;
};

export const classifyCifar = async (file: File): Promise<CifarResultType> => {
  const fd = new FormData();
  fd.append('file', file);
  const { data } = await api.post<CifarResultType>('/predict/cifar', fd);
  return data;
};

// Ping the server to wake it up from Render's free tier sleep
export const pingServer = async () => {
  try {
    await api.get('/');
  } catch (error) {
    // Ignore errors for the ping
  }
};

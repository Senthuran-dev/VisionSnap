import axios from 'axios';
import type { ImageResultType, DigitResultType } from '../types';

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

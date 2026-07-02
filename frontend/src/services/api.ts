import axios from 'axios';
import type { CatDogResultType, DigitResultType } from '../types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8000',
});

export const classifyCatDog = async (file: File): Promise<CatDogResultType> => {
  const fd = new FormData();
  fd.append('file', file);
  const { data } = await api.post<CatDogResultType>('/predict/catdog', fd);
  return data;
};

export const classifyDigit = async (blob: Blob): Promise<DigitResultType> => {
  const fd = new FormData();
  fd.append('file', blob, 'digit.png');
  const { data } = await api.post<DigitResultType>('/predict/digit', fd);
  return data;
};

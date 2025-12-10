import axios from 'axios';
import { ScraperResponse } from '../types';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const scraperService = {
  startScraping: async (productName: string): Promise<ScraperResponse> => {
    const response = await api.post<ScraperResponse>('/scraper/start', {
      product_name: productName,
    });
    return response.data;
  },
};


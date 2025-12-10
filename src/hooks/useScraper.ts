import { useMutation } from '@tanstack/react-query';
import { scraperService } from '../services/api';
import { ScraperResponse } from '../types';

export const useScraper = () => {
  return useMutation<ScraperResponse, Error, string>({
    mutationFn: (productName: string) => scraperService.startScraping(productName),
  });
};


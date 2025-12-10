import { WholesaleItem, RetailItem, ComparisonData } from '../types';

export const calculateComparison = (
  wholesale: WholesaleItem[],
  retail: RetailItem[]
): ComparisonData => {
  if (wholesale.length === 0 || retail.length === 0) {
    return {
      bestRetailPrice: 0,
      bestWholesalePrice: 0,
      estimatedProfit: 0,
      recommendedSupplier: null,
      recommendedRetailPlatform: null,
    };
  }

  // Find best (lowest) wholesale price
  const bestWholesale = wholesale.reduce((best, current) => {
    return current.unit_price_pkr < best.unit_price_pkr ? current : best;
  }, wholesale[0]);

  // Find best (highest) retail price
  const bestRetail = retail.reduce((best, current) => {
    return current.list_price > best.list_price ? current : best;
  }, retail[0]);

  // Calculate profit per unit
  const estimatedProfit = bestRetail.list_price - bestWholesale.unit_price_pkr;

  return {
    bestRetailPrice: bestRetail.list_price,
    bestWholesalePrice: bestWholesale.unit_price_pkr,
    estimatedProfit: Math.max(0, estimatedProfit),
    recommendedSupplier: bestWholesale,
    recommendedRetailPlatform: bestRetail,
  };
};


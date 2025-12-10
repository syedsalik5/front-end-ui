import { useEffect, useState } from 'react';
import { Target, TrendingUp, DollarSign, Package, AlertCircle, CheckCircle2 } from 'lucide-react';
import { ScraperResponse } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { calculateComparison } from '@/utils/comparison';
import Badge from '@/components/ui/Badge';

export default function Strategy() {
  const [data, setData] = useState<ScraperResponse | null>(null);
  const [comparisonData, setComparisonData] = useState<any>(null);

  useEffect(() => {
    const storedData = sessionStorage.getItem('scraperResult');
    if (storedData) {
      try {
        const parsed = JSON.parse(storedData);
        setData(parsed);
        const comparison = calculateComparison(
          parsed.wholesale.made_in_china || [],
          parsed.retail || []
        );
        setComparisonData(comparison);
      } catch (err) {
        console.error('Failed to parse data:', err);
      }
    }
  }, []);

  if (!data) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              No strategy data available. Please search for a product first.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const wholesaleItems = data.wholesale.made_in_china || [];
  const retailItems = data.retail || [];

  const strategies = [
    {
      title: 'Optimal Purchase Strategy',
      icon: Package,
      items: comparisonData?.recommendedSupplier
        ? [
            {
              label: 'Recommended Supplier',
              value: comparisonData.recommendedSupplier.supplier,
              status: 'success',
            },
            {
              label: 'Minimum Order Quantity',
              value: `${comparisonData.recommendedSupplier.moq.toLocaleString()} units`,
              status: 'info',
            },
            {
              label: 'Unit Cost',
              value: `${comparisonData.recommendedSupplier.unit_price_pkr.toLocaleString()} PKR`,
              status: 'info',
            },
            {
              label: 'Lead Time',
              value: comparisonData.recommendedSupplier.lead_time || 'N/A',
              status: 'info',
            },
          ]
        : [],
    },
    {
      title: 'Sales Strategy',
      icon: TrendingUp,
      items: comparisonData?.recommendedRetailPlatform
        ? [
            {
              label: 'Target Platform',
              value: comparisonData.recommendedRetailPlatform.platform,
              status: 'success',
            },
            {
              label: 'Competitive Price Range',
              value: `${Math.min(...retailItems.map((r) => r.list_price)).toLocaleString()} - ${Math.max(...retailItems.map((r) => r.list_price)).toLocaleString()} PKR`,
              status: 'info',
            },
            {
              label: 'Recommended Selling Price',
              value: comparisonData.recommendedRetailPlatform.list_price
                ? `${(comparisonData.recommendedRetailPlatform.list_price * 0.95).toLocaleString()} PKR`
                : 'N/A',
              status: 'success',
            },
            {
              label: 'Profit Margin',
              value: comparisonData.estimatedProfit > 0
                ? `${((comparisonData.estimatedProfit / comparisonData.bestWholesalePrice) * 100).toFixed(1)}%`
                : '0%',
              status: comparisonData.estimatedProfit > 0 ? 'success' : 'warning',
            },
          ]
        : [],
    },
    {
      title: 'Market Insights',
      icon: Target,
      items: [
        {
          label: 'Total Suppliers Found',
          value: wholesaleItems.length.toString(),
          status: 'info',
        },
        {
          label: 'Total Retail Competitors',
          value: retailItems.length.toString(),
          status: 'info',
        },
        {
          label: 'Market Opportunity',
          value:
            comparisonData?.estimatedProfit > 0
              ? 'High - Good profit potential'
              : 'Low - Consider alternative products',
          status: comparisonData?.estimatedProfit > 0 ? 'success' : 'warning',
        },
      ],
    },
  ];

  const recommendations = [
    {
      type: 'success',
      icon: CheckCircle2,
      title: 'Recommended Actions',
      items: comparisonData?.estimatedProfit > 0
        ? [
            'Purchase from recommended supplier at optimal MOQ',
            `Target selling price: ${comparisonData.recommendedRetailPlatform?.list_price ? (comparisonData.recommendedRetailPlatform.list_price * 0.95).toLocaleString() : 'N/A'} PKR`,
            'Focus on the recommended retail platform for maximum visibility',
            'Consider bulk purchasing to reduce unit costs further',
          ]
        : [
            'This product may not be profitable at current market rates',
            'Consider negotiating better wholesale prices',
            'Explore alternative suppliers or products',
            'Review market demand before investing',
          ],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Sales Strategy</h1>
        <p className="text-muted-foreground">
          AI-powered recommendations for {data.product_name}
        </p>
      </div>

      {/* Strategy Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {strategies.map((strategy, index) => {
          const Icon = strategy.icon;
          return (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">{strategy.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {strategy.items.length > 0 ? (
                  strategy.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex justify-between items-start">
                      <span className="text-sm text-muted-foreground">{item.label}:</span>
                      <div className="text-right">
                        <span className="text-sm font-medium">{item.value}</span>
                        {item.status === 'success' && (
                          <Badge variant="secondary" className="ml-2 bg-green-100 text-green-800">
                            Recommended
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No data available</p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recommendations */}
      {recommendations.map((rec, index) => {
        const Icon = rec.icon;
        return (
          <Card key={index} className="border-2 border-primary/20">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Icon
                  className={`h-5 w-5 ${
                    rec.type === 'success' ? 'text-green-600' : 'text-yellow-600'
                  }`}
                />
                <CardTitle>{rec.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {rec.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        );
      })}

      {/* Profit Analysis */}
      {comparisonData && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary" />
              Profit Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Best Wholesale Price</p>
                <p className="text-2xl font-bold">
                  {comparisonData.bestWholesalePrice.toLocaleString()} PKR
                </p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Best Retail Price</p>
                <p className="text-2xl font-bold">
                  {comparisonData.bestRetailPrice.toLocaleString()} PKR
                </p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Estimated Profit per Unit</p>
                <p
                  className={`text-2xl font-bold ${
                    comparisonData.estimatedProfit > 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {comparisonData.estimatedProfit.toLocaleString()} PKR
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}


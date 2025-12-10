import { TrendingUp, TrendingDown, DollarSign, Package, Target } from 'lucide-react';
import { ComparisonData } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import Badge from './ui/Badge';

interface ComparisonSummaryProps {
  data: ComparisonData;
}

export default function ComparisonSummary({ data }: ComparisonSummaryProps) {
  const profitPercentage = data.bestWholesalePrice > 0
    ? ((data.estimatedProfit / data.bestWholesalePrice) * 100).toFixed(1)
    : '0';

  return (
    <Card className="border-2 border-primary/20 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5 text-primary" />
          Profit Analysis & Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 p-4 bg-background rounded-lg">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded">
              <DollarSign className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Best Retail Price</p>
              <p className="text-lg font-bold">{data.bestRetailPrice.toLocaleString()} PKR</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-background rounded-lg">
            <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded">
              <Package className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Best Wholesale Price</p>
              <p className="text-lg font-bold">{data.bestWholesalePrice.toLocaleString()} PKR</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-background rounded-lg">
            <div className={`p-2 rounded ${data.estimatedProfit > 0 ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'}`}>
              {data.estimatedProfit > 0 ? (
                <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
              ) : (
                <TrendingDown className="h-5 w-5 text-red-600 dark:text-red-400" />
              )}
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Estimated Profit</p>
              <p className={`text-lg font-bold ${data.estimatedProfit > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {data.estimatedProfit.toLocaleString()} PKR
              </p>
              <p className="text-xs text-muted-foreground">({profitPercentage}% margin)</p>
            </div>
          </div>
        </div>

        {data.recommendedSupplier && (
          <div className="p-4 bg-background rounded-lg border border-primary/20">
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              Recommended Supplier
            </h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Supplier:</span>
                <span className="font-medium">{data.recommendedSupplier.supplier}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Platform:</span>
                <Badge variant="outline">{data.recommendedSupplier.platform}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">MOQ:</span>
                <span className="font-medium">{data.recommendedSupplier.moq.toLocaleString()} pcs</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Unit Price:</span>
                <span className="font-medium">
                  {data.recommendedSupplier.unit_price_pkr.toLocaleString()} PKR
                </span>
              </div>
            </div>
          </div>
        )}

        {data.recommendedRetailPlatform && (
          <div className="p-4 bg-background rounded-lg border border-primary/20">
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              Recommended Retail Platform
            </h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Platform:</span>
                <Badge variant="outline">{data.recommendedRetailPlatform.platform}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Seller:</span>
                <span className="font-medium">{data.recommendedRetailPlatform.seller}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">List Price:</span>
                <span className="font-medium">
                  {data.recommendedRetailPlatform.list_price.toLocaleString()} PKR
                </span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}


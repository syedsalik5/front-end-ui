import { useEffect, useState } from 'react';
import { Download, FileText, Calendar, Package, DollarSign } from 'lucide-react';
import { ScraperResponse } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { calculateComparison } from '@/utils/comparison';
import Button from '@/components/ui/Button';

export default function Reports() {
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

  const handleDownloadReport = () => {
    if (!data) return;

    const report = {
      generatedAt: new Date().toISOString(),
      productName: data.product_name,
      summary: {
        totalSuppliers: data.wholesale.made_in_china?.length || 0,
        totalRetailers: data.retail?.length || 0,
        bestWholesalePrice: comparisonData?.bestWholesalePrice || 0,
        bestRetailPrice: comparisonData?.bestRetailPrice || 0,
        estimatedProfit: comparisonData?.estimatedProfit || 0,
      },
      wholesale: data.wholesale.made_in_china || [],
      retail: data.retail || [],
      recommendations: {
        supplier: comparisonData?.recommendedSupplier || null,
        retailPlatform: comparisonData?.recommendedRetailPlatform || null,
      },
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `strategai-report-${data.product_name.replace(/\s+/g, '-')}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!data) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              No report data available. Please search for a product first.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const wholesaleItems = data.wholesale.made_in_china || [];
  const retailItems = data.retail || [];

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Product Report</h1>
          <p className="text-muted-foreground">Comprehensive analysis for {data.product_name}</p>
        </div>
        <Button onClick={handleDownloadReport}>
          <Download className="mr-2 h-4 w-4" />
          Download Report
        </Button>
      </div>

      {/* Executive Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Executive Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Package className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Total Suppliers</span>
              </div>
              <p className="text-2xl font-bold">{wholesaleItems.length}</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Retail Listings</span>
              </div>
              <p className="text-2xl font-bold">{retailItems.length}</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Best Wholesale Price</span>
              </div>
              <p className="text-2xl font-bold">
                {comparisonData?.bestWholesalePrice.toLocaleString() || 0} PKR
              </p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Estimated Profit</span>
              </div>
              <p
                className={`text-2xl font-bold ${
                  comparisonData?.estimatedProfit > 0 ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {comparisonData?.estimatedProfit.toLocaleString() || 0} PKR
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Wholesale Suppliers Report */}
      <Card>
        <CardHeader>
          <CardTitle>Wholesale Suppliers Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {wholesaleItems.map((item, index) => (
              <div
                key={index}
                className="p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Supplier</p>
                    <p className="font-semibold">{item.supplier}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Platform</p>
                    <p className="font-semibold">{item.platform}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Unit Price</p>
                    <p className="font-semibold">
                      {item.unit_price_pkr.toLocaleString()} PKR
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">MOQ</p>
                    <p className="font-semibold">{item.moq.toLocaleString()} units</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Retail Market Report */}
      <Card>
        <CardHeader>
          <CardTitle>Retail Market Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {retailItems.map((item, index) => (
              <div
                key={index}
                className="p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Platform</p>
                    <p className="font-semibold">{item.platform}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Seller</p>
                    <p className="font-semibold">{item.seller}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">List Price</p>
                    <p className="font-semibold">{item.list_price.toLocaleString()} PKR</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Product Title</p>
                    <p className="font-semibold line-clamp-2">{item.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      {comparisonData && (
        <Card>
          <CardHeader>
            <CardTitle>Recommendations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {comparisonData.recommendedSupplier && (
              <div className="p-4 bg-primary/10 rounded-lg">
                <h4 className="font-semibold mb-2">Recommended Supplier</h4>
                <p className="text-sm text-muted-foreground mb-1">
                  <strong>Supplier:</strong> {comparisonData.recommendedSupplier.supplier}
                </p>
                <p className="text-sm text-muted-foreground mb-1">
                  <strong>Platform:</strong> {comparisonData.recommendedSupplier.platform}
                </p>
                <p className="text-sm text-muted-foreground mb-1">
                  <strong>Unit Price:</strong>{' '}
                  {comparisonData.recommendedSupplier.unit_price_pkr.toLocaleString()} PKR
                </p>
                <p className="text-sm text-muted-foreground">
                  <strong>MOQ:</strong> {comparisonData.recommendedSupplier.moq.toLocaleString()}{' '}
                  units
                </p>
              </div>
            )}

            {comparisonData.recommendedRetailPlatform && (
              <div className="p-4 bg-primary/10 rounded-lg">
                <h4 className="font-semibold mb-2">Recommended Retail Platform</h4>
                <p className="text-sm text-muted-foreground mb-1">
                  <strong>Platform:</strong> {comparisonData.recommendedRetailPlatform.platform}
                </p>
                <p className="text-sm text-muted-foreground mb-1">
                  <strong>Seller:</strong> {comparisonData.recommendedRetailPlatform.seller}
                </p>
                <p className="text-sm text-muted-foreground">
                  <strong>List Price:</strong>{' '}
                  {comparisonData.recommendedRetailPlatform.list_price.toLocaleString()} PKR
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Report Metadata */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Report Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>
              <strong>Generated:</strong> {new Date().toLocaleString()}
            </p>
            <p>
              <strong>Product:</strong> {data.product_name}
            </p>
            <p>
              <strong>Data Sources:</strong> Made-in-China, Daraz, Mega.pk, Homeshopping.pk,
              Telemart.pk
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


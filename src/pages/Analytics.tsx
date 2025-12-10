import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign, Package, BarChart3 } from 'lucide-react';
import { ScraperResponse } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { calculateComparison } from '@/utils/comparison';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';

export default function Analytics() {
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
              No analytics data available. Please search for a product first.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const wholesaleItems = data.wholesale.made_in_china || [];
  const retailItems = data.retail || [];

  // Prepare chart data
  const wholesaleChartData = wholesaleItems.map((item, index) => ({
    name: `Supplier ${index + 1}`,
    price: item.unit_price_pkr,
    moq: item.moq,
  }));

  const retailChartData = retailItems.map((item, index) => ({
    name: item.platform,
    price: item.list_price,
    seller: item.seller,
  }));

  const priceComparisonData = [
    {
      name: 'Wholesale (Min)',
      price: Math.min(...wholesaleItems.map((w) => w.unit_price_pkr)),
    },
    {
      name: 'Wholesale (Avg)',
      price:
        wholesaleItems.reduce((sum, w) => sum + w.unit_price_pkr, 0) / wholesaleItems.length,
    },
    {
      name: 'Retail (Min)',
      price: Math.min(...retailItems.map((r) => r.list_price)),
    },
    {
      name: 'Retail (Avg)',
      price: retailItems.reduce((sum, r) => sum + r.list_price, 0) / retailItems.length,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Data Analytics</h1>
        <p className="text-muted-foreground">Comprehensive market analysis for {data.product_name}</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Suppliers</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{wholesaleItems.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Retail Listings</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{retailItems.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Wholesale Price</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {wholesaleItems.length > 0
                ? Math.round(
                    wholesaleItems.reduce((sum, w) => sum + w.unit_price_pkr, 0) /
                      wholesaleItems.length
                  ).toLocaleString()
                : 0}{' '}
              PKR
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Estimated Profit</CardTitle>
            {comparisonData?.estimatedProfit > 0 ? (
              <TrendingUp className="h-4 w-4 text-green-600" />
            ) : (
              <TrendingDown className="h-4 w-4 text-red-600" />
            )}
          </CardHeader>
          <CardContent>
            <div
              className={`text-2xl font-bold ${
                comparisonData?.estimatedProfit > 0 ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {comparisonData?.estimatedProfit.toLocaleString() || 0} PKR
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Wholesale Price Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={wholesaleChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => `${value.toLocaleString()} PKR`} />
                <Legend />
                <Bar dataKey="price" fill="#8884d8" name="Unit Price (PKR)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Retail Price Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={retailChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => `${value.toLocaleString()} PKR`} />
                <Legend />
                <Bar dataKey="price" fill="#82ca9d" name="List Price (PKR)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Price Comparison: Wholesale vs Retail</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={priceComparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => `${value.toLocaleString()} PKR`} />
                <Legend />
                <Bar dataKey="price" fill="#8884d8" name="Price (PKR)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


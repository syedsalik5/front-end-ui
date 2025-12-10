import { useEffect, useState } from 'react';
import { ScraperResponse } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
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
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#00ff00', '#ff00ff'];

export default function Visualization() {
  const [data, setData] = useState<ScraperResponse | null>(null);

  useEffect(() => {
    const storedData = sessionStorage.getItem('scraperResult');
    if (storedData) {
      try {
        const parsed = JSON.parse(storedData);
        setData(parsed);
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
              No visualization data available. Please search for a product first.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const wholesaleItems = data.wholesale.made_in_china || [];
  const retailItems = data.retail || [];

  // Wholesale price distribution
  const wholesaleData = wholesaleItems.map((item, index) => ({
    name: `Supplier ${index + 1}`,
    'Unit Price (PKR)': item.unit_price_pkr,
    MOQ: item.moq,
  }));

  // Retail price distribution
  const retailData = retailItems.map((item) => ({
    name: item.platform,
    'List Price (PKR)': item.list_price,
  }));

  // Platform distribution
  const platformData = retailItems.reduce((acc: any, item) => {
    const existing = acc.find((p: any) => p.name === item.platform);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: item.platform, value: 1 });
    }
    return acc;
  }, []);

  // Price range comparison
  const priceRangeData = [
    {
      name: 'Wholesale',
      Min: Math.min(...wholesaleItems.map((w) => w.unit_price_pkr)),
      Max: Math.max(...wholesaleItems.map((w) => w.unit_price_pkr)),
      Avg:
        wholesaleItems.reduce((sum, w) => sum + w.unit_price_pkr, 0) / wholesaleItems.length,
    },
    {
      name: 'Retail',
      Min: Math.min(...retailItems.map((r) => r.list_price)),
      Max: Math.max(...retailItems.map((r) => r.list_price)),
      Avg: retailItems.reduce((sum, r) => sum + r.list_price, 0) / retailItems.length,
    },
  ];

  // Profit potential
  const profitData = wholesaleItems.map((w, index) => {
    const minRetail = Math.min(...retailItems.map((r) => r.list_price));
    return {
      name: `Supplier ${index + 1}`,
      'Profit Potential': Math.max(0, minRetail - w.unit_price_pkr),
    };
  });

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Data Visualization</h1>
        <p className="text-muted-foreground">
          Interactive charts and graphs for {data.product_name}
        </p>
      </div>

      {/* Wholesale Price Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Wholesale Price Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={wholesaleData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => `${value.toLocaleString()} PKR`} />
              <Legend />
              <Bar dataKey="Unit Price (PKR)" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Retail Price Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Retail Price Distribution by Platform</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={retailData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => `${value.toLocaleString()} PKR`} />
              <Legend />
              <Bar dataKey="List Price (PKR)" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Platform Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Platform Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={platformData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {platformData.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Price Range Comparison */}
        <Card>
          <CardHeader>
            <CardTitle>Price Range: Wholesale vs Retail</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={priceRangeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => `${value.toLocaleString()} PKR`} />
                <Legend />
                <Bar dataKey="Min" fill="#8884d8" />
                <Bar dataKey="Avg" fill="#82ca9d" />
                <Bar dataKey="Max" fill="#ffc658" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Profit Potential */}
      <Card>
        <CardHeader>
          <CardTitle>Profit Potential by Supplier</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={profitData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => `${value.toLocaleString()} PKR`} />
              <Legend />
              <Line
                type="monotone"
                dataKey="Profit Potential"
                stroke="#82ca9d"
                strokeWidth={2}
                dot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* MOQ vs Price Analysis */}
      {wholesaleItems.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>MOQ vs Unit Price Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={wholesaleData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="Unit Price (PKR)" fill="#8884d8" />
                <Bar yAxisId="right" dataKey="MOQ" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </div>
  );
}


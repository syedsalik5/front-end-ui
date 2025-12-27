import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, ShoppingBag } from 'lucide-react';
import { ScraperResponse } from '@/types';
import WholesaleCard from '@/components/WholesaleCard';
import RetailCard from '@/components/RetailCard';
import ComparisonSummary from '@/components/ComparisonSummary';
import LoaderSkeleton from '@/components/LoaderSkeleton';
import ErrorAlert from '@/components/ErrorAlert';
import Button from '@/components/ui/Button';
import { calculateComparison } from '@/utils/comparison';

export default function Results() {
  const navigate = useNavigate();
  const [data, setData] = useState<ScraperResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedData = sessionStorage.getItem('scraperResult');
    if (storedData) {
      try {
        const parsed = JSON.parse(storedData);
        setData(parsed);
      } catch (err) {
        setError('Failed to parse stored data');
      }
    } else {
      setError('No results found. Please search for a product first.');
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 bg-black min-h-screen">
        <LoaderSkeleton />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="container mx-auto px-4 py-8 bg-black min-h-screen">
        <ErrorAlert message={error || 'No data available'} />
        <Button onClick={() => navigate('/')} className="mt-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>
      </div>
    );
  }

  const comparisonData = calculateComparison(
    data.wholesale.made_in_china || [],
    data.retail || []
  );

  const wholesaleItems = data.wholesale.made_in_china || [];
  const retailItems = data.retail || [];

  return (
    <div className="container mx-auto px-4 py-8 space-y-8 bg-black min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-white">Product Analysis Results</h1>
          <p className="text-gray-400">{data.product_name}</p>
        </div>
        <Button variant="outline" onClick={() => navigate('/')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>
      </div>

      {/* Comparison Summary */}
      {comparisonData.estimatedProfit > 0 && (
        <ComparisonSummary data={comparisonData} />
      )}

      {/* Wholesale Results */}
      {wholesaleItems.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Package className="h-6 w-6 text-cyan-400" />
            <h2 className="text-2xl font-semibold text-white">Wholesale Suppliers</h2>
            <span className="text-sm text-gray-400">({wholesaleItems.length} found)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wholesaleItems.map((item, index) => (
              <WholesaleCard
                key={index}
                item={item}
                linkUrl={data.links_used?.made_in_china}
              />
            ))}
          </div>
        </section>
      )}

      {/* Retail Results */}
      {retailItems.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-6">
            <ShoppingBag className="h-6 w-6 text-indigo-400" />
            <h2 className="text-2xl font-semibold text-white">Retail Market</h2>
            <span className="text-sm text-gray-400">({retailItems.length} found)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {retailItems.map((item, index) => (
              <RetailCard key={index} item={item} />
            ))}
          </div>
        </section>
      )}

      {wholesaleItems.length === 0 && retailItems.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No data found for this product.</p>
        </div>
      )}
    </div>
  );
}



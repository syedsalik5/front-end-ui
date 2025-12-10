import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, TrendingUp, BarChart3, Target } from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import { useScraper } from '@/hooks/useScraper';
import ErrorAlert from '@/components/ErrorAlert';

export default function Dashboard() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const scraperMutation = useScraper();

  const handleSearch = async (productName: string) => {
    setError(null);
    try {
      const result = await scraperMutation.mutateAsync(productName);
      // Store result in sessionStorage for results page
      sessionStorage.setItem('scraperResult', JSON.stringify(result));
      navigate('/results');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch product data');
    }
  };

  const features = [
    {
      icon: TrendingUp,
      title: 'Market Analysis',
      description: 'Get comprehensive market insights for your products',
    },
    {
      icon: BarChart3,
      title: 'Profit Optimization',
      description: 'Find the best wholesale deals and retail opportunities',
    },
    {
      icon: Target,
      title: 'Strategic Recommendations',
      description: 'AI-powered suggestions to maximize your profits',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-primary/10 rounded-full">
              <Sparkles className="h-12 w-12 text-primary" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            StrategAI
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            AI-powered E-commerce Profit Optimization Tool
          </p>
          <p className="text-lg text-muted-foreground mb-12 max-w-3xl mx-auto">
            Discover the best wholesale deals, analyze retail markets, and optimize your profit margins
            with intelligent data-driven insights.
          </p>

          {error && (
            <div className="max-w-2xl mx-auto mb-6">
              <ErrorAlert message={error} onClose={() => setError(null)} />
            </div>
          )}

          <SearchBar onSearch={handleSearch} isLoading={scraperMutation.isPending} />
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-6 bg-background rounded-lg border shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* How it works */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold mb-8">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { step: '1', title: 'Enter Product', desc: 'Search for your product' },
              { step: '2', title: 'Data Scraping', desc: 'We analyze wholesale & retail markets' },
              { step: '3', title: 'Analysis', desc: 'Get comprehensive market insights' },
              { step: '4', title: 'Optimize', desc: 'Make data-driven decisions' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg mx-auto mb-3">
                  {item.step}
                </div>
                <h4 className="font-semibold mb-1">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


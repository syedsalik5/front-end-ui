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
      color: 'cyan',
    },
    {
      icon: BarChart3,
      title: 'Profit Optimization',
      description: 'Find the best wholesale deals and retail opportunities',
      color: 'indigo',
    },
    {
      icon: Target,
      title: 'Strategic Recommendations',
      description: 'AI-powered suggestions to maximize your profits',
      color: 'purple',
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white/10 border border-white/20 backdrop-blur-md rounded-full">
              <Sparkles className="h-12 w-12 text-cyan-400" />
            </div>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent tracking-tighter">
            StrategAI
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            AI-powered E-commerce Profit Optimization Tool
          </p>
          <p className="text-lg text-gray-400 mb-12 max-w-3xl mx-auto">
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
            const colorClasses = {
              cyan: 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400',
              indigo: 'bg-indigo-500/20 border-indigo-500/30 text-indigo-400',
              purple: 'bg-purple-500/20 border-purple-500/30 text-purple-400',
            };
            return (
              <div
                key={index}
                className="p-6 bg-white/5 border border-white/10 backdrop-blur-md rounded-lg hover:bg-white/10 transition-all duration-300"
              >
                <div className={`p-3 ${colorClasses[feature.color as keyof typeof colorClasses]} rounded-lg w-fit mb-4 border backdrop-blur-sm`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* How it works */}
        <div className="mt-20 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { step: '1', title: 'Enter Product', desc: 'Search for your product' },
              { step: '2', title: 'Data Scraping', desc: 'We analyze wholesale & retail markets' },
              { step: '3', title: 'Analysis', desc: 'Get comprehensive market insights' },
              { step: '4', title: 'Optimize', desc: 'Make data-driven decisions' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-white flex items-center justify-center font-bold text-lg mx-auto mb-3">
                  {item.step}
                </div>
                <h4 className="font-semibold mb-1 text-white">{item.title}</h4>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}



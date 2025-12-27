import { Link, useLocation } from 'react-router-dom';
import { Brain, BarChart3, Target, TrendingUp, FileText, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { path: '/', label: 'Dashboard', icon: Home },
  { path: '/results', label: 'Results', icon: BarChart3 },
  { path: '/analytics', label: 'Analytics', icon: TrendingUp },
  { path: '/strategy', label: 'Strategy', icon: Target },
  { path: '/visualization', label: 'Visualization', icon: BarChart3 },
  { path: '/reports', label: 'Reports', icon: FileText },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="border-b border-white/10 bg-black/95 backdrop-blur-md supports-[backdrop-filter]:bg-black/60 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-md">
              <Brain className="h-5 w-5 text-cyan-400" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              StrategAI
            </span>
          </Link>

          <div className="flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300',
                    isActive
                      ? 'bg-white/10 text-white border border-white/20 backdrop-blur-sm'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden md:inline">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}



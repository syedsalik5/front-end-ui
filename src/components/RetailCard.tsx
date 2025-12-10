import { ExternalLink, ShoppingBag } from 'lucide-react';
import { RetailItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import Badge from './ui/Badge';
import Button from './ui/Button';

interface RetailCardProps {
  item: RetailItem;
}

export default function RetailCard({ item }: RetailCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg mb-2 line-clamp-2">{item.title}</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline">{item.platform}</Badge>
              {item.promo && (
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  {item.promo}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          <div>
            <p className="text-xs text-muted-foreground">Seller</p>
            <p className="font-semibold">{item.seller}</p>
          </div>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">List Price</p>
          <p className="text-2xl font-bold text-primary">
            {item.list_price.toLocaleString()} PKR
          </p>
        </div>
        {item.url && (
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => window.open(item.url, '_blank')}
          >
            <ExternalLink className="mr-2 h-4 w-4" />
            View Listing
          </Button>
        )}
      </CardContent>
    </Card>
  );
}


import { useState } from 'react';
import { ExternalLink, ChevronDown, ChevronUp, Package, DollarSign, Clock, MapPin } from 'lucide-react';
import { WholesaleItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import Badge from './ui/Badge';
import Button from './ui/Button';

interface WholesaleCardProps {
  item: WholesaleItem;
  linkUrl?: string;
}

export default function WholesaleCard({ item, linkUrl }: WholesaleCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg mb-2">{item.supplier}</CardTitle>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline">{item.platform}</Badge>
              <Badge variant="secondary">{item.origin}</Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">MOQ</p>
              <p className="font-semibold">{item.moq.toLocaleString()} pcs</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Unit Price</p>
              <p className="font-semibold">
                ${item.unit_price.toFixed(2)} / {item.unit_price_pkr.toLocaleString()} PKR
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Lead Time</p>
              <p className="font-semibold">{item.lead_time || 'N/A'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Origin</p>
              <p className="font-semibold">{item.origin}</p>
            </div>
          </div>
        </div>

        {Object.keys(item.attributes_listing).length > 0 && (
          <div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="w-full justify-between"
            >
              <span>View Attributes</span>
              {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
            {isExpanded && (
              <div className="mt-2 p-3 bg-muted rounded-md space-y-2">
                {Object.entries(item.attributes_listing).map(([key, value]) => (
                  <div key={key} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{key}:</span>
                    <span className="font-medium">{String(value)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {linkUrl && (
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => window.open(linkUrl, '_blank')}
          >
            <ExternalLink className="mr-2 h-4 w-4" />
            View Product Page
          </Button>
        )}
      </CardContent>
    </Card>
  );
}


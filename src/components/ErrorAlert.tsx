import { AlertCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ErrorAlertProps {
  message: string;
  onClose?: () => void;
}

export default function ErrorAlert({ message, onClose }: ErrorAlertProps) {
  return (
    <div
      className={cn(
        'relative rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive',
        onClose && 'pr-10'
      )}
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="h-5 w-5 mt-0.5" />
        <div className="flex-1">
          <p className="text-sm font-medium">{message}</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-destructive hover:text-destructive/80"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}


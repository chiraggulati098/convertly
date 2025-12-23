import { useEffect, useState } from 'react';

interface ProgressBarProps {
  isConverting: boolean;
  duration?: number; // in milliseconds
}

export function ProgressBar({ isConverting, duration = 5000 }: ProgressBarProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isConverting) {
      setProgress(0);
      return;
    }

    const interval = 50; // Update every 50ms for smooth animation
    const increment = (100 / duration) * interval;
    
    const timer = setInterval(() => {
      setProgress(prev => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [isConverting, duration]);

  if (!isConverting && progress === 0) return null;

  return (
    <div className="w-full animate-fade-in">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-foreground">Converting...</span>
        <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div 
          className="h-full bg-primary rounded-full transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

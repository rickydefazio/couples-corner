import { cn } from '@/lib/utils';

export default function PageContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'container mx-auto max-w-5xl overflow-hidden p-4',
        className
      )}
    >
      {children}
    </div>
  );
}

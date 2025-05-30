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
        'container mx-auto max-w-7xl overflow-hidden p-4 sm:px-6 md:px-8 lg:px-10 xl:px-12',
        className
      )}
    >
      {children}
    </div>
  );
}

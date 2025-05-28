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
        'container mx-auto max-w-7xl overflow-hidden p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12',
        className
      )}
    >
      {children}
    </div>
  );
}

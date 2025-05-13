import { Heart } from 'lucide-react';

export default function BenefitsSection({ benefits }: { benefits: string[] }) {
  return (
    <div className="rounded-lg bg-slate-50 p-6">
      <h2 className="font-primary text-primary mb-4 text-2xl tracking-wide">
        Relationship Benefits
      </h2>
      <div className="flex flex-wrap gap-3">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            className="bg-primary-lightest/70 group flex cursor-default items-center rounded-full border border-slate-100 px-4 py-2 shadow-sm transition-all duration-300 hover:shadow-md"
          >
            <div className="flex items-center transition-transform duration-300 group-hover:scale-105">
              <Heart className="mr-2 h-4 w-4" />
              <span className="text-slate-700">{benefit}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

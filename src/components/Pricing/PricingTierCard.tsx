interface Feature {
  text: string;
}

interface PricingTierCardProps {
  title: string;
  price: string;
  description: string;
  features: Feature[];
  buttonText: string;
  isPremium?: boolean;
  isYearly?: boolean;
}

export default function PricingTierCard({
  title,
  price,
  description,
  features,
  buttonText,
  isPremium = false,
  isYearly = false,
}: PricingTierCardProps) {
  return (
    <div
      className={`relative flex max-w-[473px] flex-1 flex-col rounded-xl p-6 text-left shadow-md transition-all duration-300 hover:shadow-lg md:p-8 ${
        isPremium
          ? 'border-primary to-primary/10 border-2 bg-gradient-to-br from-white'
          : 'border border-gray-200 hover:border-gray-300'
      } `}
    >
      {isPremium && (
        <div className="bg-primary absolute -top-3 -right-2 rounded-full px-3 py-1 text-xs font-bold text-white shadow-md">
          {isYearly ? 'Best Value' : 'Most Popular'}
        </div>
      )}
      <h3
        className={`mb-3 text-2xl font-bold ${
          isPremium ? 'text-primary font-secondary' : 'text-gray-800'
        }`}
      >
        {title}
      </h3>
      <div className="mb-3">
        <span
          className={`text-3xl font-bold ${isPremium ? 'text-primary' : 'text-gray-800'}`}
        >
          {price}
        </span>
        {isPremium && (
          <>
            <span className="ml-1 text-sm text-gray-700">/month</span>
            {isYearly && (
              <span className="ml-1.5 inline-block text-sm font-medium text-emerald-600">
                ($47.99 billed annually)
              </span>
            )}
          </>
        )}
        {isPremium && (
          <p className="mt-1 text-xs text-black italic opacity-75">
            Less than the cost of a coffee date
          </p>
        )}
      </div>
      <p className="mb-6 font-medium text-gray-700">{description}</p>

      <div className="mb-8 flex-grow">
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="text-primary flex h-[1lh] items-center">
                <span className="text-xs">❤️</span>
              </span>
              <span className="text-gray-700">{feature.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        className={`mt-auto w-full cursor-pointer rounded-full px-4 py-3 font-bold transition-all duration-200 hover:scale-[1.01] active:scale-95 ${
          isPremium
            ? 'bg-primary hover:bg-primary-dark text-white shadow-sm'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        } `}
      >
        {buttonText}
      </button>
    </div>
  );
}

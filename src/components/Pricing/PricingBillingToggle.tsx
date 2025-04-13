export default function PricingBillingToggle({
  isYearly,
  setIsYearly,
}: {
  isYearly: boolean;
  setIsYearly: (isYearly: boolean) => void;
}) {
  return (
    <div className="mb-10 flex items-center justify-center">
      <span className={!isYearly ? 'text-primary font-bold' : 'text-secondary'}>
        Monthly
      </span>
      <button
        onClick={() => setIsYearly(!isYearly)}
        className="relative mx-3 inline-flex h-6 w-12 cursor-pointer items-center rounded-full bg-gray-200"
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
            isYearly ? 'translate-x-7' : 'translate-x-1'
          }`}
        ></span>
      </button>
      <span className={isYearly ? 'text-primary font-bold' : 'text-secondary'}>
        Yearly{' '}
        <span className="inline-block animate-bounce text-xs font-bold text-green-500">
          (Save 20%)
        </span>
      </span>
    </div>
  );
}

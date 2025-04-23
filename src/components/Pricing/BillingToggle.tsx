export default function BillingToggle({
  isYearly,
  setIsYearly,
}: {
  isYearly: boolean;
  setIsYearly: (isYearly: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-center py-10">
      <span className={!isYearly ? 'text-primary font-bold' : 'text-gray-700'}>
        Monthly
      </span>
      <button
        onClick={() => setIsYearly(!isYearly)}
        role="switch"
        aria-checked={isYearly}
        aria-label={`Switch to ${isYearly ? 'monthly' : 'yearly'} billing`}
        className="relative mx-3 inline-flex h-6 w-12 cursor-pointer items-center rounded-full bg-gray-200 hover:bg-gray-300"
      >
        <span
          className={`bg-primary border-primary-dark inline-block h-4 w-4 rounded-full border shadow-sm transition-transform duration-200 ease-in-out ${
            isYearly ? 'translate-x-7' : 'translate-x-1'
          }`}
        ></span>
      </button>
      <span className={isYearly ? 'text-primary font-bold' : 'text-gray-700'}>
        Yearly{' '}
        <span className="ml-1 inline-block rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-600">
          Save 20%
        </span>
      </span>
    </div>
  );
}

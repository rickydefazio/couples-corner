export default function PricingBillingToggle({
  isYearly,
  toggleBilling
}: {
  isYearly: boolean;
  toggleBilling: () => void;
}) {
  return (
    <div className='flex justify-center items-center mb-10'>
      <span
        className={!isYearly ? 'font-bold text-color-primary' : 'text-gray-500'}
      >
        Monthly
      </span>
      <button
        onClick={toggleBilling}
        className='mx-3 relative inline-flex h-6 w-12 items-center rounded-full bg-gray-200 cursor-pointer'
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
            isYearly ? 'translate-x-7' : 'translate-x-1'
          }`}
        ></span>
      </button>
      <span
        className={isYearly ? 'font-bold text-color-primary' : 'text-gray-500'}
      >
        Yearly <span className='text-xs text-slate-700'>(Save 20%)</span>
      </span>
    </div>
  );
}

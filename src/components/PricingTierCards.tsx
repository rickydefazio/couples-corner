'use client';

export default function PricingTierCards({
  freeFeatures,
  premiumFeatures,
  isYearly
}: {
  freeFeatures: { text: string }[];
  premiumFeatures: { text: string }[];
  isYearly: boolean;
}) {
  return (
    <div className='flex flex-col md:flex-row gap-8 justify-center'>
      {/* Free tier */}
      <div className='flex-1 border rounded-xl p-6 shadow-md hover:shadow-lg transition-all flex flex-col'>
        <h3 className='text-2xl font-bold mb-2 text-gray-700'>Basic</h3>
        <div className='mb-4'>
          <span className='text-3xl font-bold'>Free</span>
        </div>
        <p className='text-gray-600 mb-4'>
          Start your relationship journey with the basics
        </p>

        <div className='mb-6'>
          <ul className='space-y-2'>
            {freeFeatures.map((feature, index) => (
              <li key={index} className={`flex items-start`}>
                <span className='mr-2 text-red-500'>❤️</span>
                <span>{feature.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <button className='w-full py-2 px-4 rounded-full bg-gray-200 text-gray-700 font-bold hover:bg-gray-300 transition-colors mt-auto cursor-pointer'>
          Get Started
        </button>
      </div>

      {/* Premium tier */}
      <div className='flex-1 border-2 border-red-500 rounded-xl p-6 shadow-md hover:shadow-lg transition-all bg-gradient-to-br from-white to-red-50 flex flex-col'>
        <h3
          className='text-2xl font-bold mb-2 text-red-500'
          style={{ fontFamily: 'cursive' }}
        >
          Premium
        </h3>
        <div className='mb-4'>
          <span className='text-3xl font-bold text-red-500'>
            {isYearly ? '$49.99' : '$4.99'}
          </span>
          <span className='text-gray-500 text-sm ml-1'>
            {isYearly ? '/year' : '/month'}
          </span>
        </div>
        <p className='text-gray-600 mb-4'>
          Everything you need to enrich your relationship
        </p>

        <div className='mb-6'>
          <ul className='space-y-2'>
            {premiumFeatures.map((feature, index) => (
              <li key={index} className='flex items-start'>
                <span className='mr-2 text-red-500'>❤️</span>
                <span>{feature.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <button className='w-full py-2 px-4 rounded-full bg-red-500 text-white font-bold hover:bg-red-600 transition-colors mt-auto cursor-pointer'>
          {isYearly ? 'Subscribe Yearly' : 'Subscribe Monthly'}
        </button>
      </div>
    </div>
  );
}

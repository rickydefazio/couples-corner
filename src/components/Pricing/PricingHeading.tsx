import React from 'react';
import AnimatedText from "@/components/AnimatedText";

export default function PricingHeading() {
  return (
    <div className="text-center">
      <h1 className="font-primary text-primary mb-6 text-5xl leading-normal font-medium md:text-6xl">
        <AnimatedText text="Choose Your Love Plan" />
      </h1>
      <p className="mb-8 text-xl text-gray-500 italic">
        &quot;Invest in your relationship journey&quot;
      </p>
    </div>
  );
}

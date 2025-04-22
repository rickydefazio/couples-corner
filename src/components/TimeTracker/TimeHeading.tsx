import React from 'react';

import AnimatedText from '../AnimatedText';

export default function TimeHeading() {
  return (
    <section className="text-center">
      <h1 className="font-primary text-primary mb-2 text-5xl leading-normal font-medium sm:text-6xl lg:text-7xl">
        <AnimatedText text="Time in Love" animationVariant="popScale" />
      </h1>
      <p className="mb-6 px-2 text-lg text-gray-500 italic sm:mb-8 sm:text-xl">
        &quot;Every moment together is worth celebrating&quot;
      </p>
    </section>
  );
}

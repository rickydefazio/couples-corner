import React from 'react';

export default function ExpectationsList() {
  return (
    <>
      <h4 className="font-bold text-gray-700">What to expect:</h4>
      <ul className="my-2 space-y-2 text-sm text-gray-600">
        <li className="flex items-center gap-2">
          <span className="bg-primary inline-block h-1 w-1 rounded-full"></span>
          Intimate moments together
        </li>
        <li className="flex items-center gap-2">
          <span className="bg-primary inline-block h-1 w-1 rounded-full"></span>
          Emotional connection
        </li>
        <li className="flex items-center gap-2">
          <span className="bg-primary inline-block h-1 w-1 rounded-full"></span>
          Surprising revelations
        </li>
      </ul>
    </>
  );
}

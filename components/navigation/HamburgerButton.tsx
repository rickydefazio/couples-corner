'use client';

type HamburgerButtonProps = {
  isOpen: boolean;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

export default function HamburgerButton({
  isOpen,
  onClick,
}: HamburgerButtonProps) {
  return (
    <button
      onClick={(e) => onClick(e)}
      className="z-[60] flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full xl:hidden"
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
    >
      <span
        className={`block h-0.5 w-6 bg-gray-600 transition-transform duration-300 ${
          isOpen ? 'translate-y-2 rotate-45' : ''
        }`}
      ></span>
      <span
        className={`block h-0.5 w-6 bg-gray-600 transition-opacity duration-300 ${
          isOpen ? 'opacity-0' : ''
        }`}
      ></span>
      <span
        className={`block h-0.5 w-6 bg-gray-600 transition-transform duration-300 ${
          isOpen ? '-translate-y-2 -rotate-45' : ''
        }`}
      ></span>
    </button>
  );
}

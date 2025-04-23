import AuthButton from '@/components/Navigation/AuthButton';
import NavLink from '@/components/Navigation/NavLink';

type MobileNavigationProps = {
  items: {
    name: string;
    href: string;
  }[];
  currentPath: string;
  isOpen: boolean;
  isLoggedIn: boolean;
  onAuthClick: () => void;
  onLinkClick: () => void;
};

export default function MobileNavigation({
  items,
  currentPath,
  isOpen,
  isLoggedIn,
  onAuthClick,
  onLinkClick,
}: MobileNavigationProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onLinkClick}
          aria-hidden="true"
        />
      )}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-full bg-white transition-transform duration-300 ease-in-out sm:w-[60%] lg:hidden pointer-coarse:landscape:w-full ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col p-8 pt-16">
          <ul className="flex flex-1 flex-col items-center justify-center space-y-6 pointer-coarse:landscape:flex-row pointer-coarse:landscape:flex-wrap pointer-coarse:landscape:space-y-0 pointer-coarse:landscape:space-x-6">
            {items.map((item) => (
              <li key={item.name}>
                <NavLink
                  href={item.href}
                  isActive={currentPath === item.href}
                  onClick={onLinkClick}
                  className="text-xl"
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
            <li className="pointer-coarse:landscape:w-full pointer-coarse:landscape:text-center">
              <AuthButton
                isLoggedIn={isLoggedIn}
                onClick={() => {
                  onAuthClick();
                  onLinkClick();
                }}
                className="bg-primary hover:bg-primary-dark w-auto rounded-full px-6 py-3 text-xl font-bold text-white shadow-md"
              />
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

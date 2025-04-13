type AuthButtonProps = {
  isLoggedIn: boolean;
  onClick: () => void;
  className?: string;
};

export default function AuthButton({
  isLoggedIn,
  onClick,
  className = '',
}: AuthButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`cursor-pointer transition-all active:scale-95 ${className}`}
    >
      {isLoggedIn ? 'Sign Out' : 'Sign In'}
    </button>
  );
}

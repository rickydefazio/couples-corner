import Image from 'next/image';

export default function Logo({
  width = 100,
  height = 100,
  className = 'h-auto w-auto',
}) {
  return (
    <Image
      src="/logo.png"
      alt="Couples Corner Logo"
      width={width}
      height={height}
      priority
      className={className}
    />
  );
}

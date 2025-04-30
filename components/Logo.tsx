import Image from 'next/image';

export default function Logo({ width = 100, height = 100 }) {
  return (
    <Image
      src="/heart-logo.png"
      alt="Couples Corner Logo"
      width={width}
      height={height}
      priority
      className="mx-auto h-auto w-auto"
    />
  );
}

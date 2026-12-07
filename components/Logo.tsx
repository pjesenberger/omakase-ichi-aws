import Image from "next/image";

// Site logo: height follows the SVG aspect ratio

export default function Logo({ width = 233 }: { width?: number }) {
  return <Image src="/logo.svg" alt="Omakase Ichi" width={width} height={Math.round(width * 0.964)} priority />;
}

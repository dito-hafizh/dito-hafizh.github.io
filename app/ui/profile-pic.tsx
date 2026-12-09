import Image from 'next/image';

type Props = {
  width?: number;
  height?: number;
  className?: string;
};

export default function ProfilePic({
  width = 72,
  height = 72,
  className = 'h-[72px] w-[72px] rounded-full object-cover border border-hairline',
}: Props) {
  return (
    <Image
      src="/profile.webp"
      alt="Dito Hafizh"
      width={width}
      height={height}
      priority
      className={className}
    />
  );
}

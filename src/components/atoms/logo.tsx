'use client';

import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';
import Image from 'next/image';

type Props = {
  type: 'white' | 'colorful';
  className?: string;
};

export default function Logo(props: Props) {
  const isMobile = useIsMobile();

  return (
    <Image
      src={props.type === 'white' ? '/white-logo.svg' : '/colorful-logo.svg'}
      alt="Logo"
      width={1024}
      height={1024}
      className={cn(
        '',
        isMobile
          ? 'w-[114px] h-[21px] top-[19px] left-[16px] opacity-100 rotate-0'
          : 'w-[114px] h-[21px] top-[19px] left-[360px] opacity-100 rotate-0',
        props.className,
      )}
    />
  );
}

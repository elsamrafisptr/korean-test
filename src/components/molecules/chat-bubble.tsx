import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import TriangleSVG from '../atoms/triangle-svg';

interface ChatBubbleProps {
  children: ReactNode;
  variant?: 'default' | 'green' | 'blue' | 'purple' | 'orange';
  position?: 'left' | 'right' | 'center';
  className?: string;
}

export default function ChatBubble({ children, variant = 'default', position = 'left', className }: ChatBubbleProps) {
  const variantStyles = {
    default: 'bg-[#8BC4FF] text-white font-black text-lg leading-normal tracking-normal',
    green: 'bg-[#E9F7EF]',
    blue: 'bg-blue-100 text-blue-900',
    purple: 'bg-purple-100 text-purple-900',
    orange: 'bg-orange-100 text-orange-900',
  };

  let positionStyles;
  switch (position) {
    case 'right':
      positionStyles = `right-2 -bottom-0`;
      break;
    case 'left':
      positionStyles = `left-2 -bottom-0`;
      break;
    case 'center':
      positionStyles = `left-1/2 -translate-x-1/2 -bottom-0`;
      break;
  }

  let triangleStyles;
  switch (variant) {
    case 'default':
      triangleStyles = `#8BC4FF`;
      break;
    case 'green':
      triangleStyles = `#E9F7EF`;
      break;
  }

  return (
    <div className="relative w-fit py-2">
      <div className={cn('rounded-lg inline-block py-1.5 px-3', variantStyles[variant], className)}>{children}</div>
      <TriangleSVG
        direction="down"
        color={triangleStyles!}
        width={14}
        height={14}
        className={cn('absolute', positionStyles, className)}
      />
    </div>
  );
}

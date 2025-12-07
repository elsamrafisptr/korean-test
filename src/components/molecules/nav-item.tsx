'use client';

import { ReactNode, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface NavItemProps {
  label: string;
  href?: string;
  children?: ReactNode;
}

export default function NavItem({ label, href = '#', children }: NavItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!children) {
    return (
      <li>
        <a href={href} className="text-white font-black text-[16px] leading-normal tracking-normal hover:text-white/90">
          {label}
        </a>
      </li>
    );
  }

  return (
    <li
      className="relative h-full flex items-center"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}>
      <button className="flex items-center gap-1 text-white font-black text-[16px] leading-normal tracking-normal cursor-pointer h-full">
        {label}
        <ChevronDown size={20} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-[100%] left-0 w-60 bg-white rounded-lg shadow-lg py-4 z-50 flex flex-col gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
          {children}
        </div>
      )}
    </li>
  );
}

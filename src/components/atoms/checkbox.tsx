import { cn } from '@/lib/utils';
import { CheckIcon } from 'lucide-react';

interface CheckboxProps {
  checked: boolean;
  label: string;
  variant?: 'default' | 'white';
}

export const Checkbox: React.FC<CheckboxProps> = ({ checked, label }) => {
  return (
    <div className="flex items-center gap-3 w-fit h-6">
      <div
        className={cn(
          'w-5 h-5 rounded-md flex items-center justify-center border border-gray-300 cursor-pointer transition-all',
          checked ? 'bg-[#E8ECFF] border-transparent' : 'bg-white hover:bg-gray-50',
        )}>
        {checked && <CheckIcon strokeWidth={3} className="w-3.5 h-3.5 text-[#2C599B]" />}
      </div>
      <span className="text-base font-black leading-normal text-white select-none">{label}</span>
    </div>
  );
};

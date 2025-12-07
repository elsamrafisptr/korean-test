'use client';

import { ChevronLeftIcon, ChevronRightIcon, DollarSignIcon } from 'lucide-react';
import { motion } from 'motion/react';
import HeadlineCard from '../molecules/headline-card';
import ChatBubble from '../molecules/chat-bubble';
import { TalentData } from '@/types';

type TalentSectionProps = {
  data: TalentData;
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5 },
  },
};

function HeadlineCarousel({ data }: TalentSectionProps) {
  console.log(data);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeIn}
      className="flex flex-col items-center min-h-[378px] h-full w-full gap-4">
      <motion.div variants={fadeIn}>
        <ChatBubble className="flex gap-2" position="center" variant="green">
          <div className="aspect-square w-[26px] bg-[#BBF3D2] rounded-full flex items-center justify-center">
            <DollarSignIcon size={18} color="#00C696" />
          </div>
          <p className="font-black text-[18px] leading-normal tracking-normal text-[#00C696]">월 100만원</p>
        </ChatBubble>
      </motion.div>
      <div className="w-full relative flex items-center justify-center">
        <div className="relative flex items-center justify-center h-4/5 w-full max-w-6xl">
          <div className="absolute left-32 md:left-40 opacity-75 scale-90 -translate-x-1/2 z-10">
            <HeadlineCard />
          </div>

          <div className="relative z-50">
            <HeadlineCard />
          </div>

          <div className="absolute right-32 md:right-40 opacity-75 scale-90 translate-x-1/2 z-10">
            <HeadlineCard />
          </div>
        </div>

        <button className="absolute left-0 top-1/2 -translate-y-1/2 text-white z-50">
          <ChevronLeftIcon size={24} />
        </button>
        <button className="absolute right-0 top-1/2 -translate-y-1/2 text-white z-50">
          <ChevronRightIcon size={24} />
        </button>
      </div>
    </motion.div>
  );
}

export default HeadlineCarousel;

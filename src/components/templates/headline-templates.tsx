'use client';

import { Feature, TalentData } from '@/types';
import { Checkbox } from '../atoms/checkbox';
import ChatBubble from '../molecules/chat-bubble';
import { FeaturesCarousel } from '../organisms/feature-carousel';
import HeadlineCarousel from '../organisms/headline-carousel';
import { motion } from 'motion/react';

type Props = {
  talentData: TalentData;
  featuresData: {
    items: Feature[];
  };
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5 },
  },
};

const bubbleAnimation = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.6, duration: 0.5 },
  },
};

function HeadlineTemplates({ talentData, featuresData }: Props) {
  return (
    <div className="bg-[linear-gradient(150deg,#08ACC6_0%,#0897D5_100%)] md:bg-[linear-gradient(151.17deg,#26C2B9_8.69%,#288BE7_126.06%)] px-2 md:px-40 py-12 flex flex-col gap-4">
      <div className="flex flex-col gap-4 md:flex-row items-center justify-between md:mt-8">
        <motion.div
          className="w-full mt-4 flex flex-col gap-4 md:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}>
          <motion.div variants={bubbleAnimation}>
            <ChatBubble position="left">풀타임, 파트타임</ChatBubble>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="font-black text-white leading-[1.3] text-[36px] md:text-[48px] md:max-w-xl md:-mt-6">
            최고의 실력을 가진 외국인 인재를 찾고 계신가요?
          </motion.h1>

          <motion.h2
            variants={fadeInUp}
            className="font-black text-white/80 text-[18px] md:text-[24px] md:max-w-[360px] leading-normal tracking-normal">
            법률 및 인사관리 부담없이 1주일 이내에 원격으로 채용해보세요.
          </motion.h2>

          <motion.span
            variants={fadeInUp}
            className="hidden md:block text-white font-black text-lg leading-normal underline">
            개발자가 필요하신가요?
          </motion.span>

          <motion.div variants={fadeIn} className="items-start gap-12 mt-16 hidden md:flex">
            <div className="border-t border-white py-2 flex flex-col gap-2 w-44">
              <span className="font-black text-white text-[18px] leading-normal tracking-normal">평균 월 120만원</span>
              <span className="font-black text-white/80 text-[16px] leading-normal tracking-normal">
                임금을 해당 국가를 기준으로 계산합니다.
              </span>
            </div>
            <div className="border-t border-white py-2 flex flex-col gap-2 w-44">
              <span className="font-black text-white text-[18px] leading-normal tracking-normal">
                최대 3회 인력교체
              </span>
              <span className="font-black text-white/80 text-[16px] leading-normal tracking-normal">
                막상 채용해보니 맞지 않아도 걱정하지 마세요.
              </span>
            </div>
            <div className="border-t border-white py-2 flex flex-col gap-2 w-44">
              <span className="font-black text-white text-[18px] leading-normal tracking-normal">
                평균 3일, 최대 10일
              </span>
              <span className="font-black text-white/80 text-[16px] leading-normal tracking-normal">
                급하게 사람이 필요한 경우에도 빠른 채용이 가능합니다.
              </span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div variants={fadeIn} className="w-full">
          <HeadlineCarousel data={talentData} />
        </motion.div>
      </div>

      <div className="hidden md:block">
        <FeaturesCarousel data={featuresData} />
      </div>

      <div className="w-full flex flex-col gap-1 mt-4 md:hidden">
        <div className="w-full flex gap-2">
          <Checkbox checked label="한국어 능력" />
          <Checkbox checked label="업무 수행 능력" />
        </div>
        <div className="w-full flex gap-[22px]">
          <Checkbox checked label="겸업 여부" />
          <Checkbox checked label="평판 조회" />
        </div>
      </div>

      <span className="text-[#FBFF23] font-black text-base leading-normal underline md:hidden">
        개발자가 필요하신가요?
      </span>
    </div>
  );
}

export default HeadlineTemplates;

'use client';

import { motion } from 'framer-motion';
import { ImageIcon, Box, Target, Phone } from 'lucide-react';

interface FeatureCardProps {
  icon: string;
  title: string;
}

const iconMap = {
  marketing: ImageIcon,
  image: ImageIcon,
  box: Box,
  target: Target,
  phone: Phone,
};

export const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title }) => {
  const IconComponent = iconMap[icon as keyof typeof iconMap] || Box;

  return (
    <motion.div
      className="bg-white/10 w-[332px] backdrop-blur-sm rounded-xl p-6 flex items-center gap-4 hover:bg-white/20 transition-all duration-500 ease-out h-full"
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.5,
      }}
      viewport={{ once: false }}>
      <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
        <IconComponent className="w-6 h-6 text-white" />
      </div>
      <div>
        <h3 className="text-white font-bold text-lg mb-1">{title}</h3>
      </div>
    </motion.div>
  );
};

'use client';

import { useMemo, useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FeatureCard } from '../molecules/feature-card';
import { Feature } from '@/types';

type FeaturesSectionProps = {
  data: {
    items: Feature[];
  };
};

export const FeaturesCarousel = ({ data }: FeaturesSectionProps) => {
  const [position, setPosition] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const extendedFeatures = useMemo(() => {
    return [...data.items, ...data.items];
  }, [data.items]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition((prev) => prev + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const cardWidth = 100 / extendedFeatures.length;
  const offset = -position * cardWidth;

  return (
    <section className="py-12 md:py-16 overflow-hidden">
      <div className="">
        <div ref={containerRef} className="overflow-hidden">
          <motion.div
            className="flex gap-4 md:gap-6"
            animate={{ x: `${offset}%` }}
            transition={{
              duration: 0.5,
              ease: 'easeInOut',
            }}>
            {extendedFeatures.map((feature, index) => (
              <motion.div
                key={`${feature.id}-${index}`}
                className="flex-shrink-0"
                style={{ minWidth: `calc(20% - 1.125rem)` }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{
                  duration: 0.5,
                }}>
                <FeatureCard icon={feature.icon} title={feature.title} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

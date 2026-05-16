import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

interface HeroProps {
  title: string;
  subtitle?: string;
  image: string;
  height?: string;
  children?: React.ReactNode;
}

export default function Hero({ title, subtitle, image, height = 'h-[90vh]', children }: HeroProps) {
  return (
    <section className={`relative w-full ${height} overflow-hidden bg-neutral-900 group`}>
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.7 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute inset-0 z-0"
      >
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover grayscale-[20%]"
        />
        <div className="absolute inset-0 bg-linear-to-b from-neutral-900/60 via-transparent to-neutral-900/80" />
      </motion.div>

      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-3xl"
        >
          {subtitle && (
            <span className="inline-block mb-6 text-brand-green uppercase tracking-[0.5em] font-bold text-[10px]">
              {subtitle}
            </span>
          )}
          <h1 className="text-5xl md:text-8xl text-white font-serif font-bold italic leading-[0.9] mb-8">
            {title}
          </h1>
          {children}
        </motion.div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-px h-12 bg-linear-to-b from-white to-transparent" />
      </div>
    </section>
  );
}

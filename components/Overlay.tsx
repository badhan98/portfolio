'use client';

import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
  // Section 1: 0% to 15% fades in, stays, fades out by 25%
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2, 0.25], [1, 1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.25], [0, -100]);

  // Section 2: Fades in starting at 25%, solid at 35%, fades out by 45%
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.2, 0.5], [100, -100]);

  // Section 3: Fades in starting at 50%, solid at 60%, stays til end
  const opacity3 = useTransform(scrollYProgress, [0.45, 0.6, 0.8, 0.9], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.45, 0.9], [100, -100]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 font-inter">
      {/* Section 1 */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-0 flex items-center justify-center p-8"
      >
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-4">
            Badhan Chowdhury.
          </h1>
          <p className="text-xl md:text-2xl text-white/70 tracking-wide font-light">
            Web Developer.
          </p>
        </div>
      </motion.div>

      {/* Section 2 */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex items-center justify-start p-8 md:p-24 max-w-4xl"
      >
        <div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            I build responsive web <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">applications</span>.
          </h2>
          <p className="text-lg md:text-xl text-white/70 font-light max-w-lg">
            Working with PHP, MySQL, JavaScript, and modern frontend frameworks to deliver solid technical solutions.
          </p>
        </div>
      </motion.div>

      {/* Section 3 */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex items-center justify-end p-8 md:p-24 ml-auto max-w-4xl text-right"
      >
        <div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Optimizing performance <br /> & <span className="italic font-light">fixing bugs</span>.
          </h2>
          <p className="text-lg md:text-xl text-white/70 font-light ml-auto max-w-lg">
            Strong knowledge of computer fundamentals, backend logic, and user-friendly interfaces.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

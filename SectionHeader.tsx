import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export default function SectionHeader({
  index,
  title,
  subtitle,
}: {
  index: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      className="flex flex-col gap-3"
    >
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs text-accent">{index}</span>
        <span className="h-px w-10 bg-white/15" />
        {subtitle && <span className="eyebrow">{subtitle}</span>}
      </div>
      <h2 className="heading text-[clamp(2rem,5vw,3.5rem)] text-white">{title}</h2>
    </motion.div>
  );
}

export function SectionWrap({
  id,
  children,
  className = '',
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative section-pad py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

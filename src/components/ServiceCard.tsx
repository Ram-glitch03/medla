import { motion } from 'motion/react';
import { LucideIcon, ArrowUpRight } from 'lucide-react';
import { BorderTrail } from './BorderTrail';
import { GlowCard } from './GlowCard';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  onClick: () => void;
  index?: number;
}

export const ServiceCard = ({ title, description, icon: Icon, onClick, index = 0 }: ServiceCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
      className="cursor-pointer h-full"
      onClick={onClick}
    >
      <GlowCard className="group p-8 h-full">
        {/* BorderTrail — aparece visible */}
        <BorderTrail size={50} />

        {/* Scan line top on hover */}
        <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-brand-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

        {/* Corner accents */}
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-transparent group-hover:border-brand-accent transition-all duration-500 z-10" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-transparent group-hover:border-brand-accent transition-all duration-500 z-10" />

        {/* Header */}
        <div className="relative z-10 flex justify-between items-start mb-8">
          <div className="w-12 h-12 bg-brand-bg flex items-center justify-center group-hover:bg-brand-accent transition-colors duration-400">
            <Icon className="text-brand-primary group-hover:text-white transition-colors duration-400 w-6 h-6" />
          </div>
          <span className="text-[10px] font-mono font-bold tracking-widest text-brand-accent/30 group-hover:text-brand-accent/70 transition-colors duration-400 mt-1 select-none">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Content */}
        <div className="relative z-10 flex-grow">
          <h3 className="text-base mb-3 font-sans font-bold uppercase tracking-tight group-hover:text-brand-accent transition-colors duration-400">
            {title}
          </h3>
          <p className="text-brand-muted text-xs leading-relaxed mb-6 font-light line-clamp-3">
            {description}
          </p>
        </div>

        {/* Footer */}
        <div className="relative z-10 mt-auto pt-5 border-t border-brand-primary/5 flex items-center justify-between">
          <div className="flex gap-2 items-center">
            <div className="h-px bg-brand-accent w-6 group-hover:w-12 transition-all duration-500" />
            <div className="h-px bg-brand-accent/30 w-4 group-hover:w-0 transition-all duration-500" />
            <div className="h-px bg-brand-accent/10 w-2 group-hover:w-0 transition-all duration-500" />
          </div>
          <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-brand-muted group-hover:text-brand-accent transition-colors duration-400 overflow-hidden">
            Ver más
            <ArrowUpRight size={11} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-400" />
          </div>
        </div>
      </GlowCard>
    </motion.div>
  );
};

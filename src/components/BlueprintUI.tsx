import React from 'react';
import { motion } from 'motion/react';

export const BlueprintGrid = () => {
  return (
    <div className="fixed inset-0 z-[-1] opacity-40 pointer-events-none overflow-hidden">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-zinc-300" />
          </pattern>
          <pattern id="subgrid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.2" className="text-zinc-200" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#subgrid)" />
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        {/* X/Y Axis Markings */}
        <g className="text-[8px] font-mono fill-zinc-400 select-none">
          {Array.from({ length: 50 }).map((_, i) => (
             <text key={`x-${i}`} x={i * 40 + 2} y="15">{(i * 100).toString().padStart(4, '0')}</text>
          ))}
          {Array.from({ length: 50 }).map((_, i) => (
             <text key={`y-${i}`} x="2" y={i * 40 + 12}>{(i * 100).toString().padStart(4, '0')}</text>
          ))}
        </g>
      </svg>
    </div>
  );
};

export const Crosshair = ({ className }: { className?: string }) => (
  <div className={`absolute w-4 h-4 ${className}`}>
    <div className="absolute top-1/2 left-0 w-full h-[0.5px] bg-zinc-400 -translate-y-1/2"></div>
    <div className="absolute top-0 left-1/2 w-[0.5px] h-full bg-zinc-400 -translate-x-1/2"></div>
  </div>
);

export const DimensionLine = ({ vertical = false, length = "100%", label = "" }) => (
  <div className={`flex items-center gap-2 ${vertical ? 'flex-col' : 'flex-row'}`}>
    <div className={`bg-zinc-400 ${vertical ? 'w-[0.5px] h-4' : 'h-[0.5px] w-4'}`}></div>
    <div className={`relative flex-1 bg-zinc-300 ${vertical ? 'w-[0.5px]' : 'h-[0.5px]'}`} style={{ [vertical ? 'height' : 'width']: length }}>
       <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-vellum px-1 text-[8px] font-mono text-zinc-500 whitespace-nowrap">
         {label}
       </span>
    </div>
    <div className={`bg-zinc-400 ${vertical ? 'w-[0.5px] h-4' : 'h-[0.5px] w-4'}`}></div>
  </div>
);

export const DataBlock = ({ title, children, className = "" }: { title: string, children: React.ReactNode, className?: string }) => (
  <div className={`relative border border-zinc-200 bg-white/50 backdrop-blur-sm p-8 group transition-all duration-500 hover:border-zinc-400 ${className}`}>
    <Crosshair className="-top-2 -left-2" />
    <Crosshair className="-top-2 -right-2" />
    <Crosshair className="-bottom-2 -left-2" />
    <Crosshair className="-bottom-2 -right-2" />
    
    <div className="mb-4 flex items-center justify-between border-b border-zinc-100 pb-2">
      <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500">{title}</h3>
      <div className="text-[8px] font-mono text-zinc-300 group-hover:text-zinc-500 transition-colors">LVL.001A</div>
    </div>
    
    <div className="relative z-10">
      {children}
    </div>
  </div>
);

export const BuildingSkeleton = ({ delay = 0 }: { delay?: number }) => (
  <svg viewBox="0 0 400 600" className="w-full max-w-lg h-auto text-zinc-400">
    <motion.path
      d="M 100 500 L 100 100 L 300 100 L 300 500 Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 2, ease: "easeInOut", delay }}
    />
    <motion.path
      d="M 100 200 L 300 200 M 100 300 L 300 300 M 100 400 L 300 400"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.5"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 2, delay: delay + 1, ease: "easeInOut" }}
    />
    <motion.path
      d="M 150 100 L 150 500 M 200 100 L 200 500 M 250 100 L 250 500"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.5"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 2, delay: delay + 1.5, ease: "easeInOut" }}
    />
    <motion.path
      d="M 100 100 L 300 200 M 100 200 L 300 300"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.2"
      strokeDasharray="4 2"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 0.3 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay: delay + 2.5 }}
    />
    <motion.path
      d="M 50 500 L 350 500 M 50 510 L 350 510"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay }}
    />
  </svg>
);

export const BridgeSkeleton = () => (
  <svg viewBox="0 0 800 400" className="w-full h-auto text-zinc-400">
    <motion.path
      d="M 50 300 Q 400 50 750 300"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 3, ease: "easeInOut" }}
    />
    <motion.path
      d="M 50 310 L 750 310"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 2 }}
    />
    {Array.from({ length: 15 }).map((_, i) => (
      <motion.line
        key={i}
        x1={100 + i * 45} y1={310} 
        x2={100 + i * 45} y2={300 - Math.sin((i / 14) * Math.PI) * 150}
        stroke="currentColor"
        strokeWidth="0.5"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 1 + i * 0.1 }}
        style={{ transformOrigin: 'bottom' }}
      />
    ))}
    <g className="text-[10px] font-mono fill-zinc-300">
      <text x="400" y="340" textAnchor="middle">SUSPENSION RATIO [0.88v]</text>
    </g>
  </svg>
);

export const TowerSkeleton = () => (
  <svg viewBox="0 0 300 800" className="w-full h-auto text-zinc-400">
    <motion.path
      d="M 150 750 L 150 50 M 100 750 L 100 100 L 200 100 L 200 750"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 3 }}
    />
    {Array.from({ length: 12 }).map((_, i) => (
      <motion.path
        key={i}
        d={`M 100 ${700 - i * 50} L 200 ${700 - i * 50}`}
        stroke="currentColor"
        strokeWidth="0.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 + i * 0.2 }}
      />
    ))}
    <motion.path
      d="M 100 700 L 200 650 M 100 650 L 200 600 M 100 600 L 200 550"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.2"
      strokeDasharray="2 2"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 0.3 }}
      viewport={{ once: true }}
      transition={{ delay: 2 }}
    />
  </svg>
);

export const GridAnalysis = () => (
  <div className="grid grid-cols-2 gap-4">
    <div className="h-32 border border-zinc-200 relative p-4 flex flex-col justify-end">
      <div className="absolute top-2 right-2 text-[8px] font-mono text-zinc-400">LOAD_CALC</div>
      <motion.div 
        className="w-full bg-zinc-100 h-1"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 0.7 }}
        viewport={{ once: true }}
        transition={{ duration: 2 }}
        style={{ transformOrigin: 'left' }}
      />
      <p className="text-[10px] font-mono mt-2 text-zinc-500">TENSION: 44.2kN</p>
    </div>
    <div className="h-32 border border-zinc-200 relative p-4 flex flex-col justify-end">
      <div className="absolute top-2 right-2 text-[8px] font-mono text-zinc-400">STRUCT_VIBR</div>
      <motion.div 
        className="w-full flex items-end gap-1 h-8"
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div 
            key={i}
            className="flex-1 bg-zinc-200"
            initial={{ height: 0 }}
            animate={{ height: [0, Math.random() * 20 + 5, 0] }}
            transition={{ repeat: Infinity, duration: 1 + Math.random(), delay: i * 0.1 }}
          />
        ))}
      </motion.div>
      <p className="text-[10px] font-mono mt-2 text-zinc-500">FREQ: 1.22Hz</p>
    </div>
  </div>
);

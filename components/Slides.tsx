import React from 'react';
import { motion, Variants } from 'framer-motion';
import { 
  CheckCircle2,
  MapPin,
  Phone,
  User,
  Star,
  Layers,
  Zap,
  Layout as LayoutIcon,
  Play,
  Award,
  Sparkles,
  Camera,
  Film,
  Quote
} from 'lucide-react';
import { SlideProps, SlideContent } from '../types';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 }
  },
  exit: { opacity: 0, transition: { duration: 0.3 } }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 }, 
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: EASE } }
};

export const CinemaBackground = () => (
  <div className="absolute inset-0 z-0 overflow-hidden bg-[#050505] pointer-events-none">
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-screen opacity-10 contrast-150" />
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[100vh] bg-[radial-gradient(ellipse_at_top,_rgba(229,9,20,0.22)_0%,transparent_80%)] blur-[120px]" />
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.85)_100%)]" />
    <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-[#E50914]/60 to-transparent" />
  </div>
);

const MentorComment = ({ text }: { text?: string }) => {
  if (!text) return null;
  return (
    <motion.div variants={itemVariants} className="absolute bottom-6 left-8 md:left-24 max-w-xl z-40">
      <div className="bg-[#1a0f0f]/95 border-l-4 border-[#E50914] p-4 md:p-5 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] rounded-r-lg">
        <div className="flex items-center gap-2 mb-1">
          <Quote size={10} className="text-[#E50914] fill-[#E50914]" />
          <p className="text-[#E50914] text-[9px] font-black uppercase tracking-[0.3em]">Director's Voice</p>
        </div>
        <p className="text-white/95 text-sm md:text-base font-bold italic leading-relaxed tracking-tight">"{text}"</p>
      </div>
    </motion.div>
  );
};

const HeroLayout: React.FC<{ data: SlideContent }> = ({ data }) => (
  <div className="h-full flex flex-col justify-center px-8 md:px-24 relative z-10 w-full max-w-7xl mx-auto py-10">
    <motion.div variants={itemVariants} className="mb-4 flex items-center gap-4">
      <div className="w-12 h-px bg-[#E50914]" />
      <span className="text-[#ffcc00] text-[10px] md:text-xs font-black tracking-[0.4em] uppercase">
        {data.id <= 8 ? 'Visual Foundation' : data.id <= 14 ? 'AI Revolution' : data.id <= 19 ? 'Motion Art' : 'Career Debut'}
      </span>
    </motion.div>
    <motion.h1 
      variants={itemVariants}
      className="text-4xl md:text-6xl font-black italic tracking-tighter text-white mb-4 uppercase leading-[0.9] drop-shadow-[0_0_40px_rgba(229,9,20,0.6)]"
    >
      {data.title}
    </motion.h1>
    <motion.p variants={itemVariants} className="text-base md:text-xl text-white/80 font-light max-w-4xl leading-snug mb-8 whitespace-pre-line tracking-tight">
      {data.subtitle}
    </motion.p>
    {data.highlight && (
      <motion.div variants={itemVariants} className="bg-[#E50914] inline-block self-start px-6 py-2 text-white text-base md:text-lg font-black italic uppercase tracking-widest rounded-sm shadow-[0_0_40px_rgba(229,9,20,0.6)]">
        {data.highlight}
      </motion.div>
    )}
  </div>
);

const ListLayout: React.FC<{ data: SlideContent }> = ({ data }) => (
  <div className="h-full flex flex-col justify-center px-8 md:px-24 relative z-10 w-full max-w-7xl mx-auto py-10">
    <motion.div variants={itemVariants} className="flex items-center gap-3 mb-4">
        <Award className="text-[#E50914]" size={20} />
        <span className="text-[#ffcc00] font-bold text-sm tracking-widest uppercase">{data.subtitle}</span>
    </motion.div>
    <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-black text-white mb-8 uppercase tracking-tighter italic leading-none">
      {data.title}
    </motion.h2>
    <div className="space-y-3 md:space-y-4">
      {data.items?.map((item, idx) => (
        <motion.div key={idx} variants={itemVariants} className="flex items-center gap-6 group">
          <span className="text-xl md:text-3xl font-black text-[#E50914] italic opacity-30 group-hover:opacity-100 transition-all duration-300">0{idx+1}</span>
          <div className="flex flex-col">
            <span className="text-base md:text-xl text-white/95 font-bold group-hover:translate-x-3 transition-transform duration-500 tracking-tight">
              {item}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

const GridLayout: React.FC<{ data: SlideContent }> = ({ data }) => (
  <div className="h-full flex flex-col justify-center px-8 md:px-24 relative z-10 w-full max-w-7xl mx-auto py-12">
    <motion.div variants={itemVariants} className="mb-3 flex items-center gap-3">
        <Sparkles className="text-[#E50914]" size={18} />
        <p className="text-[#ffcc00] font-bold tracking-widest uppercase text-[10px] md:text-xs">{data.subtitle}</p>
    </motion.div>
    <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter italic leading-none">
      {data.title}
    </motion.h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
      {data.items?.map((item, idx) => (
        <motion.div 
          key={idx} 
          variants={itemVariants}
          className="bg-white/5 p-4 md:p-6 border-l border-white/10 hover:border-[#E50914] transition-all duration-500 group backdrop-blur-md relative overflow-hidden flex flex-col justify-center min-h-[120px]"
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#E50914]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <p className="text-[#E50914] font-mono text-[9px] mb-2 tracking-[0.2em] uppercase">MODULE 0{idx+1}</p>
          <h3 className="text-base md:text-lg font-black text-white uppercase tracking-tight leading-tight group-hover:text-[#ffcc00] transition-colors">{item}</h3>
        </motion.div>
      ))}
    </div>
  </div>
);

const ProfileLayout: React.FC<{ data: SlideContent }> = ({ data }) => (
  <div className="h-full flex flex-col md:flex-row px-8 md:px-24 relative z-10 items-center justify-center gap-8 max-w-7xl mx-auto py-12 overflow-y-auto">
    <motion.div variants={itemVariants} className="w-full md:w-[45%]">
      <div className="relative group text-center md:text-left">
        <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
            <User className="text-[#E50914]" size={24} />
            <span className="text-[#E50914] font-black text-sm tracking-[0.3em] uppercase">{data.title}</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-[0.9] mb-6 italic">
          {data.subtitle}
        </h2>
        <div className="inline-block border-b-2 border-[#ffcc00] pb-1">
            <p className="text-[#ffcc00] text-lg md:text-xl font-black tracking-[0.1em] uppercase">{data.highlight}</p>
        </div>
      </div>
    </motion.div>
    <motion.div variants={itemVariants} className="w-full md:w-[55%] space-y-3">
      <div className="w-12 h-1 bg-[#E50914] mb-6 shadow-[0_0_10px_rgba(229,9,20,0.8)]" />
      <div className="grid grid-cols-1 gap-2">
        {data.items?.map((item, idx) => {
          const isCategory = item.startsWith('[');
          return (
            <div key={idx} className={`flex gap-3 items-start ${isCategory ? 'mt-3 mb-1' : ''}`}>
              {!isCategory && <CheckCircle2 className="text-[#E50914] shrink-0 mt-0.5" size={14} />}
              <p className={`text-sm md:text-base leading-snug tracking-tight ${isCategory ? 'text-[#ffcc00] font-black uppercase' : 'text-white/90 font-medium'}`}>
                {item}
              </p>
            </div>
          );
        })}
      </div>
    </motion.div>
  </div>
);

const FinaleLayout: React.FC<{ data: SlideContent }> = ({ data }) => {
  const isContact = !!data.extraData?.qrCode;
  return (
    <div className="h-full flex flex-col justify-center items-center px-8 relative z-10 text-center w-full max-w-7xl mx-auto py-10">
      <motion.div variants={itemVariants} className="relative z-10 flex flex-col items-center">
        <span className="text-[#E50914] font-black text-[9px] md:text-[10px] tracking-[0.6em] uppercase mb-8 border-b border-[#E50914]/40 pb-2">
          {data.extraData?.subTitle2}
        </span>
        <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter text-white uppercase leading-[0.9] mb-8 drop-shadow-[0_0_60px_rgba(229,9,20,0.7)]">
          {data.title}
        </h1>
        <p className="text-sm md:text-xl text-white/85 font-bold max-w-4xl mb-10 leading-relaxed whitespace-pre-wrap tracking-tight">
          {data.subtitle}
        </p>
        {isContact ? (
            <div className="flex flex-col md:flex-row items-center gap-6 bg-white/5 p-6 md:p-10 border border-white/10 backdrop-blur-3xl rounded-[2.5rem] shadow-[0_30px_80px_rgba(0,0,0,1)] group">
                <div className="text-left flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                        <Phone size={16} className="text-[#E50914]" />
                        <p className="text-[#E50914] font-black text-[9px] md:text-[10px] uppercase tracking-[0.3em]">Direct Connect</p>
                    </div>
                    <p className="text-3xl md:text-4xl font-black text-white italic tracking-tighter leading-none group-hover:text-[#ffcc00] transition-colors duration-500">{data.highlight}</p>
                </div>
                <div className="p-3 bg-white rounded-[1.5rem] shadow-[0_0_40px_rgba(255,255,255,0.2)] group-hover:scale-105 transition-transform duration-700">
                    <img src={data.extraData.qrCode} className="w-20 h-20 md:w-28 md:h-28" alt="QR Contact" />
                </div>
            </div>
        ) : (
            <div className="text-xl md:text-4xl font-black text-white italic border-b-8 border-[#E50914] pb-4 px-12 uppercase tracking-tighter shadow-xl">
                {data.highlight}
            </div>
        )}
      </motion.div>
    </div>
  );
};

const CenterLayout: React.FC<{ data: SlideContent }> = ({ data }) => {
  const isVisual = data.title.includes('VISUAL') || data.title.includes('DESIGN');
  const isAI = data.title.includes('AI');
  const isVideo = data.title.includes('VIDEO') || data.title.includes('MOTION');
  
  return (
    <div className="h-full flex flex-col justify-center items-center px-8 relative z-10 text-center max-w-7xl mx-auto py-10">
      <motion.div variants={itemVariants} className="mb-6 p-4 bg-[#E50914] rounded-full shadow-[0_0_40px_rgba(229,9,20,0.7)]">
         {isVisual ? <LayoutIcon size={32} className="text-white" /> : 
          isAI ? <Zap size={32} className="text-white fill-white" /> :
          isVideo ? <Film size={32} className="text-white fill-white" /> :
          <Camera size={32} className="text-white fill-white" />}
      </motion.div>
      <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-black text-white mb-8 uppercase italic tracking-tighter leading-[0.9] drop-shadow-3xl">
        {data.title}
      </motion.h2>
      <motion.p variants={itemVariants} className="text-lg md:text-2xl font-black text-white/60 mb-12 max-w-4xl leading-tight tracking-tighter">
        {data.subtitle}
      </motion.p>
      <motion.div variants={itemVariants} className="bg-gradient-to-r from-[#E50914] to-[#8B0000] text-white px-12 py-6 text-lg md:text-2xl font-black italic uppercase tracking-widest shadow-[0_15px_50px_rgba(229,9,20,0.8)] hover:scale-105 transition-transform duration-500">
        {data.highlight}
      </motion.div>
    </div>
  );
};

const TextLeftLayout: React.FC<{ data: SlideContent }> = ({ data }) => (
    <div className="h-full flex flex-col justify-center px-8 md:px-24 relative z-10 w-full max-w-7xl mx-auto py-10">
      <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
          <MapPin size={20} className="text-[#E50914]" />
          <span className="text-[#ffcc00] font-black text-base uppercase tracking-[0.2em]">{data.subtitle}</span>
      </motion.div>
      <motion.h2 variants={itemVariants} className="text-3xl md:text-6xl font-black text-white mb-10 uppercase italic tracking-tighter leading-[0.85] drop-shadow-2xl">
        {data.title}
      </motion.h2>
      <div className="space-y-6 border-l-[8px] border-[#E50914] pl-12">
        {data.items?.map((item, idx) => (
          <motion.div key={idx} variants={itemVariants} className="flex items-center gap-5">
            <span className="text-lg md:text-2xl text-white font-black tracking-tighter leading-none uppercase italic hover:text-[#E50914] transition-all duration-300 cursor-default drop-shadow-lg group">
                {item}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
);

export const NikeSlide: React.FC<SlideProps> = ({ data, isActive }) => (
  <div className="w-full h-full relative bg-transparent font-display overflow-hidden">
    <motion.div
      className="w-full h-full relative z-10"
      variants={containerVariants}
      initial="hidden"
      animate={isActive ? "visible" : "hidden"}
      exit="exit"
    >
      {data.layout === 'hero' && <HeroLayout data={data} />}
      {data.layout === 'profile' && <ProfileLayout data={data} />}
      {data.layout === 'list' && <ListLayout data={data} />}
      {data.layout === 'grid' && <GridLayout data={data} />}
      {data.layout === 'finale' && <FinaleLayout data={data} />}
      {data.layout === 'center' && <CenterLayout data={data} />}
      {data.layout === 'text-left' && <TextLeftLayout data={data} />}

      <MentorComment text={data.mentorComment} />
      
      <div className="absolute top-12 right-12 text-white/5 font-black italic text-[8rem] md:text-[12rem] z-20 pointer-events-none select-none leading-none">
        {data.id.toString().padStart(2, '0')}
      </div>
    </motion.div>
  </div>
);
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export const Hero = ({ onNext }: { onNext: () => void }) => {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-slate-50">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/80 z-10" />
        <img
          src="https://images.unsplash.com/photo-1638885577232-265817444431?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZHMlMjBhaXJwbGFuZSUyMHdpbmRvdyUyMHN1bnNldHxlbnwxfHx8fDE3NzA2NjQ3OTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Clouds through airplane window"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 text-center px-4 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-4xl md:text-6xl text-slate-800 mb-6 font-light italic"
        >
          Amor, alguns presentes não cabem em uma caixa.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1.2 }}
          className="text-xl md:text-2xl text-slate-600 mb-12 font-light tracking-wide"
        >
          Eles cabem na memória, no coração… e em um avião.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          onClick={onNext}
          className="px-10 py-4 bg-slate-800 text-white rounded-full text-lg font-medium hover:bg-slate-700 transition-all cursor-pointer shadow-lg hover:shadow-xl active:scale-95"
        >
          Descobrir a surpresa
        </motion.button>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 z-20 text-slate-400"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

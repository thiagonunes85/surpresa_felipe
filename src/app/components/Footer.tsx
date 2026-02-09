import { motion } from "motion/react";
import { Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-32 px-6 bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1616990968877-d48ccc28e35d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMHdhdmVzJTIwYmVhY2glMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3MDY2NDc5OHww"
          alt="Ocean waves"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="space-y-8"
        >
          <p className="text-2xl md:text-3xl font-light leading-relaxed text-slate-200">
            Não é sobre o destino.
          </p>
          <p className="text-2xl md:text-3xl font-light leading-relaxed text-slate-200">
            É sobre viver isso com você.
          </p>
          <p className="text-2xl md:text-3xl font-light leading-relaxed text-slate-200">
            Obrigado por ser parte da minha história e, inclusive, no dia em que eu celebro mais um ano de vida.
          </p>

          <div className="pt-12 flex flex-col items-center">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mb-6 text-rose-500"
            >
              <Heart fill="currentColor" size={32} />
            </motion.div>
            <p className="text-3xl font-serif italic text-white tracking-widest">
              Com amor, Thiago.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

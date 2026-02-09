import { motion } from "motion/react";

export const TheReveal = () => {
  return (
    <section className="py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-12"
        >
          <span className="text-sm tracking-[0.3em] uppercase text-slate-400 mb-4 block">
            Salve esta data
          </span>
          <h2 className="text-5xl md:text-7xl font-light text-slate-900 mb-6 italic">
            De 02 a 05 de abril de 2026…
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
          className="space-y-4"
        >
          <p className="text-3xl md:text-4xl text-slate-700 font-light">
            Arruma a mala.
          </p>
          <p className="text-3xl md:text-4xl text-slate-700 font-light">
            Seu primeiro avião te espera.
          </p>
          <p className="text-3xl md:text-4xl text-slate-700 font-light">
            E eu estarei do seu lado.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2, duration: 1.5 }}
          className="mt-16 inline-block border-y border-slate-100 py-6 px-12"
        >
          <p className="text-2xl text-slate-400 font-light tracking-widest italic">
            “Feliz nossa aventura.”
          </p>
        </motion.div>
      </div>
    </section>
  );
};

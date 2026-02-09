import { motion } from "motion/react";

export const Story = () => {
  return (
    <section className="py-24 px-6 bg-white text-center">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-8"
        >
          <p className="text-2xl md:text-3xl text-slate-700 font-light leading-relaxed">
            Essa não é só uma viagem.
          </p>
          <p className="text-2xl md:text-3xl text-slate-700 font-light leading-relaxed">
            É um sonho guardado.
          </p>
          <p className="text-2xl md:text-3xl text-slate-700 font-light leading-relaxed">
            Uma primeira vez.
          </p>
          <p className="text-2xl md:text-3xl text-slate-700 font-light leading-relaxed">
            Um momento que eu quis viver com você.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

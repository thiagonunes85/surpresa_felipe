import { motion } from "motion/react";
import { Plane, Waves, Gift } from "lucide-react";

const cards = [
  {
    icon: <Plane className="w-8 h-8 text-blue-400" />,
    title: "Seu primeiro vôo",
    description: "Uma nova experiência, uma nova cidade, um novo começo.",
    delay: 0.2,
  },
  {
    icon: <Waves className="w-8 h-8 text-blue-300" />,
    title: "O mar",
    description: "Porque algumas paisagens a gente precisa sentir, não só ver.",
    delay: 0.4,
  },
  {
    icon: <Gift className="w-8 h-8 text-rose-300" />,
    title: "Meu aniversário",
    description: "E o melhor presente foi escolher dividir esse momento com você.",
    delay: 0.6,
  },
];

export const RevealCards = () => {
  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: card.delay, duration: 0.8 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:shadow-md transition-shadow"
            >
              <div className="mb-6 p-4 bg-slate-50 rounded-2xl group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h3 className="text-2xl text-slate-800 mb-4">{card.title}</h3>
              <p className="text-slate-500 font-light leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

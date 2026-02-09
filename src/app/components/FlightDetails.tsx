import { motion } from "motion/react";
import { Plane, Users, Calendar, MapPin, ArrowRight } from "lucide-react";

export const FlightDetails = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl text-slate-800 font-light mb-4">Aperte os cintos que o avião vai decolar!</h2>
          <div className="h-1 w-20 bg-blue-200 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Passengers */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 p-8 rounded-3xl border border-slate-100"
          >
            <div className="flex items-center gap-3 mb-6 text-slate-400">
              <Users size={20} />
              <span className="text-xs uppercase tracking-widest font-medium">Passageiros</span>
            </div>
            <div className="space-y-4">
              <div className="flex flex-col">
                <span className="text-lg text-slate-800 font-medium">Thiago Nunes Da Costa</span>
                <span className="text-xs text-slate-400 uppercase tracking-tighter">Comandante desse vôo</span>
              </div>
              <div className="h-px bg-slate-200 w-full" />
              <div className="flex flex-col">
                <span className="text-lg text-slate-800 font-medium">Felipe Augusto Vaz Belle</span>
                <span className="text-xs text-slate-400 uppercase tracking-tighter">Passageiro de primeira viagem</span>
              </div>
            </div>
          </motion.div>

          {/* Itinerary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Plane size={120} className="rotate-45" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8 text-slate-400">
                <MapPin size={20} />
                <span className="text-xs uppercase tracking-widest font-medium text-blue-300">Itinerário de Voo</span>
              </div>

              <div className="space-y-8">
                {/* Ida */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span>IDA • LA3131</span>
                    <span>02 ABR</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold">GYN</div>
                      <div className="text-xs text-slate-400">19:45</div>
                    </div>
                    <div className="flex-1 flex flex-col items-center">
                      <div className="h-px w-full bg-slate-700 relative">
                        <Plane size={14} className="absolute -top-[7px] left-1/2 -translate-x-1/2 text-blue-400" />
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">GRU</div>
                      <div className="text-xs text-slate-400">21:25</div>
                    </div>
                  </div>
                </div>

                {/* Volta */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span>VOLTA • LA3372</span>
                    <span>05 ABR</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold">GRU</div>
                      <div className="text-xs text-slate-400">07:05</div>
                    </div>
                    <div className="flex-1 flex flex-col items-center">
                      <div className="h-px w-full bg-slate-700 relative">
                        <Plane size={14} className="absolute -top-[7px] left-1/2 -translate-x-1/2 text-blue-400 rotate-180" />
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">GYN</div>
                      <div className="text-xs text-slate-400">08:45</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800 flex items-center justify-between text-blue-300">
                <span className="text-xs font-medium uppercase tracking-widest">Destino Final: SÃO PAULO-SP</span>
                <span className="font-serif italic text-lg">LATAM</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "¿Con cuánta anticipación debo contratar el servicio?",
    a: "Recomendamos al menos 8 a 12 meses para una planificación integral. Para coordinación del día, entre 3 y 6 meses es ideal.",
  },
  {
    q: "¿Trabajan bodas fuera de Lima?",
    a: "Sí, organizamos bodas destino en Cusco, Asia, Mancora, Paracas y otros lugares del Perú y el extranjero.",
  },
  {
    q: "¿Cómo manejan el presupuesto?",
    a: "Trabajamos con total transparencia. Diseñamos una propuesta acorde a tu inversión y te acompañamos a optimizar cada decisión.",
  },
  {
    q: "¿Puedo elegir mis propios proveedores?",
    a: "Por supuesto. Trabajamos con tu equipo de confianza o te presentamos nuestra red de proveedores premium curados.",
  },
  {
    q: "¿Ofrecen paquetes para bodas íntimas?",
    a: "Sí. Tenemos propuestas especiales para celebraciones íntimas desde 20 invitados con la misma elegancia y dedicación.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative py-24 lg:py-32 bg-gradient-ivory">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="text-xs tracking-[0.4em] uppercase text-gold flex items-center justify-center gap-3">
            <span className="gold-divider" /> Preguntas frecuentes <span className="gold-divider" />
          </p>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl text-foreground">
            Lo que necesitas <span className="italic text-gold">saber</span>
          </h2>
        </div>

        <div className="mt-14 divide-y divide-border border-y border-border">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left group"
                >
                  <span className="font-display text-xl text-foreground group-hover:text-gold transition-colors">
                    {f.q}
                  </span>
                  {isOpen ? <Minus className="text-gold shrink-0" size={20} /> : <Plus className="text-gold shrink-0" size={20} />}
                </button>
                <div
                  className={`grid transition-all duration-500 ${
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-muted-foreground leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";
import { Sparkles, CalendarHeart, Gem, MessageCircleHeart } from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Wedding Planner Integral",
    desc: "Diseño y planificación completa de tu boda — desde la concepción del concepto hasta el último detalle del gran día.",
  },
  {
    icon: CalendarHeart,
    title: "Coordinación del Día",
    desc: "Para parejas que ya organizaron su boda y desean entregar la logística del día a un equipo profesional y discreto.",
  },
  {
    icon: Gem,
    title: "Eventos Especiales",
    desc: "Pedidas de mano, despedidas, aniversarios y celebraciones íntimas con la misma elegancia y atención al detalle.",
  },
  {
    icon: MessageCircleHeart,
    title: "Asesoría para Novios",
    desc: "Sesiones consultivas para guiarte en proveedores, presupuesto, protocolo y decisiones clave de tu celebración.",
  },
];

export function Services() {
  return (
    <section id="servicios" className="relative py-24 lg:py-32 bg-gradient-ivory">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.4em] uppercase text-gold flex items-center justify-center gap-3">
            <span className="gold-divider" /> Servicios <span className="gold-divider" />
          </p>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl text-foreground">
            Una experiencia <span className="italic text-gold">a tu medida</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Diseñamos cada propuesta según el carácter, los sueños y el ritmo de cada pareja.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="group relative overflow-hidden border border-border bg-card p-10 transition-all hover:border-gold hover:shadow-luxury"
            >
              <div className="absolute top-0 left-0 h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />
              <s.icon className="text-gold" size={36} strokeWidth={1.2} />
              <h3 className="mt-6 font-display text-2xl text-foreground">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <a
                href="#contacto"
                className="mt-6 inline-block text-[10px] tracking-[0.3em] uppercase text-gold border-b border-gold/40 pb-0.5 hover:border-gold"
              >
                Conocer más
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

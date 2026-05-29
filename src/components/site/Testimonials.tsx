import { motion } from "motion/react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Valentina & Diego",
    place: "Casa Hacienda, Cieneguilla",
    text: "Karen y Katia entendieron nuestra visión desde el primer minuto. El día de nuestra boda fue exactamente como lo soñamos — y aún más. Cada detalle estuvo cuidado con un amor extraordinario.",
  },
  {
    name: "María José & Sebastián",
    place: "Country Club Lima",
    text: "Profesionalismo, calidez y un gusto impecable. No hubo un solo momento de estrés. Fluyó todo con una elegancia que aún hoy nuestros invitados nos comentan.",
  },
  {
    name: "Camila & Andrés",
    place: "Asia, Boulevard",
    text: "Confiar en K&K fue la mejor decisión que tomamos. Su equipo transformó lo que parecía imposible en la celebración más hermosa de nuestras vidas.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonios" className="relative py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.4em] uppercase text-gold flex items-center justify-center gap-3">
            <span className="gold-divider" /> Testimonios <span className="gold-divider" />
          </p>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl text-foreground">
            Lo que dicen <span className="italic text-gold">nuestras parejas</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="relative border border-border bg-card p-10"
            >
              <Quote className="text-gold/70" size={28} strokeWidth={1.2} />
              <p className="mt-5 font-display text-lg italic text-foreground/85 leading-relaxed">
                "{t.text}"
              </p>
              <footer className="mt-8 pt-6 border-t border-border">
                <p className="font-script text-2xl text-gold">{t.name}</p>
                <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mt-1">{t.place}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

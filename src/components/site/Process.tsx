import { motion } from "motion/react";

const steps = [
  { n: "01", t: "Encuentro inicial", d: "Conversamos sobre tu visión, presupuesto y los sueños que tienes para el gran día." },
  { n: "02", t: "Concepto y diseño", d: "Creamos el moodboard, la paleta y la línea estética que guiará toda la celebración." },
  { n: "03", t: "Proveedores selectos", d: "Curamos un equipo de proveedores premium alineados a tu visión y presupuesto." },
  { n: "04", t: "Producción", d: "Coordinamos cada detalle logístico, cronograma y prueba con precisión absoluta." },
  { n: "05", t: "El gran día", d: "Tú solo disfrutas. Nosotras nos ocupamos de que cada minuto sea perfecto." },
];

export function Process() {
  return (
    <section id="proceso" className="relative py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.4em] uppercase text-gold flex items-center gap-3">
            <span className="gold-divider" /> Proceso
          </p>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl text-foreground">
            Cinco pasos hacia <span className="italic text-gold">tu día perfecto</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-px bg-border md:grid-cols-5">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-background p-8 hover:bg-secondary/50 transition-colors"
            >
              <div className="font-display text-5xl text-gold/80">{s.n}</div>
              <h3 className="mt-4 font-display text-xl text-foreground">{s.t}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

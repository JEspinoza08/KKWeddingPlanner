import { motion } from "motion/react";
import heroImg from "@/assets/hero-wedding.jpg";

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Boda elegante al atardecer en Lima"
          width={1920}
          height={1280}
          className="h-full w-full object-cover animate-kenburns"
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center text-ivory">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="text-xs tracking-[0.5em] uppercase text-gold-soft"
        >
          Lima · Perú
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25 }}
          className="mt-6 font-display text-5xl sm:text-7xl lg:text-8xl text-ivory leading-[1.05] max-w-5xl"
        >
          Bodas diseñadas
          <br />
          <span className="italic text-gradient-gold">con alma</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-8 max-w-xl text-base sm:text-lg text-ivory/85 font-light leading-relaxed"
        >
          Planificación y coordinación de bodas de lujo en el Perú. Una experiencia
          íntima, refinada y profundamente personal — creada por Karen y Katia.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#contacto"
            className="inline-flex items-center justify-center rounded-sm bg-gold px-8 py-4 text-xs uppercase tracking-[0.3em] text-primary-foreground hover:bg-gold/90 transition-colors"
          >
            Solicitar cotización
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center justify-center rounded-sm border border-ivory/40 px-8 py-4 text-xs uppercase tracking-[0.3em] text-ivory hover:bg-ivory/10 transition-colors"
          >
            Nuestros servicios
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.4em] uppercase text-ivory/70">Descubre</span>
          <span className="block h-10 w-px bg-gradient-to-b from-ivory/60 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}

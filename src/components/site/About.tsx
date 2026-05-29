import { motion } from "motion/react";
import aboutImg from "@/assets/about-planners.jpg";

export function About() {
  return (
    <section id="historia" className="relative py-24 lg:py-32 bg-background">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-luxury">
            <img
              src={aboutImg}
              alt="Karen y Katia, fundadoras de K&K Wedding Planner"
              width={1200}
              height={1400}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 lg:-right-12 bg-ivory border border-gold/30 px-8 py-6 shadow-luxury">
            <p className="font-script text-3xl text-gold">Karen &amp; Katia</p>
            <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mt-1">Fundadoras</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.1 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase text-gold flex items-center gap-3">
            <span className="gold-divider" /> Nuestra historia
          </p>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl text-foreground leading-tight">
            Diez años creando los momentos
            <span className="italic text-gold"> más importantes</span> de cada pareja.
          </h2>
          <p className="mt-7 text-base text-muted-foreground leading-relaxed">
            K&amp;K Wedding Planner nació del encuentro entre dos mujeres apasionadas por
            transformar sueños en realidades inolvidables. Karen, con su mirada artística,
            y Katia, con su precisión impecable en la coordinación, conforman un equipo
            que entiende cada boda como una pieza única.
          </p>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            Desde el primer encuentro hasta el último brindis, acompañamos a cada novia y
            novio con una dedicación íntima, refinada y profundamente humana. Más de 200
            bodas celebradas en Lima y destinos de ensueño nos respaldan.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
            {[
              { n: "200+", l: "Bodas celebradas" },
              { n: "10", l: "Años de experiencia" },
              { n: "100%", l: "Parejas felices" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-4xl text-gold">{s.n}</div>
                <div className="text-xs tracking-wider uppercase text-muted-foreground mt-2">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

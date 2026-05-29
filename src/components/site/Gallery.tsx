import { motion } from "motion/react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const items = [
  { src: g1, alt: "Mesa principal con copas y flores blancas", tall: false },
  { src: g2, alt: "Novia con bouquet de peonías blancas", tall: true },
  { src: g3, alt: "Arco de ceremonia con rosas blancas", tall: false },
  { src: g4, alt: "Primer baile de los novios", tall: true },
  { src: g5, alt: "Torta de boda blanca con dorado", tall: false },
  { src: g6, alt: "Bouquet sobre tela ivory", tall: false },
];

export function Gallery() {
  return (
    <section id="galeria" className="relative py-24 lg:py-32 bg-gradient-ivory">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.4em] uppercase text-gold flex items-center justify-center gap-3">
            <span className="gold-divider" /> Galería <span className="gold-divider" />
          </p>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl text-foreground">
            Momentos <span className="italic text-gold">inolvidables</span>
          </h2>
        </div>

        <div className="mt-16 columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {items.map((it, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
              className="break-inside-avoid overflow-hidden bg-card group cursor-pointer"
            >
              <img
                src={it.src}
                alt={it.alt}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

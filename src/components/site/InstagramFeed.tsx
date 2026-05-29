import { InstagramIcon } from "./icons";

import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const posts = [g3, g6, g1, g4, g2, g5];

export function InstagramFeed() {
  return (
    <section className="relative py-20 bg-background border-t border-border">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-xs tracking-[0.4em] uppercase text-gold flex items-center justify-center gap-3">
            <span className="gold-divider" /> Síguenos <span className="gold-divider" />
          </p>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl text-foreground">
            <a href="https://instagram.com/kykweddingplanner" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 hover:text-gold transition-colors">
              <InstagramIcon size={24} /> @kykweddingplanner
            </a>
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {posts.map((p, i) => (
            <a
              key={i}
              href="https://instagram.com/kykweddingplanner"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden"
            >
              <img src={p} alt="Instagram post" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors flex items-center justify-center">
                <InstagramIcon className="text-ivory opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

import logo from "@/assets/logo.jpg";

export function Footer() {
  return (
    <footer className="bg-foreground text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <img src={logo} alt="K&K Wedding Planner" className="h-14 w-14 rounded-full object-cover ring-1 ring-gold/50" />
            <div>
              <div className="font-display text-2xl">K&amp;K Wedding Planner</div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-ivory/60">Lima · Perú</div>
            </div>
          </div>
          <p className="mt-6 max-w-md text-sm text-ivory/70 leading-relaxed">
            Planificación y coordinación de bodas de lujo. Creamos celebraciones íntimas,
            refinadas y profundamente personales.
          </p>
        </div>

        <div>
          <h4 className="text-[10px] tracking-[0.3em] uppercase text-gold-soft">Navegación</h4>
          <ul className="mt-5 space-y-2 text-sm text-ivory/80">
            <li><a href="#historia" className="hover:text-gold transition-colors">Nuestra historia</a></li>
            <li><a href="#servicios" className="hover:text-gold transition-colors">Servicios</a></li>
            <li><a href="#galeria" className="hover:text-gold transition-colors">Galería</a></li>
            <li><a href="#contacto" className="hover:text-gold transition-colors">Contacto</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] tracking-[0.3em] uppercase text-gold-soft">Contacto</h4>
          <ul className="mt-5 space-y-2 text-sm text-ivory/80">
            <li>informes@kkwedding.pe</li>
            <li>+51 955 791 650</li>
            <li>Lima, Perú</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/50">
          <p>© {new Date().getFullYear()} K&amp;K Wedding Planner. Todos los derechos reservados.</p>
          <p className="font-script text-base text-gold-soft">Karen &amp; Katia</p>
        </div>
      </div>
    </footer>
  );
}

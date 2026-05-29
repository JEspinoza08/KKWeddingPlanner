import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin } from "lucide-react";
import { InstagramIcon } from "./icons";


const WHATSAPP = "51955791650";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", date: "", guests: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hola K&K Wedding Planner!%0A%0ANombre: ${form.name}%0AEmail: ${form.email}%0ATeléfono: ${form.phone}%0AFecha tentativa: ${form.date}%0AInvitados: ${form.guests}%0A%0AMensaje: ${form.message}`
    );
    window.open(`https://wa.me/${WHATSAPP}?text=${text}`, "_blank");
  };

  return (
    <section id="contacto" className="relative py-24 lg:py-32 bg-background">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase text-gold flex items-center gap-3">
            <span className="gold-divider" /> Contacto
          </p>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl text-foreground leading-tight">
            Conversemos sobre tu <span className="italic text-gold">día perfecto</span>
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Cuéntanos sobre tu visión. Te responderemos en menos de 24 horas con una
            propuesta personalizada y sin compromiso.
          </p>

          <ul className="mt-10 space-y-5 text-sm">
            <li className="flex items-center gap-4">
              <Phone size={18} className="text-gold" />
              <a href={`https://wa.me/${WHATSAPP}`} className="text-foreground hover:text-gold transition-colors">+51 995 791 650</a>
            </li>
            <li className="flex items-center gap-4">
              <Mail size={18} className="text-gold" />
              <a href="mailto:informes@kkwedding.pe" className="text-foreground hover:text-gold transition-colors">informes@kkwedding.pe</a>
            </li>
            <li className="flex items-center gap-4">
              <MapPin size={18} className="text-gold" />
              <span className="text-foreground">Lima, Perú · Atención con cita previa</span>
            </li>
            <li className="flex items-center gap-4">
              <InstagramIcon size={18} className="text-gold" />
              <a href="https://instagram.com/kykweddingplanner" target="_blank" rel="noreferrer" className="text-foreground hover:text-gold transition-colors">@kkweddingplanner</a>
            </li>
          </ul>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="border border-border bg-card p-8 lg:p-10 shadow-luxury"
        >
          <h3 className="font-display text-2xl text-foreground">Solicita tu cotización</h3>
          <div className="mt-8 grid gap-5">
            <Field label="Nombre completo" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
              <Field label="Teléfono" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} required />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Fecha tentativa" type="date" value={form.date} onChange={(v) => setForm({ ...form, date: v })} />
              <Field label="Número de invitados" value={form.guests} onChange={(v) => setForm({ ...form, guests: v })} />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2">Cuéntanos sobre tu boda</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                className="w-full border-b border-border bg-transparent py-2 text-foreground focus:border-gold focus:outline-none transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="mt-4 inline-flex items-center justify-center rounded-sm bg-gold px-8 py-4 text-xs uppercase tracking-[0.3em] text-primary-foreground hover:bg-gold/90 transition-colors"
            >
              Enviar por WhatsApp
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function Field({
  label, value, onChange, type = "text", required = false,
}: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2">{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border-b border-border bg-transparent py-2 text-foreground focus:border-gold focus:outline-none transition-colors"
      />
    </div>
  );
}

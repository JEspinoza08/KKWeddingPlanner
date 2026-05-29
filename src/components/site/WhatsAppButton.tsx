import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/51955791650?text=Hola%20K%26K%20Wedding%20Planner%2C%20me%20interesa%20una%20cotizaci%C3%B3n"
      target="_blank"
      rel="noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-luxury hover:scale-110 transition-transform"
    >
      <MessageCircle size={26} />
    </a>
  );
}

import { MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

export default function WhatsAppFloat({ label }: { label: string }) {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-5 end-5 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition hover:scale-105"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" aria-hidden />
      <MessageCircle className="relative h-7 w-7" aria-hidden />
    </a>
  );
}

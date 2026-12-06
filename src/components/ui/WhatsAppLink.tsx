"use client";

import { trackMetaEvent } from "@/components/site/MetaPixel";

const WA_NUMBER = "918714313489";

function whatsappUrl(text: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** WhatsApp link with a pre-filled message. Fires a Meta Pixel "Contact" event on tap. */
export function WhatsAppLink({
  text,
  label,
  className,
  children,
}: {
  text: string;
  /** Names the tap in Meta Events Manager, e.g. "Social Growth package". */
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={whatsappUrl(text)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackMetaEvent("Contact", { content_name: label })}
      className={className}
    >
      {children}
    </a>
  );
}

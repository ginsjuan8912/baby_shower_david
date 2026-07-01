export const RSVP_PHONE = "573142656583";
export const EVENT_NAME = "David Josué";

export function buildRsvpMessage(name: string, companions: number): string {
  const companionText =
    companions > 0
      ? ` con ${companions} acompañante${companions === 1 ? "" : "s"}`
      : "";
  return `Hola, soy ${name} y confirmo mi asistencia al Baby Shower de ${EVENT_NAME}${companionText}.`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${RSVP_PHONE}?text=${encodeURIComponent(message)}`;
}

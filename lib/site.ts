export const site = {
  name: "Bruna Borges",
  profession: "Nutricionista",
  title: "Bruna Borges | Nutricionista em Goiânia, Canedo e on-line",
  // WhatsApp confirmado no link público da bio do Instagram
  // (msha.ke/nutribrunaborges, botão "Agende aqui sua consulta on-line ou
  // presencial" -> wa.me/5562983427363) e em legenda pública do perfil.
  phone: "5562983427363",
  displayPhone: "(62) 98342-7363",
  contactUrl: "https://msha.ke/nutribrunaborges",
  instagram: "https://www.instagram.com/brunaborges.nutri/",
  instagramHandle: "@brunaborges.nutri",
  description:
    "Bruna Borges (CRN1 22091), nutricionista clínica e esportiva em Goiânia, Canedo e on-line. Emagrecimento, hipertrofia, performance e longevidade com nutrição simples e eficaz. Agendamento pelo WhatsApp.",
};

export function whatsappLink(
  message = "Olá, Bruna! Gostaria de agendar uma consulta de nutrição. Quais horários estão disponíveis?",
) {
  if (!site.phone) return site.contactUrl;
  return `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`;
}

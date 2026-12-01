export const WHATSAPP_NUMBER = '5517997042922'
export const WHATSAPP_DISPLAY = '(17) 99704-2922'
export const SLOGAN = 'Qualidade que tece confiança'

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const DEFAULT_MESSAGE =
  'Olá, Noroeste Sacaria! Gostaria de saber mais sobre os panos de prato.'

export const CONFIG = {
  businessName: "Comidas Rápidas Ibagué",
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) ?? "570000000000", //numero del comercio
  sheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQgjhA2YGF92yibzeLpazHrIHtaTM_0AqRTKoqwR5EGqCDJ3KERyquAkUKDv4DXHrBfq6WYb6KOzBbT/pub?gid=1050447469&single=true&output=csv", //enlace al google sheets ya publicado en csv
};
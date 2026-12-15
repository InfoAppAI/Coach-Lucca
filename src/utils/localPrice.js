/**
 * Approximate price the buyer will see in Hotmart's checkout, in her own currency.
 * In Latin America "$" means pesos, so "$ 9,90" alone surprises the buyer when the
 * checkout shows MX$ 240 or COP 36.735. Values copied from Hotmart's checkout on 15/12/2026
 * (taxes included), rounded up so the checkout never shows more than we promised.
 */
const PRICES = {
  MX: { main: 'MX$ 241', downsell: 'MX$ 144' },
  CO: { main: 'COP 36.800', downsell: 'COP 21.900' },
  AR: { main: 'ARS 19.100 + impuestos', downsell: 'ARS 11.400 + impuestos' },
  CL: { main: 'CLP 12.900', downsell: 'CLP 7.700' },
  PE: { main: 'S/ 37', downsell: 'S/ 22' },
  CR: { main: '₡ 4.650', downsell: '₡ 2.760' },
  UY: { main: 'UYU 435', downsell: 'UYU 259' },
  DO: { main: 'RD$ 649', downsell: 'RD$ 387' },
  ES: { main: '10,40 €', downsell: '7,28 €' },
};

const ZONES = {
  'America/Bogota': 'CO',
  'America/Santiago': 'CL',
  'America/Punta_Arenas': 'CL',
  'America/Lima': 'PE',
  'America/Costa_Rica': 'CR',
  'America/Montevideo': 'UY',
  'America/Santo_Domingo': 'DO',
  'Europe/Madrid': 'ES',
  'Atlantic/Canary': 'ES',
  'Africa/Ceuta': 'ES',
};

const MEXICO_ZONES = [
  'Mexico_City', 'Cancun', 'Merida', 'Monterrey', 'Matamoros', 'Chihuahua', 'Ciudad_Juarez',
  'Ojinaga', 'Mazatlan', 'Bahia_Banderas', 'Hermosillo', 'Tijuana',
];

function countryFromTimeZone() {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (zone.startsWith('America/Argentina/') || zone === 'America/Buenos_Aires') return 'AR';
    if (MEXICO_ZONES.some((city) => zone === `America/${city}`)) return 'MX';
    return ZONES[zone] || null;
  } catch {
    return null;
  }
}

/** e.g. "MX$ 225", or null when the country is unknown or already pays in dollars. */
export function localPrice(offer = 'main') {
  const country = countryFromTimeZone();
  return country ? PRICES[country][offer] : null;
}

/**
 * Mistura uma cor hexadecimal (#RGB ou #RRGGBB) com branco (#FFFFFF)
 * para gerar um tom pastel sólido bem claro e perceptível.
 *
 * @param hex Cor hexadecimal de origem (ex: "#ea580c")
 * @param weight Proporção da cor original na mistura (0 = branco puro, 1 = cor pura). Padrão: 0.11 (11%)
 */
export function tintHexColor(hex: string | undefined, weight = 0.11): string {
  const fallback = '#f8fafc';
  if (!hex || typeof hex !== 'string') return fallback;

  let clean = hex.trim().replace(/^#/, '');
  if (clean.length === 3) {
    clean = clean
      .split('')
      .map(c => c + c)
      .join('');
  }

  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    return fallback;
  }

  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);

  const clamped = Math.max(0, Math.min(1, weight));
  const mix = (channel: number) => Math.round(255 * (1 - clamped) + channel * clamped);

  const toHex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${toHex(mix(r))}${toHex(mix(g))}${toHex(mix(b))}`;
}

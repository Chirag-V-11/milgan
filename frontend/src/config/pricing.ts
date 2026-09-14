/**
 * Pricing utility for Karnataka vs Out-of-State delivery
 * Outside Karnataka:
 * - 500ml / 500g: ₹550
 * - 1000ml / 1L / 1000g: ₹1050
 */
export function getEffectivePrice(size: string, basePrice: number, isOutOfState: boolean): number {
  if (!isOutOfState) return basePrice;
  const s = (size || '').toLowerCase();
  if (s.includes('500') || s.includes('half')) {
    return 550;
  }
  if (s.includes('1000') || s.includes('1l') || s.includes('1 l') || s.includes('1kg') || s.includes('1 kg')) {
    return 1050;
  }
  return basePrice;
}

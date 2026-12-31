const FRACTION_MAP: Array<[number, string]> = [
  [0.125, '1/8'],
  [0.25, '1/4'],
  [0.333, '1/3'],
  [0.5, '1/2'],
  [0.666, '2/3'],
  [0.75, '3/4'],
];

export type UnitSystem = 'us' | 'metric';

export function formatScaledAmount(amount: number | null, scale: number): string {
  if (amount === null) return '';
  const scaled = amount * scale;
  if (scaled <= 0) return '';

  const whole = Math.floor(scaled);
  const remainder = scaled - whole;

  if (remainder < 0.05) {
    return `${whole}`;
  }

  for (const [val, label] of FRACTION_MAP) {
    if (Math.abs(remainder - val) < 0.07) {
      return whole > 0 ? `${whole} ${label}` : label;
    }
  }

  if (remainder > 0.92) {
    return `${whole + 1}`;
  }

  return Number(scaled.toFixed(2)).toString();
}

export function formatIngredientQuantity(
  amount: number | null,
  unit: string,
  scale: number,
  unitSystem: UnitSystem
): { amountText: string; unitText: string } {
  if (amount === null) {
    return { amountText: '', unitText: '' };
  }

  if (unitSystem === 'us') {
    return {
      amountText: formatScaledAmount(amount, scale),
      unitText: unit,
    };
  }

  const normalizedUnit = unit.trim().toLowerCase();
  const scaled = amount * scale;

  const roundNice = (value: number, step = 5): string => {
    if (value < 10) return `${Math.round(value)}`;
    return `${Math.round(value / step) * step}`;
  };

  if (normalizedUnit === 'lb') {
    return { amountText: roundNice(scaled * 453.6, 10), unitText: 'g' };
  }
  if (normalizedUnit === 'oz') {
    return { amountText: roundNice(scaled * 28.35, 5), unitText: 'g' };
  }
  if (normalizedUnit === 'cup' || normalizedUnit === 'cups') {
    return { amountText: roundNice(scaled * 240, 10), unitText: 'ml' };
  }
  if (normalizedUnit === 'tbsp') {
    return { amountText: roundNice(scaled * 15, 5), unitText: 'ml' };
  }
  if (normalizedUnit === 'tsp') {
    return { amountText: `${Number((scaled * 5).toFixed(0))}`, unitText: 'ml' };
  }

  return {
    amountText: formatScaledAmount(amount, scale),
    unitText: unit,
  };
}

export function formatDate(isoDate: string): string {
  const date = new Date(`${isoDate}T12:00:00`);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function buildPinterestShareUrl(params: {
  url: string;
  mediaUrl: string;
  description: string;
}): string {
  const query = new URLSearchParams({
    url: params.url,
    media: params.mediaUrl,
    description: params.description,
  });
  return `https://www.pinterest.com/pin/create/button/?${query.toString()}`;
}

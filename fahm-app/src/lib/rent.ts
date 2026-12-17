/** Decree No. 43 of 2013, Article 1. Bands are written in whole numbers, so gaps (for example 10.5%) are sent to the official calculator. */
export const BANDS = [
  { from: -Infinity, to: 10, cap: 0, label: "Up to 10% below" },
  { from: 11, to: 20, cap: 5, label: "11% to 20% below" },
  { from: 21, to: 30, cap: 10, label: "21% to 30% below" },
  { from: 31, to: 40, cap: 15, label: "31% to 40% below" },
  { from: 40.0001, to: Infinity, cap: 20, label: "More than 40% below" },
] as const;

export function rentCap(current: number, average: number) {
  if (!(current > 0) || !(average > 0)) return null;
  const below = ((average - current) / average) * 100;
  const i = BANDS.findIndex((b) => below >= b.from && below <= b.to);
  if (i < 0) return { below, band: -1, cap: null, maxRent: null };
  return { below, band: i, cap: BANDS[i].cap, maxRent: Math.round(current * (1 + BANDS[i].cap / 100)) };
}

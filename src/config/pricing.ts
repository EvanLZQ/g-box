export type Currency = "CAD" | "USD";

export const pricing = {
  // Marketing "from" price — intentionally optimistic with constraints note.
  startingFromCAD: 9999,
  constraintsNoteKey: "pricing.constraintsNote",
};

export function formatMoney(amount: number, currency: Currency) {
  return new Intl.NumberFormat(currency === "CAD" ? "en-CA" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function toUSD(cad: number) {
  const rate = Number(import.meta.env.VITE_CAD_TO_USD ?? "0.74");
  if (!Number.isFinite(rate) || rate <= 0) return cad * 0.74;
  return cad * rate;
}

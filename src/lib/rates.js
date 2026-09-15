export function positiveRate(value) {
  if (typeof value !== "number" && typeof value !== "string") return null;
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : null;
}

export function validRates(payload) {
  if (!Array.isArray(payload)) return [];
  return payload.filter(rate => rate && /^[A-Z]{3}$/.test(rate.currency) &&
    (positiveRate(rate.buyingRate) || positiveRate(rate.sellingRate) || positiveRate(rate.middleRate)));
}

export function middleRate(rate) {
  const published = positiveRate(rate.middleRate);
  if (published) return published;
  const buying = positiveRate(rate.buyingRate);
  const selling = positiveRate(rate.sellingRate);
  return buying && selling ? (buying + selling) / 2 : null;
}

export function convertAmount(amount, source, target) {
  const value = positiveRate(amount);
  return value && positiveRate(source) && positiveRate(target) ? value * source / target : null;
}

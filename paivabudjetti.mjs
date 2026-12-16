/** Rahamäärät annetaan kokonaisina sentteinä. */
export function paivabudjetti(saldo, laskut, puskuri, paivat) {
  if (![saldo, laskut, puskuri, paivat].every(Number.isSafeInteger) ||
      laskut < 0 || puskuri < 0 || paivat < 1) {
    throw new RangeError("Anna summat sentteinä ja päivien määrä positiivisena kokonaislukuna.");
  }
  const erotus = saldo - laskut - puskuri;
  if (!Number.isSafeInteger(erotus)) throw new RangeError("Liian suuri summa");
  const kayttovara = Math.max(0, erotus);
  const jaannos = kayttovara % paivat;
  return {
    kayttovara,
    paivassa: (kayttovara - jaannos) / paivat,
    jaannos,
    vajaus: Math.max(0, -erotus)
  };
}

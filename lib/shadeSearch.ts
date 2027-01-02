type SearchChoice = { brand: string; product: string; shade: string };

const words = (value: string) =>
  value.normalize("NFD").replace(/\p{M}|\./gu, "").toLowerCase().trim().split(/\s+/).filter(Boolean);

export function searchShades<T extends SearchChoice>(choices: T[], query: string, brand = "", product = "") {
  const terms = words(query);
  return choices.filter(choice =>
    (!brand || choice.brand === brand) && (!product || choice.product === product) &&
    terms.every(term => words([choice.brand, choice.product, choice.shade].join(" ")).some(word => word.includes(term)))
  );
}

export function shadeBrowseOptions(choices: SearchChoice[], query: string) {
  const terms = words(query);
  const options = [...new Set(choices.map(choice => choice.brand))].map(brand => ({ brand, product: "" }));
  for (const choice of choices) {
    if (!options.some(option => option.brand === choice.brand && option.product === choice.product)) {
      options.push({ brand: choice.brand, product: choice.product });
    }
  }
  const score = (label: string) => terms.filter(term => words(label).some(word => word === term || (term.length > 2 && word.includes(term)))).length;
  const closest = options.map(option => ({ ...option, score: score([option.brand, option.product].join(" ")) }))
    .filter(option => option.score > 0)
    .sort((a, b) => b.score - a.score || Number(Boolean(a.product)) - Number(Boolean(b.product)))
    .slice(0, 3);
  return closest.length ? closest : options.slice(0, 3);
}

export function shadeSearchEvent(query: unknown, results: unknown) {
  if (typeof query !== "string" || query.includes("@") || /(?:\p{Nd}[^\p{Nd}]*){6}/u.test(query)) return null;
  const q = query.trim().toLowerCase().slice(0, 60);
  if (!q || typeof results !== "number" || !Number.isSafeInteger(results) || results < 0) return null;
  return { q, results };
}

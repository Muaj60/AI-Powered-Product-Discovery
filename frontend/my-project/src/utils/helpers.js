import { PRODUCTS } from "../data/mockData";

export const taka = (n) => "৳" + n.toLocaleString("en-US");

// Task A (mock): natural language -> structured criteria.
// Replace with: POST /api/search (backend calls OpenAI).
export function parseCriteria(text) {
  const t = text.toLowerCase();
  const budget = t
    .match(/(\d[\d,]*)\s*(bdt|tk|taka|৳)?/g)
    ?.map((x) => parseInt(x.replace(/\D/g, ""), 10))
    .find((n) => n >= 10000);
  const ram = t.match(/(\d+)\s*gb\s*ram/)?.[1];
  return {
    category: /phone/.test(t) ? "smartphone" : "laptop",
    priceMax: budget ?? null,
    currency: "BDT",
    intendedUse: /program|coding|develop/.test(t) ? "programming" : /game|gaming/.test(t) ? "gaming" : "general",
    requiredSpecs: { ramGbMin: ram ? +ram : null, storageType: /ssd/.test(t) ? "SSD" : null },
  };
}

// Task B (mock): rank candidates and explain each match.
export function rankProducts(c) {
  return PRODUCTS.filter((p) => !c.priceMax || p.price <= c.priceMax)
    .map((p) => {
      const unmet = [];
      let score = 100;
      if (c.requiredSpecs.ramGbMin && p.ram < c.requiredSpecs.ramGbMin) { unmet.push("ramGbMin"); score -= 18; }
      if (c.requiredSpecs.storageType && !p.storage.includes(c.requiredSpecs.storageType)) { unmet.push("storageType"); score -= 15; }
      score -= Math.round((p.price / (c.priceMax || 70000)) * 8);
      const why = unmet.length
        ? `Within budget, but misses: ${unmet.join(", ")}.`
        : `Within budget, ${p.ram} GB RAM, ${p.storage}, suits ${c.intendedUse} use.`;
      return { ...p, score, unmet, why };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);
}

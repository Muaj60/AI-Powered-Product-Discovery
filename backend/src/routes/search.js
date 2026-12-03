
const router = require('express').Router();
const { query: db } = require('../config/db');
const { listProducts } = require('../services/products');

function parse(q, body = {}) {
  const text = q.toLowerCase();

  const max = text.match(
    /(?:under|below|less than|within|budget)\s*(?:bdt|tk|৳)?\s*([\d,]+)/
  );

  const min = text.match(
    /(?:above|over|at least)\s*(?:bdt|tk|৳)?\s*([\d,]+)/
  );

  const ram = text.match(/(8|16|32|64)\s*gb\s*ram/);
  const storage = text.match(/(128|256|512|1024|2048)\s*gb\s*(ssd|hdd)/i);

  return {
    category: body.category || (
      text.includes('phone') ? 'smartphone' :
      text.includes('laptop') ? 'laptop' : undefined
    ),
    priceMin: body.budgetMin ?? (
      min ? Number(min[1].replace(/,/g, '')) : undefined
    ),
    priceMax: body.budgetMax ?? (
      max ? Number(max[1].replace(/,/g, '')) : undefined
    ),
    requiredSpecs: {
      ramGbMin: ram ? Number(ram[1]) : undefined,
      storageType: /ssd/i.test(q) ? 'SSD' : undefined,
      storageGbMin: storage && /ssd/i.test(storage[2])
        ? Number(storage[1]) : undefined
    },
    intendedUse: /program/i.test(q) ? 'programming' : undefined
  };
}

router.post('/', async (req, res, next) => {
  try {
    const {
      query: searchText,
      budgetMin,
      budgetMax,
      category
    } = req.body || {};

    if (typeof searchText !== 'string' || !searchText.trim()) {
      return res.status(400).json({
        error: {
          code: 'VALIDATION_ERROR',
          message: 'query must be a non-empty string'
        }
      });
    }

    const criteria = parse(searchText, {
      budgetMin,
      budgetMax,
      category
    });

    const filters = {
      maxPrice: criteria.priceMax,
      minPrice: criteria.priceMin,
      category: criteria.category,
      limit: 100
    };

    const result = await listProducts(filters);

    const ranked = result.products.map(p => {
      let score = 100;
      const unmet = [];

      if (criteria.priceMax && p.price > criteria.priceMax) {
        score -= 40;
        unmet.push('budgetMax');
      }

      if (criteria.priceMin && p.price < criteria.priceMin) {
        score -= 20;
        unmet.push('budgetMin');
      }

      if (
        criteria.requiredSpecs.ramGbMin &&
        Number(p.ram) < criteria.requiredSpecs.ramGbMin
      ) {
        score -= 30;
        unmet.push('ramGbMin');
      }

      if (
        criteria.requiredSpecs.storageType &&
        !String(p.storage || '').toLowerCase().includes('ssd')
      ) {
        score -= 20;
        unmet.push('storageType');
      }

      const storageMatch = String(p.storage || '').match(/(\d+)\s*gb/i);

      if (
        criteria.requiredSpecs.storageGbMin &&
        (!storageMatch ||
          Number(storageMatch[1]) < criteria.requiredSpecs.storageGbMin)
      ) {
        score -= 20;
        unmet.push('storageGbMin');
      }

      const allMatched = unmet.length === 0;

      return {
        ...p,
        matchScore: allMatched ? 100 : Math.max(0, score),
        explanation: allMatched
          ? 'Matches all requested requirements.'
          : `Does not fully meet: ${unmet.join(', ')}.`,
        unmetCriteria: unmet
      };
    }).sort((a, b) =>
      a.unmetCriteria.length - b.unmetCriteria.length ||
      b.matchScore - a.matchScore ||
      a.price - b.price
    );

    const saved = await db(
      `INSERT INTO search_query
      (query_text, category, budget_min, budget_max, extracted_criteria, result_count)
      VALUES($1,$2,$3,$4,$5,$6)
      RETURNING query_id`,
      [
        searchText,
        criteria.category || null,
        criteria.priceMin ?? null,
        criteria.priceMax ?? null,
        JSON.stringify(criteria),
        ranked.length
      ]
    );

    for (let i = 0; i < ranked.length; i++) {
      await db(
        `INSERT INTO recommendation
        (query_id, product_id, rank_position, match_score, explanation)
        VALUES($1,$2,$3,$4,$5)`,
        [
          saved.rows[0].query_id,
          ranked[i].id,
          i + 1,
          ranked[i].matchScore,
          ranked[i].explanation
        ]
      );
    }

    res.json({
      queryId: saved.rows[0].query_id,
      criteria,
      products: ranked,
      message: ranked.length
        ? 'Results ranked using stored product data.'
        : 'No products match; try a wider budget or fewer requirements.',
      aiFallback: true
    });

  } catch (e) {
    next(e);
  }
});

router.get('/:queryId', async (req, res, next) => {
  try {
    const q = await db(
      'SELECT * FROM search_query WHERE query_id=$1',
      [req.params.queryId]
    );

    if (!q.rowCount) {
      return res.status(404).json({
        error: {
          code: 'NOT_FOUND',
          message: 'Search not found'
        }
      });
    }

    const r = await db(
      `SELECT r.rank_position AS rank,
      r.match_score AS "matchScore",
      r.explanation,
      p.product_id AS id,
      p.name,
      p.price::float,
      s.name AS source
      FROM recommendation r
      JOIN product p ON p.product_id=r.product_id
      JOIN source s ON s.source_id=p.source_id
      WHERE r.query_id=$1
      ORDER BY r.rank_position`,
      [req.params.queryId]
    );

    res.json({
      queryId: q.rows[0].query_id,
      criteria: q.rows[0].extracted_criteria,
      products: r.rows
    });

  } catch (e) {
    next(e);
  }
});

module.exports = router;

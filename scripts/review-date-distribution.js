/**
 * Assign review dates with year weights, spread evenly across months.
 * Weights (descending year order):
 *   2026 60% | 2025 20% | 2024 10% | 2023 5% | 2022 3% | 2021 2%
 *
 * For the current year, only months up to "today" are used (no future dates).
 */
function allocateCounts(total, weights) {
  const entries = Object.entries(weights);
  const raw = entries.map(([year, w]) => ({
    year: Number(year),
    exact: total * w,
    floor: Math.floor(total * w),
    frac: total * w - Math.floor(total * w),
  }));
  let assigned = raw.reduce((s, r) => s + r.floor, 0);
  let remaining = total - assigned;

  // Prefer covering years that would otherwise get 0 (but have weight),
  // then highest fractional remainders, then newer years.
  const byPriority = raw.slice().sort((a, b) => {
    const aZero = a.floor === 0 && a.exact > 0 ? 1 : 0;
    const bZero = b.floor === 0 && b.exact > 0 ? 1 : 0;
    if (bZero !== aZero) return bZero - aZero;
    if (b.frac !== a.frac) return b.frac - a.frac;
    return b.year - a.year;
  });

  byPriority.forEach((r) => {
    if (remaining <= 0) return;
    r.floor += 1;
    remaining -= 1;
  });

  const counts = {};
  raw.forEach((r) => {
    counts[r.year] = r.floor;
  });
  return counts;
}

function formatReviewDate(d) {
  return d.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Build evenly spaced dates within [start, end] inclusive (by day index).
 */
function datesInRange(count, start, end) {
  if (count <= 0) return [];
  const startMs = start.getTime();
  const endMs = end.getTime();
  if (count === 1) {
    return [new Date(Math.round((startMs + endMs) / 2))];
  }
  const span = endMs - startMs;
  const out = [];
  for (let i = 0; i < count; i++) {
    const t = startMs + (span * i) / (count - 1);
    out.push(new Date(Math.round(t)));
  }
  return out;
}

/**
 * Spread `count` dates evenly across the available span of `year`.
 * @param {number} year
 * @param {number} count
 * @param {Date} [now]
 */
function datesForYear(year, count, now = new Date()) {
  if (count <= 0) return [];

  const currentYear = now.getFullYear();
  if (year > currentYear) return [];

  const start = new Date(year, 0, 1);
  let end;
  if (year === currentYear) {
    const day = Math.max(1, now.getDate() - 1);
    end = new Date(year, now.getMonth(), day);
    if (end < start) end = new Date(now);
  } else {
    end = new Date(year, 11, 31);
  }

  return datesInRange(count, start, end);
}

const YEAR_WEIGHTS = {
  2026: 0.6,
  2025: 0.2,
  2024: 0.1,
  2023: 0.05,
  2022: 0.03,
  2021: 0.02,
};

/**
 * Assign dates to reviews in place. Newest dates go to earlier reviews
 * (typical storefront order). Returns year breakdown for logging.
 */
function applyWeightedReviewDates(reviews, now = new Date()) {
  const counts = allocateCounts(reviews.length, YEAR_WEIGHTS);
  const allDates = [];

  // Generate from oldest year → newest, then reverse for newest-first assignment
  Object.keys(counts)
    .map(Number)
    .sort((a, b) => a - b)
    .forEach((year) => {
      allDates.push(...datesForYear(year, counts[year], now));
    });

  allDates.sort((a, b) => b.getTime() - a.getTime());

  reviews.forEach((review, i) => {
    review.date = formatReviewDate(allDates[i] || now);
  });

  return counts;
}

module.exports = {
  YEAR_WEIGHTS,
  allocateCounts,
  applyWeightedReviewDates,
  formatReviewDate,
};

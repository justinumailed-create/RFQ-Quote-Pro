export type EstimateInput = {
  width: number;
  height: number;
  depth: number;
  unit: "in" | "cm" | "ft";
  material: string;
  finish: string;
  location: string;
};

export type EstimateResult = {
  low: number;
  average: number;
  premium: number;
  completionWeeksMin: number;
  completionWeeksMax: number;
  confidence: number;
  volumeCuFt: number;
  linearFeet: number;
  materialFactor: number;
  finishFactor: number;
  locationFactor: number;
  priceBands: { label: string; value: number; color: string }[];
  breakdown: { label: string; share: number }[];
};

const MATERIAL_FACTORS: Record<string, number> = {
  "Paint-grade MDF": 0.82,
  "Paint-grade maple": 0.95,
  "Melamine with oak edge banding": 0.88,
  "Lacquered MDF": 1.05,
  "Birch plywood": 1.0,
  "European plywood": 1.12,
  "White oak veneer": 1.18,
  "Walnut veneer on plywood": 1.28,
  "White oak solid": 1.35,
  "Solid walnut": 1.48,
};

const FINISH_FACTORS: Record<string, number> = {
  laminate: 0.85,
  matte_paint: 0.95,
  satin_paint: 1.0,
  stained_wood: 1.12,
  wood_veneer: 1.18,
  high_gloss: 1.32,
};

const LOCATION_FACTORS: Record<string, number> = {
  "San Francisco, CA": 1.28,
  "Palo Alto, CA": 1.26,
  "Redwood City, CA": 1.18,
  "San Jose, CA": 1.15,
  "Oakland, CA": 1.1,
  "Berkeley, CA": 1.12,
  "San Rafael, CA": 1.14,
  "Walnut Creek, CA": 1.08,
  "Fremont, CA": 1.06,
  "Daly City, CA": 1.12,
  "Alameda, CA": 1.08,
  "Petaluma, CA": 1.02,
  "Santa Rosa, CA": 0.98,
  "Napa, CA": 1.05,
  "Sacramento, CA": 0.92,
};

function toInches(value: number, unit: EstimateInput["unit"]) {
  if (unit === "cm") return value / 2.54;
  if (unit === "ft") return value * 12;
  return value;
}

function roundTo(n: number, step = 50) {
  return Math.round(n / step) * step;
}

/** Deterministic mock estimator — no AI / no network. */
export function calculateEstimate(input: EstimateInput): EstimateResult {
  const w = toInches(input.width, input.unit);
  const h = toInches(input.height, input.unit);
  const d = toInches(input.depth, input.unit);

  const linearFeet = Math.max(1, w / 12);
  const volumeCuFt = Math.max(0.5, (w * h * d) / 1728);

  const materialFactor =
    MATERIAL_FACTORS[input.material] ??
    1 + (input.material.length % 7) * 0.03;
  const finishFactor = FINISH_FACTORS[input.finish] ?? 1;
  const locationFactor = LOCATION_FACTORS[input.location] ?? 1.05;

  // Base $/LF for mid-tier kitchen cabinets (mock Bay Area baseline)
  const basePerLf = 780;
  const mid =
    linearFeet *
    basePerLf *
    materialFactor *
    finishFactor *
    locationFactor *
    (1 + Math.min(0.18, volumeCuFt / 120));

  const low = roundTo(mid * 0.72);
  const average = roundTo(mid);
  const premium = roundTo(mid * 1.38);

  // Completion: larger / premium materials take longer
  const baseWeeks = 4 + Math.round(linearFeet / 18) + (materialFactor > 1.2 ? 2 : 0);
  const completionWeeksMin = Math.max(3, baseWeeks - 1);
  const completionWeeksMax = baseWeeks + 3 + (finishFactor > 1.2 ? 1 : 0);

  // Confidence: higher when common materials/locations and reasonable dims
  let confidence = 78;
  if (LOCATION_FACTORS[input.location]) confidence += 8;
  if (MATERIAL_FACTORS[input.material]) confidence += 6;
  if (FINISH_FACTORS[input.finish]) confidence += 4;
  if (linearFeet >= 6 && linearFeet <= 60) confidence += 4;
  else confidence -= 6;
  confidence = Math.min(96, Math.max(62, confidence));

  return {
    low,
    average,
    premium,
    completionWeeksMin,
    completionWeeksMax,
    confidence,
    volumeCuFt: Number(volumeCuFt.toFixed(1)),
    linearFeet: Number(linearFeet.toFixed(1)),
    materialFactor,
    finishFactor,
    locationFactor,
    priceBands: [
      { label: "Low", value: low, color: "#a8a29e" },
      { label: "Average", value: average, color: "#1c1917" },
      { label: "Premium", value: premium, color: "#57534e" },
    ],
    breakdown: [
      { label: "Cabinetry & box", share: 0.58 },
      { label: "Finish & material", share: 0.22 },
      { label: "Hardware", share: 0.1 },
      { label: "Install labor", share: 0.1 },
    ],
  };
}

export const ESTIMATE_LOCATIONS = Object.keys(LOCATION_FACTORS);

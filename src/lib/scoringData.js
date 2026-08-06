// Math Placement Table (from the scoring guide image)
// Each grade has ranges: [Emerging K, Grade K, Grade 1, ..., Grade 12]
// Each cell can have 3 rows: Early On, Mid On, Late On for on-grade; or below-grade ranges
// Format: { min, max, placement }
// Placements: "3+ below", "2 below", "1 below", "early on", "mid on", "late on", "above"

export const MATH_PLACEMENT = {
  K: [
    { min: 100, max: 361, placement: "3+ below", label: "Emerging K" },
    { min: 362, max: 372, placement: "early on", label: "Grade K" },
    { min: 373, max: 411, placement: "mid on", label: "Grade K" },
    { min: 412, max: 448, placement: "late on", label: "Grade K" },
    { min: 449, max: 472, placement: "above", label: "Grade 1" },
    { min: 473, max: 498, placement: "above", label: "Grade 2" },
    { min: 499, max: 800, placement: "above", label: "Grade 3+" },
  ],
  1: [
    { min: 100, max: 346, placement: "3+ below", label: "Emerging K" },
    { min: 347, max: 401, placement: "2 below", label: "Grade K" },
    { min: 402, max: 412, placement: "early on", label: "Grade 1" },
    { min: 413, max: 448, placement: "mid on", label: "Grade 1" },
    { min: 449, max: 472, placement: "late on", label: "Grade 1" },
    { min: 473, max: 498, placement: "above", label: "Grade 2" },
    { min: 499, max: 516, placement: "above", label: "Grade 3" },
    { min: 517, max: 800, placement: "above", label: "Grade 4+" },
  ],
  2: [
    { min: 100, max: 386, placement: "3+ below", label: "Emerging K" },
    { min: 387, max: 427, placement: "2 below", label: "Grade K" },
    { min: 428, max: 440, placement: "early on", label: "Grade 2" },
    { min: 441, max: 472, placement: "mid on", label: "Grade 2" },
    { min: 473, max: 498, placement: "late on", label: "Grade 2" },
    { min: 499, max: 516, placement: "above", label: "Grade 3" },
    { min: 517, max: 526, placement: "above", label: "Grade 4" },
    { min: 527, max: 800, placement: "above", label: "Grade 5+" },
  ],
  3: [
    { min: 100, max: 386, placement: "3+ below", label: "Emerging K" },
    { min: 387, max: 412, placement: "2 below", label: "Grade K" },
    { min: 413, max: 448, placement: "1 below", label: "Grade 1" },
    { min: 449, max: 463, placement: "early on", label: "Grade 3" },
    { min: 464, max: 498, placement: "mid on", label: "Grade 3" },
    { min: 499, max: 516, placement: "late on", label: "Grade 3" },
    { min: 517, max: 526, placement: "above", label: "Grade 4" },
    { min: 527, max: 540, placement: "above", label: "Grade 5" },
    { min: 541, max: 800, placement: "above", label: "Grade 6+" },
  ],
  4: [
    { min: 100, max: 386, placement: "3+ below", label: "Emerging K" },
    { min: 387, max: 412, placement: "3+ below", label: "Grade K" },
    { min: 413, max: 433, placement: "2 below", label: "Grade 2" },
    { min: 434, max: 464, placement: "1 below", label: "Grade 3" },
    { min: 465, max: 481, placement: "early on", label: "Grade 4" },
    { min: 482, max: 516, placement: "mid on", label: "Grade 4" },
    { min: 517, max: 526, placement: "late on", label: "Grade 4" },
    { min: 527, max: 540, placement: "above", label: "Grade 5" },
    { min: 541, max: 564, placement: "above", label: "Grade 6" },
    { min: 565, max: 800, placement: "above", label: "Grade 7+" },
  ],
  5: [
    { min: 100, max: 386, placement: "3+ below", label: "Emerging K" },
    { min: 387, max: 412, placement: "3+ below", label: "Grade K" },
    { min: 413, max: 433, placement: "2 below", label: "Grade 2" },
    { min: 434, max: 449, placement: "2 below", label: "Grade 3" },
    { min: 450, max: 479, placement: "1 below", label: "Grade 4" },
    { min: 480, max: 497, placement: "early on", label: "Grade 5" },
    { min: 498, max: 526, placement: "mid on", label: "Grade 5" },
    { min: 527, max: 540, placement: "late on", label: "Grade 5" },
    { min: 541, max: 564, placement: "above", label: "Grade 6" },
    { min: 565, max: 574, placement: "above", label: "Grade 7" },
    { min: 575, max: 800, placement: "above", label: "Grade 8+" },
  ],
  6: [
    { min: 100, max: 386, placement: "3+ below", label: "Emerging K" },
    { min: 387, max: 412, placement: "3+ below", label: "Grade K" },
    { min: 413, max: 433, placement: "3+ below", label: "Grade 2" },
    { min: 434, max: 449, placement: "2 below", label: "Grade 3" },
    { min: 450, max: 464, placement: "2 below", label: "Grade 4" },
    { min: 465, max: 494, placement: "1 below", label: "Grade 5" },
    { min: 495, max: 513, placement: "early on", label: "Grade 6" },
    { min: 514, max: 540, placement: "mid on", label: "Grade 6" },
    { min: 541, max: 564, placement: "late on", label: "Grade 6" },
    { min: 565, max: 574, placement: "above", label: "Grade 7" },
    { min: 575, max: 585, placement: "above", label: "Grade 8" },
    { min: 586, max: 800, placement: "above", label: "Grade 9+" },
  ],
  7: [
    { min: 100, max: 386, placement: "3+ below", label: "Emerging K" },
    { min: 387, max: 412, placement: "3+ below", label: "Grade K" },
    { min: 413, max: 433, placement: "3+ below", label: "Grade 2" },
    { min: 434, max: 449, placement: "3+ below", label: "Grade 3" },
    { min: 450, max: 464, placement: "2 below", label: "Grade 4" },
    { min: 465, max: 479, placement: "2 below", label: "Grade 5" },
    { min: 480, max: 507, placement: "1 below", label: "Grade 6" },
    { min: 508, max: 530, placement: "early on", label: "Grade 7" },
    { min: 531, max: 564, placement: "mid on", label: "Grade 7" },
    { min: 565, max: 574, placement: "late on", label: "Grade 7" },
    { min: 575, max: 585, placement: "above", label: "Grade 8" },
    { min: 586, max: 598, placement: "above", label: "Grade 9" },
    { min: 599, max: 800, placement: "above", label: "Grade 10+" },
  ],
  8: [
    { min: 100, max: 386, placement: "3+ below", label: "Emerging K" },
    { min: 387, max: 412, placement: "3+ below", label: "Grade K" },
    { min: 413, max: 433, placement: "3+ below", label: "Grade 2" },
    { min: 434, max: 449, placement: "3+ below", label: "Grade 3" },
    { min: 450, max: 464, placement: "3+ below", label: "Grade 4" },
    { min: 465, max: 479, placement: "2 below", label: "Grade 5" },
    { min: 480, max: 492, placement: "2 below", label: "Grade 6" },
    { min: 493, max: 517, placement: "1 below", label: "Grade 7" },
    { min: 518, max: 540, placement: "early on", label: "Grade 8" },
    { min: 541, max: 574, placement: "mid on", label: "Grade 8" },
    { min: 575, max: 585, placement: "late on", label: "Grade 8" },
    { min: 586, max: 598, placement: "above", label: "Grade 9" },
    { min: 599, max: 610, placement: "above", label: "Grade 10" },
    { min: 611, max: 800, placement: "above", label: "Grade 11+" },
  ],
};

export const READING_PLACEMENT = {
  K: [
    { min: 100, max: 361, placement: "3+ below", label: "Emerging K" },
    { min: 362, max: 395, placement: "early on", label: "Grade K" },
    { min: 396, max: 423, placement: "mid on", label: "Grade K" },
    { min: 424, max: 479, placement: "late on", label: "Grade K" },
    { min: 480, max: 536, placement: "above", label: "Grade 1" },
    { min: 537, max: 560, placement: "above", label: "Grade 2" },
    { min: 561, max: 800, placement: "above", label: "Grade 3+" },
  ],
  1: [
    { min: 100, max: 346, placement: "3+ below", label: "Emerging K" },
    { min: 347, max: 433, placement: "2 below", label: "Grade K" },
    { min: 434, max: 457, placement: "early on", label: "Grade 1" },
    { min: 458, max: 479, placement: "mid on", label: "Grade 1" },
    { min: 480, max: 536, placement: "late on", label: "Grade 1" },
    { min: 537, max: 560, placement: "above", label: "Grade 2" },
    { min: 561, max: 602, placement: "above", label: "Grade 3" },
    { min: 603, max: 800, placement: "above", label: "Grade 4+" },
  ],
  2: [
    { min: 100, max: 418, placement: "3+ below", label: "Emerging K" },
    { min: 419, max: 488, placement: "2 below", label: "Grade K" },
    { min: 489, max: 512, placement: "early on", label: "Grade 2" },
    { min: 513, max: 536, placement: "mid on", label: "Grade 2" },
    { min: 537, max: 560, placement: "late on", label: "Grade 2" },
    { min: 561, max: 602, placement: "above", label: "Grade 3" },
    { min: 603, max: 629, placement: "above", label: "Grade 4" },
    { min: 630, max: 800, placement: "above", label: "Grade 5+" },
  ],
  3: [
    { min: 100, max: 418, placement: "3+ below", label: "Emerging K" },
    { min: 419, max: 473, placement: "2 below", label: "Grade 1" },
    { min: 474, max: 510, placement: "1 below", label: "Grade 2" },
    { min: 511, max: 544, placement: "early on", label: "Grade 3" },
    { min: 545, max: 560, placement: "mid on", label: "Grade 3" },
    { min: 561, max: 602, placement: "late on", label: "Grade 3" },
    { min: 603, max: 629, placement: "above", label: "Grade 4" },
    { min: 630, max: 640, placement: "above", label: "Grade 5" },
    { min: 641, max: 800, placement: "above", label: "Grade 6+" },
  ],
  4: [
    { min: 100, max: 418, placement: "3+ below", label: "Emerging K" },
    { min: 419, max: 473, placement: "3+ below", label: "Grade 1" },
    { min: 474, max: 495, placement: "2 below", label: "Grade 2" },
    { min: 496, max: 556, placement: "1 below", label: "Grade 3" },
    { min: 557, max: 578, placement: "early on", label: "Grade 4" },
    { min: 579, max: 602, placement: "mid on", label: "Grade 4" },
    { min: 603, max: 629, placement: "late on", label: "Grade 4" },
    { min: 630, max: 640, placement: "above", label: "Grade 5" },
    { min: 641, max: 653, placement: "above", label: "Grade 6" },
    { min: 654, max: 800, placement: "above", label: "Grade 7+" },
  ],
  5: [
    { min: 100, max: 418, placement: "3+ below", label: "Emerging K" },
    { min: 419, max: 473, placement: "3+ below", label: "Grade 1" },
    { min: 474, max: 495, placement: "2 below", label: "Grade 2" },
    { min: 496, max: 541, placement: "2 below", label: "Grade 3" },
    { min: 542, max: 580, placement: "1 below", label: "Grade 4" },
    { min: 581, max: 608, placement: "early on", label: "Grade 5" },
    { min: 609, max: 629, placement: "mid on", label: "Grade 5" },
    { min: 630, max: 640, placement: "late on", label: "Grade 5" },
    { min: 641, max: 653, placement: "above", label: "Grade 6" },
    { min: 654, max: 669, placement: "above", label: "Grade 7" },
    { min: 670, max: 800, placement: "above", label: "Grade 8+" },
  ],
};

export function getPlacement(subject, grade, score) {
  const table = subject === 'math' ? MATH_PLACEMENT : READING_PLACEMENT;
  const gradeKey = grade === 0 ? 'K' : String(grade);
  const ranges = table[gradeKey];
  if (!ranges) return { placement: "unknown", label: "N/A" };
  
  for (const range of ranges) {
    if (score >= range.min && score <= range.max) {
      return range;
    }
  }
  return { placement: "unknown", label: "N/A" };
}

export function getPlacementColor(placement) {
  switch (placement) {
    case "above":
    case "late on":
    case "mid on":
      return { bg: "bg-green-100", text: "text-green-800", border: "border-green-300" };
    case "early on":
      return { bg: "bg-yellow-100", text: "text-yellow-800", border: "border-yellow-300" };
    case "1 below":
      return { bg: "bg-orange-100", text: "text-orange-800", border: "border-orange-300" };
    case "2 below":
      return { bg: "bg-red-100", text: "text-red-800", border: "border-red-300" };
    case "3+ below":
      return { bg: "bg-red-200", text: "text-red-900", border: "border-red-400" };
    default:
      return { bg: "bg-gray-100", text: "text-gray-800", border: "border-gray-300" };
  }
}

export function getPlacementLabel(placement) {
  switch (placement) {
    case "above": return "Above Grade Level";
    case "late on": return "Late On Grade Level";
    case "mid on": return "Mid On Grade Level";
    case "early on": return "Early On Grade Level";
    case "1 below": return "One Grade Level Below";
    case "2 below": return "Two Grade Levels Below";
    case "3+ below": return "Three or More Grade Levels Below";
    default: return "Unknown";
  }
}
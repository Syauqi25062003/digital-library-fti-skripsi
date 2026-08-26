/**
 * Menghitung Dot Product antara dua vektor TF-IDF
 * Rumus:
 * A.B = Σ(Ai × Bi)
 */
export function calculateDotProduct(vectorA, vectorB) {
  let dotProduct = 0;

  const words = new Set([
    ...Object.keys(vectorA),
    ...Object.keys(vectorB),
  ]);

  words.forEach((word) => {
    const valueA = vectorA[word] || 0;
    const valueB = vectorB[word] || 0;

    dotProduct += valueA * valueB;
  });

  return dotProduct;
}

/**
 * Menghitung Magnitude (panjang vektor)
 * Rumus:
 * ||A|| = √Σ(A²)
 */
export function calculateMagnitude(vector) {
  let sum = 0;

  Object.values(vector).forEach((value) => {
    sum += value * value;
  });

  return Math.sqrt(sum);
}

/**
 * Menghitung Cosine Similarity
 * Rumus:
 * Cos(A,B) = (A.B) / (||A|| × ||B||)
 */
export function calculateCosineSimilarity(vectorA, vectorB) {
  const dotProduct = calculateDotProduct(vectorA, vectorB);

  const magnitudeA = calculateMagnitude(vectorA);
  const magnitudeB = calculateMagnitude(vectorB);

  if (magnitudeA === 0 || magnitudeB === 0) {
    return 0;
  }

  return dotProduct / (magnitudeA * magnitudeB);
}
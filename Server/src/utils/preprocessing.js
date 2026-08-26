// Daftar stopword sederhana Bahasa Indonesia
const stopwords = [
  "dan",
  "di",
  "ke",
  "dari",
  "yang",
  "untuk",
  "dengan",
  "pada",
  "atau",
  "dalam",
  "sebagai",
  "adalah",
  "oleh",
  "terhadap",
  "berbasis",
  "studi",
  "analisis",
];

// Fungsi preprocessing
export function preprocessText(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter((word) => word.length > 1)
    .filter((word) => !stopwords.includes(word));
}
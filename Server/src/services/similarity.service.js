import Document, { STATUS } from "../models/Document.js";

import { preprocessText } from "../utils/preprocessing.js";

import {
  calculateTF,
  calculateDF,
  calculateIDF,
  calculateTFIDF,
} from "../utils/tfidf.js";

import { calculateCosineSimilarity } from "../utils/cosine.js";

export async function checkSimilarity(inputTitle) {
const documents = await Document.find(
    { status: STATUS.DITERIMA },
    "_id judul"
);
  if (documents.length === 0) {
    return [];
  }
  const inputTokens = preprocessText(inputTitle);
  const documentTokens = documents.map((doc) =>
    preprocessText(doc.judul)
  );
  const allDocuments = [
    inputTokens,
    ...documentTokens,
  ];
  const df = calculateDF(allDocuments);
  const idf = calculateIDF(df, allDocuments.length);
  const inputTF = calculateTF(inputTokens);
  const inputVector = calculateTFIDF(inputTF, idf);
  const results = [];
  for (let i = 0; i < documents.length; i++) {
    const tf = calculateTF(documentTokens[i]);
    const documentVector = calculateTFIDF(tf, idf);
    const similarity = calculateCosineSimilarity(
      inputVector,
      documentVector
    );
    if (similarity > 0) {
    results.push({
      documentId: documents[i]._id,
      title: documents[i].judul,
      similarity: Number(
        similarity.toFixed(4)
      ),
    });
    }
  }
  results.sort(
    (a, b) => b.similarity - a.similarity
  );
  results.forEach((item, index) => {
    item.rank = index + 1;
  });
  return results.slice(0, 5);
}
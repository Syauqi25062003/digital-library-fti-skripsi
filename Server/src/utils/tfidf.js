/**
 * Menghitung Term Frequency (TF)
 * Menghasilkan jumlah kemunculan setiap kata dalam satu dokumen
 */
export function calculateTF(tokens) {
    const tf = {};

    tokens.forEach(word => {
        tf[word]=(tf[word]||0)+1;
    });

    const totalWords=tokens.length;

    Object.keys(tf).forEach(word=>{
        tf[word]=tf[word]/totalWords;
    });

    return tf;
}

/**
 * Menghitung Document Frequency (DF)
 * Menghasilkan jumlah dokumen yang mengandung setiap kata
 */
export function calculateDF(documents) {
  const df = {};

  documents.forEach((tokens) => {
    const uniqueWords = new Set(tokens);

    uniqueWords.forEach((word) => {
      df[word] = (df[word] || 0) + 1;
    });
  });

  return df;
}

/**
 * Menghitung Inverse Document Frequency (IDF)
 */
export function calculateIDF(df, totalDocuments) {
  const idf = {};

  Object.keys(df).forEach((word) => {
    idf[word] = Math.log(totalDocuments / df[word]);
  });

  return idf;
}

/**
 * Menghitung TF-IDF
 */
export function calculateTFIDF(tf, idf) {
  const tfidf = {};

  Object.keys(tf).forEach((word) => {
    tfidf[word] = tf[word] * (idf[word] || 0);
  });

  return tfidf;
}
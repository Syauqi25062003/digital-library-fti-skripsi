import { api } from "./http";


export async function apiDeleteHistory(id){

    const {data}=await api.delete(

        `/similarity/history/${id}`

    );

    return data;

}
/**
 * Mengecek kemiripan judul skripsi
 */
export async function apiCheckSimilarity(title) {

  const { data } = await api.post("/similarity/check", {
    title,
  });

  return data;
}

/**
 * Mengambil riwayat similarity
 */
export async function apiSimilarityHistory() {

  const { data } = await api.get("/similarity/history");

  return data;
}
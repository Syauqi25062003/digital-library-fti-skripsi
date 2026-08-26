import { useState } from "react";
import { Search, FileText } from "lucide-react";
import { apiCheckSimilarity } from "../../api/similarity";

export default function Similarity() {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const [results, setResults] = useState([]);
  const [inputTitle, setInputTitle] = useState("");
  const [totalDocuments, setTotalDocuments] = useState(0);

  const [error, setError] = useState("");

  async function handleCheck() {
    if (!title.trim()) {
      setError("Judul skripsi wajib diisi.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      setResults([]);
      setInputTitle("");
      setTotalDocuments(0);

      const data = await apiCheckSimilarity(title);

      setInputTitle(data.similarity.inputTitle);
      setResults(data.similarity.topMatches);
      setTotalDocuments(data.similarity.totalDocuments || 0);

    } catch (err) {
      setError(err.userMessage);
    } finally {
      setLoading(false);
    }
  }

function getBadge(similarity) {
  const percent = similarity * 100;

  if (percent >= 80) {
    return (
      <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
        Tinggi
      </span>
    );
  }

  if (percent >= 40) {
    return (
      <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-semibold">
        Sedang
      </span>
    );
  }

  return (
    <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-semibold">
      Rendah
    </span>
  );
}

  return (
    <div className="max-w-8xl mx-auto space-y-8">

      {/* Header */}

      <div className="bg-green-700 to-green-600 rounded-2xl p-6 text-white shadow-lg">

        <h1 className="text-3xl font-bold">
          Cek Similarity Judul Skripsi
        </h1>

        <p className="mt-3 text-green-100 max-w-3xl leading-relaxed">
          Masukkan judul skripsi untuk mengetahui tingkat kemiripannya
          dengan dokumen yang tersedia pada Digital Library FTI.
        </p>

      </div>

      {/* Form */}

      <div className="bg-white rounded-2xl shadow border border-gray-200 p-6">

        <div className="flex items-center gap-2 mb-4">


          <h2 className="text-lg font-semibold text-gray-800">
            Pencarian Similarity
          </h2>

        </div>

        <textarea
          rows={5}
          placeholder="Masukkan judul skripsi..."
          className="w-full border border-gray-300 rounded-xl p-4 resize-none focus:outline-none focus:ring-2 focus:ring-green-600"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div className="mt-5 flex justify-end">

          <button
            onClick={handleCheck}
            disabled={loading}
            className={`px-8 py-3 rounded-xl font-semibold text-white transition

            ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-700 hover:bg-green-800"
            }`}
          >
            {loading ? "Menghitung..." : "Cek Similarity"}
          </button>

        </div>

      </div>

      {/* Error */}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
          {error}
        </div>
      )}

      {/* Informasi Judul */}

      {inputTitle && (
        <div className="bg-white rounded-2xl shadow border border-gray-200 p-6">

          <div className="flex items-center gap-2 mb-4">

            <FileText
              size={22}
              className="text-green-700"
            />

            <h2 className="text-lg font-semibold">
              Informasi Pengecekan
            </h2>

          </div>

          <p className="text-sm text-gray-500 mb-2">
            Judul yang Dicek
          </p>

          <div className="bg-gray-50 border rounded-xl p-4 font-medium text-gray-800">
            {inputTitle}
          </div>

        </div>
      )}

      {/* Tidak Ada Hasil */}

      {!loading &&
        inputTitle &&
        results.length === 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-8 text-center">

            <h3 className="font-semibold text-lg text-yellow-700">
              Tidak Ditemukan Kemiripan
            </h3>

            <p className="text-gray-500 mt-2">
              Sistem tidak menemukan judul yang memiliki tingkat kemiripan.
            </p>

          </div>
        )}

      {/* Hasil */}

      {results.length > 0 && (

        <div className="bg-white rounded-2xl shadow border border-gray-200 overflow-hidden">

          <div className="px-6 py-5 border-b">

            <h2 className="text-xl font-bold text-gray-800">
              Hasil Similarity
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Menampilkan 5 judul dengan tingkat kemiripan tertinggi.
            </p>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-green-700 text-white">

                <tr>

                  <th className="py-4 px-4 text-center w-20">
                    No
                  </th>

                  <th className="py-4 px-4 text-left">
                    Judul Skripsi
                  </th>

                  <th className="py-4 px-4 text-center w-40">
                    Similarity
                  </th>

                  <th className="py-4 px-4 text-center w-52">
                    Kategori
                  </th>

                </tr>

              </thead>

              <tbody>

                {results.map((item, index) => (

                  <tr
                    key={item.documentId || index}
                    className="border-b hover:bg-green-100 transition"
                  >

                    <td className="text-center py-4 font-medium">
                      {index + 1}
                    </td>

                    <td className="py-4 px-4 text-gray-700">
                      {item.title}
                    </td>

                    <td className="text-center font-bold text-green-700">
                      {(item.similarity * 100).toFixed(2)}%
                    </td>

                    <td className="text-center">
                      {getBadge(item.similarity)}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      )}

    </div>
  );
}
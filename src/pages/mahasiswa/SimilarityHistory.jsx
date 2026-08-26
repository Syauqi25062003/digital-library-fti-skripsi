import { useEffect, useState } from "react";
import {
  History,
  Trash2,
  CalendarDays,
  FileSearch,
} from "lucide-react";
import {

apiSimilarityHistory,

apiDeleteHistory

} from "../../api/similarity";

export default function SimilarityHistory() {
  
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadHistory();
  }, []);

async function loadHistory() {
  try {
    const data = await apiSimilarityHistory();

    setHistory(data.histories || []);
  } catch (err) {
    setError(err.userMessage);
  } finally {
    setLoading(false);
  }
}

  async function handleDelete(id){

    const confirmDelete=window.confirm(

        "Yakin ingin menghapus riwayat ini?"

    );

    if(!confirmDelete) return;

    try{

        await apiDeleteHistory(id);

        setHistory(

            history.filter(item=>item._id!==id)

        );

    }catch(err){

        alert(err.userMessage);

    }

}

function getBadge(percent) {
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

      {/* HEADER */}

      <div className="bg-green-700 to-green-600 rounded-2xl shadow-lg p-8">

        <div className="flex items-center gap-4">

          <div>

            <h1 className="text-3xl font-bold text-white">

              Riwayat Similarity Judul Skripsi

            </h1>

            <p className="text-green-100 mt-2">

              Seluruh riwayat pengecekan similarity judul skripsi yang pernah Anda lakukan.

            </p>

          </div>

        </div>

      </div>

      {/* ACTION */}


      {/* LOADING */}

      {loading && (

        <div className="bg-white rounded-xl shadow p-10 text-center">

          Memuat riwayat...

        </div>

      )}

      {/* ERROR */}

      {error && (

        <div className="bg-red-100 border border-red-200 text-red-700 rounded-xl p-5">

          {error}

        </div>

      )}

      {/* EMPTY */}

      {!loading && history.length === 0 && (

        <div className="bg-white rounded-2xl shadow border p-12 text-center">

          <FileSearch
            size={60}
            className="mx-auto text-gray-400"
          />

          <h2 className="mt-5 text-xl font-bold text-gray-700">

            Belum Ada Riwayat

          </h2>

          <p className="text-gray-500 mt-2">

            Riwayat pengecekan similarity akan muncul setelah Anda melakukan pengecekan judul skripsi.

          </p>

        </div>

      )}

      {/* LIST */}

      {history.map((item) => (

        <div
          key={item._id}
          className="bg-white rounded-2xl shadow border border-gray-200 overflow-hidden"
        >

          {/* HEADER CARD */}

          <div className="border-b bg-gray-50 px-6 py-5">

            <div className="flex justify-between items-start">

              <div>

                <p className="text-sm text-gray-500">

                  Judul yang Dicek

                </p>

                <h2 className="font-semibold text-lg text-gray-800 mt-2">

                  {item.inputTitle}

                </h2>

              </div>

              <div className="flex items-center gap-2 text-gray-500 text-sm">

                <CalendarDays size={16} />

                {new Date(item.checkedAt).toLocaleString("id-ID")}

              </div>

            </div>

          </div>

          {/* TABLE */}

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

                {item.topMatches.map((doc, i) => (

                  <tr
                    key={i}
                    className="border-b hover:bg-green-100 transition"
                  >

                    <td className="text-center py-4">

                      {i + 1}

                    </td>

                    <td className="py-4 px-4">

                      {doc.title}

                    </td>

                    <td className="text-center font-bold text-green-700">
                    {(doc.similarity * 100).toFixed(2)}%
                   </td>

                   <td className="text-center">
                    {getBadge(doc.similarity * 100)}
                  </td>

                  </tr>

                ))}

              </tbody>

            </table>

            </div>

            {/* Tombol Hapus */}

            <div className="border-t bg-gray-50 px-6 py-4 flex justify-end">

              <button
                onClick={() => handleDelete(item._id)}
                className="flex items-center gap-2
                          bg-red-600
                          hover:bg-red-700
                          text-white
                          px-4
                          py-2
                          rounded-lg
                          transition"
              >

                <Trash2 size={18} />

                Hapus Riwayat

              </button>

            </div>

            </div>

            ))}

    </div>
  );
}
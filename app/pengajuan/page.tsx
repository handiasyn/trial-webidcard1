export default function PengajuanPage() {
  return (
    <div
      className="relative min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/bg.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/85"></div>

      <div className="relative p-16">
        {/* Title */}
        <h1 className="text-4xl font-bold mb-4">
          Metode Pengajuan ID Card :
        </h1>

        <p className="text-gray-700 mb-10 max-w-2xl">
          Pengajuan ID Card dapat dilakukan melalui dua metode yang tersedia.
          Pastikan Anda memilih metode yang sesuai untuk menghindari
          keterlambatan proses.
        </p>

        {/* CARD 1 */}
        <div className="flex mb-8 shadow-lg">
          {/* Icon Side */}
          <div className="bg-red-500 w-64 flex items-center justify-center">
            <img
              src="/building-icon.png"
              alt="Loket"
              className="w-24"
            />
          </div>

          {/* Content Side */}
          <div className="bg-gray-100 p-8 flex-1">
            <h2 className="font-bold mb-3">
              Pengajuan melalui Loket (Google Form):
            </h2>

            <ul className="list-disc ml-5 space-y-2 text-gray-700">
              <li>
                Diperuntukkan bagi karyawan yang melakukan pengajuan secara
                langsung di Loket Pembuatan ID Card Human Capital (Gedung B Lt.
                1 – Balaraja).
              </li>
              <li>
                Pengambilan ID Card dilakukan secara langsung oleh yang
                bersangkutan dan tidak dapat diwakilkan.
              </li>
            </ul>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="flex shadow-lg">
          {/* Icon Side */}
          <div className="bg-red-500 w-64 flex items-center justify-center">
            <img
              src="/support-icon.png"
              alt="LGES"
              className="w-24"
            />
          </div>

          {/* Content Side */}
          <div className="bg-gray-100 p-8 flex-1">
            <h2 className="font-bold mb-3">
              Pengajuan melalui LGES :
            </h2>

            <ul className="list-disc ml-5 space-y-2 text-gray-700">
              <li>
                Digunakan untuk pengajuan ID Card karyawan di luar layanan
                loket Human Capital.
              </li>
              <li>
                ID Card akan dikirimkan ke station masing-masing dan dapat
                diambil melalui Admintek di station terkait.
              </li>
              <li>
                Proses pengiriman ID Card memerlukan waktu ±7 hari kerja sejak
                tanggal pengajuan.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
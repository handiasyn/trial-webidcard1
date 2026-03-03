export default function Home() {
  return (
    <div className="relative min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('https://i.ibb.co.com/hF3pMZrC/Robertas1-scaled.png')" }}
    >

      {/* Overlay */}
      <div className="absolute inset-0 bg-white/80"></div>

      {/* Content */}
      <div className="relative p-16 max-w-4xl">
        <h1 className="text-5xl font-bold mb-4 text-black">
          ID Card Management System
        </h1>

        <p className="text-gray-700 mb-8">
          Request, tracking, and manage your employee ID Card in one centralized platform.
        </p>

        {/* Notice Box */}
        <div className="bg-white border-2 border-gray-900 rounded-xl shadow-lg p-6 max-w-2xl">
          <p className="text-red-600 font-bold mb-2">
            Important Notice:
          </p>

          <p className="text-sm mb-3">
            Terhitung mulai 1 Februari 2026, seluruh akses ke area Gedung Perkantoran
            Balaraja diwajibkan menggunakan ID Card (RFID).
          </p>

          <p className="text-sm">
            Seluruh karyawan diharapkan telah melakukan penggantian atau aktivasi
            ID Card RFID guna memastikan kelancaran akses masuk.
          </p>

          <div className="mt-4 font-semibold">
            Regards,<br />
            Human Capital ID Card
          </div>
        </div>
      </div>
    </div>
  );
}
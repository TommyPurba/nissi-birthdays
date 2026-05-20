import React, { useState } from "react";

const BirthdayWebsite = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-pink-50 flex flex-col items-center justify-center p-6 font-sans">
      {/* Hero Section */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-6xl font-bold text-pink-600 mb-4 animate-bounce">
          Selamat Ulang Tahun, Ester Hasianku! ❤️
        </h1>
        <p className="text-lg md:text-xl text-gray-700 italic">
          Hari yang paling spesial untuk perempuan yang paling aku sayang.
        </p>
      </div>

      {/* Tombol Interaktif */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-pink-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-pink-600 hover:scale-105 transition-all duration-300 flex items-center gap-2"
      >
        {isOpen ? "Tutup Suratnya 💌" : "Aku Punya Sesuatu Buat Kamu 💌"}
      </button>

      {/* Pesan Rahasia yang Romantis */}
      {isOpen && (
        <div className="mt-8 bg-white p-8 rounded-2xl shadow-xl max-w-2xl text-center border-t-4 border-pink-400">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Untuk Ester, Hasianku tercinta,
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4 text-lg">
            Selamat ulang tahun, sayang! Lewat pesan sederhana ini, aku cuma mau
            kamu tahu betapa bersyukurnya aku memilikimu di hidupku. Kamu bukan
            sekadar pasanganku, tapi juga alasan di balik senyumku setiap hari.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4 text-lg">
            Terima kasih sudah selalu ada dengan cinta, kesabaran, dan
            dukunganmu yang luar biasa. Terima kasih sudah menerimaku dan
            menjadi tempat yang paling nyaman untukku berbagi cerita.
          </p>
          <p className="text-gray-600 leading-relaxed text-lg font-medium text-pink-500">
            Semoga di usiamu yang baru ini, Tuhan selalu menjagamu, melancarkan
            semua impianmu, dan memberimu kebahagiaan yang berlimpah. Mari terus
            bertumbuh bersama dan menciptakan lebih banyak kenangan indah ke
            depannya.
            <br />
            <br />I love you so much! 💕
          </p>
        </div>
      )}
    </div>
  );
};

export default BirthdayWebsite;

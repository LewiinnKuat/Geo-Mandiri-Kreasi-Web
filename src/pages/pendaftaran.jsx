import React, { useState } from "react";

function Pendaftar() {
  const [formData, setFormData] = useState({
    namaLengkap: "",
    email: "",
    noTelepon: "",
    pilihanTraining: "",
    lokasiTraining: "Blended/Jakarta/Riau",
    catatanTambahan: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Data Pendaftaran Dikirim:", formData);
    alert(
      `Terima kasih ${formData.namaLengkap}, pendaftaran Anda telah diterima!`,
    );
  };

  return (
    <section
      className="pendaftaran-section"
      style={{
        padding: "60px 20px",
        background: "#ffffff",
        minHeight: "100vh",
      }}
    >
      <div
        className="pendaftaran-container"
        style={{
          background: "#dfe6a7",
          padding: "40px 30px",
          borderRadius: "8px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
          maxWidth: "600px",
          margin: "0 auto",
        }}
      >
        <h2
          style={{ textAlign: "center", marginBottom: "10px", color: "#333" }}
        >
          Formulir Pendaftaran Pelatihan
        </h2>
        <p
          style={{
            textAlign: "center",
            marginBottom: "30px",
            color: "#666",
            fontSize: "14px",
          }}
        >
          Silakan isi data di bawah ini dengan lengkap untuk mengikuti pelatihan
          K3.
        </p>

        <form onSubmit={handleSubmit} className="form-pendaftaran">
          {/* Input Nama Lengkap */}
          <div style={{ marginBottom: "20px" }}>
            <label
              htmlFor="namaLengkap"
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "bold",
                color: "#333",
                textAlign: "center",
              }}
            >
              Nama Lengkap
            </label>
            <input
              type="text"
              id="namaLengkap"
              name="namaLengkap"
              value={formData.namaLengkap}
              onChange={handleChange}
              required
              placeholder="Masukkan nama lengkap sesuai identitas"
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                boxSizing: "border-box",
                background: "#ffffff",
                color: "#333333",
              }}
            />
          </div>

          {/* Input Email */}
          <div style={{ marginBottom: "20px" }}>
            <label
              htmlFor="email"
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "bold",
                color: "#333",
                textAlign: "center",
              }}
            >
              Alamat Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="contoh@email.com"
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                boxSizing: "border-box",
                background: "#ffffff",
                color: "#333333",
              }}
            />
          </div>

          {/* Input Nomor Telepon / WhatsApp */}
          <div style={{ marginBottom: "20px" }}>
            <label
              htmlFor="noTelepon"
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "bold",
                color: "#333",
                textAlign: "center",
              }}
            >
              No. Telepon / WhatsApp
            </label>
            <input
              type="tel"
              id="noTelepon"
              name="noTelepon"
              value={formData.noTelepon}
              onChange={handleChange}
              required
              placeholder="Contoh: 081234567890"
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                boxSizing: "border-box",
                background: "#ffffff",
                color: "#333333",
              }}
            />
          </div>

          {/* Dropdown Pilihan Training (Disesuaikan dengan 31 Data dari jadwal.jsx) */}
          <div style={{ marginBottom: "20px" }}>
            <label
              htmlFor="pilihanTraining"
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "bold",
                color: "#333",
                textAlign: "center",
              }}
            >
              Pilih Program Pelatihan
            </label>
            <select
              id="pilihanTraining"
              name="pilihanTraining"
              value={formData.pilihanTraining}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                boxSizing: "border-box",
                background: "#ffffff",
                color: "#333333",
              }}
            >
              <option
                value=""
                disabled
                style={{ color: "#999999", background: "#ffffff" }}
              >
                -- Pilih Pelatihan --
              </option>
              <option
                value="Ahli K3 Listrik"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Ahli K3 Listrik
              </option>
              <option
                value="Teknisi K3 Listrik"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Teknisi K3 Listrik
              </option>
              <option
                value="Ahli K3 Pesawat Angkat Angkut"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Ahli K3 Pesawat Angkat Angkut
              </option>
              <option
                value="Ahli K3 Kimia"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Ahli K3 Kimia
              </option>
              <option
                value="Petugas K3 Kimia"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Petugas K3 Kimia
              </option>
              <option
                value="Internal Auditor SMK3"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Internal Auditor SMK3
              </option>
              <option
                value="Operator Overhead Crane Kelas III"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Operator Overhead Crane Kelas III
              </option>
              <option
                value="Alat Berat (Loader, Dump Truck, Excavator)"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Alat Berat (Loader, Dump Truck, Excavator)
              </option>
              <option
                value="Operator Forklift Kelas II"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Operator Forklift Kelas II
              </option>
              <option
                value="Rigger / Juru Ikat Kelas II"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Rigger / Juru Ikat Kelas II
              </option>
              <option
                value="Scaffolder / Penanggung Jawab Perancah"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Scaffolder / Penanggung Jawab Perancah
              </option>
              <option
                value="Operator Gondola"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Operator Gondola
              </option>
              <option
                value="Operator Passenger Hoist"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Operator Passenger Hoist
              </option>
              <option
                value="Operator Crane Kelas II"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Operator Crane Kelas II
              </option>
              <option
                value="Operator Crane Kelas I"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Operator Crane Kelas I
              </option>
              <option
                value="Operator Forklift Kelas I"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Operator Forklift Kelas I
              </option>
              <option
                value="Ahli K3 Utama Lingkungan Kerja (Muda/Madya)"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Ahli K3 Utama Lingkungan Kerja (Muda/Madya)
              </option>
              <option
                value="Higiene Industri Muda (HIMU) / Madya (HIMA)"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Higiene Industri Muda (HIMU) / Madya (HIMA)
              </option>
              <option
                value="Petugas Utama Ruang Terbatas (Confined Space)"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Petugas Utama Ruang Terbatas (Confined Space)
              </option>
              <option
                value="Petugas Madya Ruang Terbatas (Confined Space)"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Petugas Madya Ruang Terbatas (Confined Space)
              </option>
              <option
                value="Petugas K3 Penyelamat Ruang Terbatas"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Petugas K3 Penyelamat Ruang Terbatas
              </option>
              <option
                value="Tenaga Kerja Bangunan Tinggi (TKBT) Tingkat II"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Tenaga Kerja Bangunan Tinggi (TKBT) Tingkat II
              </option>
              <option
                value="Tenaga Kerja Pada Ketinggian (TKPK) Tingkat I"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Tenaga Kerja Pada Ketinggian (TKPK) Tingkat I
              </option>
              <option
                value="Petugas P3K di Tempat Kerja"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Petugas P3K di Tempat Kerja
              </option>
              <option
                value="K3 Rumah Sakit"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                K3 Rumah Sakit
              </option>
              <option
                value="Teknisi K3 Bejana Tekan dan Tangki Timbun"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Teknisi K3 Bejana Tekan dan Tangki Timbun
              </option>
              <option
                value="Operator K3 Motor Diesel / Genset"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Operator K3 Motor Diesel / Genset
              </option>
              <option
                value="Operator Mesin Produksi & Perkakas"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Operator Mesin Produksi & Perkakas
              </option>
              <option
                value="Operator Gondola"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Operator Gondola
              </option>
              <option
                value="Juru Ikat"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Juru Ikat
              </option>
              <option
                value="Juru Las SMAW/GTAW/GMAW"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Juru Las SMAW/GTAW/GMAW
              </option>
            </select>
          </div>

          {/* Dropdown Pilihan Lokasi */}
          <div style={{ marginBottom: "20px" }}>
            <label
              htmlFor="lokasiTraining"
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "bold",
                color: "#333",
                textAlign: "center",
              }}
            >
              Lokasi Pelaksanaan
            </label>
            <select
              id="lokasiTraining"
              name="lokasiTraining"
              value={formData.lokasiTraining}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                boxSizing: "border-box",
                background: "#ffffff",
                color: "#333333",
              }}
            >
              <option
                value="Blended/Jakarta/Riau"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Blended / Jakarta / Riau
              </option>
              <option
                value="Jakarta/Riau"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Jakarta / Riau
              </option>
              <option
                value="Online"
                style={{ color: "#333333", background: "#ffffff" }}
              >
                Full Online
              </option>
            </select>
          </div>

          {/* Catatan Tambahan */}
          <div style={{ marginBottom: "30px" }}>
            <label
              htmlFor="catatanTambahan"
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "bold",
                color: "#333",
                textAlign: "center",
              }}
            >
              Catatan / Pesan Tambahan
            </label>
            <textarea
              id="catatanTambahan"
              name="catatanTambahan"
              value={formData.catatanTambahan}
              onChange={handleChange}
              rows="4"
              placeholder="Tuliskan jika ada instruksi khusus atau nama perusahaan (opsional)"
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                boxSizing: "border-box",
                resize: "vertical",
                background: "#ffffff",
                color: "#333333",
              }}
            ></textarea>
          </div>

          {/* Tombol Submit */}
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              background: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              fontWeight: "bold",
              fontSize: "16px",
              cursor: "pointer",
              transition: "background 0.2s",
            }}
            onMouseOver={(e) => (e.target.style.background = "#0056b3")}
            onMouseOut={(e) => (e.target.style.background = "#007bff")}
          >
            Daftar Sekarang
          </button>
        </form>
      </div>
    </section>
  );
}

export default Pendaftar;

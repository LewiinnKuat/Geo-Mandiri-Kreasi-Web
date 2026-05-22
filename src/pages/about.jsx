import aboutImg from "../assets/meeting.png";

function AboutSection() {
  return (
    <section className="about-section">
      <div className="about-container">
        {/* KOLOM KIRI: TEKS & INFO */}
        <div className="about-text-side">
          <h2 className="about-title">Tentang Geo Mandiri Kreasi</h2>

          <div className="about-content">
            <p>
              PT.GEO MANDIRI bergerak dibidang Riksa Uji dan Jasa Inspeksi di
              Indonesia yang berkerja sama dengan dengan kemerntrian Tenaga
              kerja (KEMNAKER-RI).
            </p>
            <p>
              Sejak awal pendiriannya, PT Geo Mandiri Kreasi mampu Mengembang
              tugas yang diberikan dengan baik. Tumbuh dan Berkembang, seiring
              dengan perkembangan kebutuhan dunia usaha yang tentunya dibidang
              Riksa uji dan Jasa Inspeksi.
            </p>
            <p>
              Berbekal dari kematangan pengalaman professional dalam bidang
              perencanaan, studi, pengukuran, pengawasan dan manejemen, serta
              motivasi yang kuat untuk turut berperan serta dalam Pembangunan
              Nasional. Kami terpanggil untuk melibatkan diri dalam proses
              pembangunan itu yang diwujudkan dalam suatu wadah berbentuk
              Perusahaan Jasa Konsultan.
            </p>
            <p>
              Dalam era Otonomi Daerah dan Millenium ketiga, serta semakin
              kompleksnya permasalahan pelayanan jasa konsultansi, mengharuskan
              kami menggabungkan berbagai keahlian dan disiplin ilmu/profesi
              yang dimiliki untuk dapat memberikan pelayanan jasa konsultansi
              yang maksimal. Atas dasar itu, kami PT. GEO MANDIRI KREASI
              Management Consultant, Training Centre & Event Management yang
              terdiri dari gabungan intelektual yang professional pada disiplin
              masing-masing, akan sanggup memberikan jasa pelayanan konsultansi
              secara professional, objektif dalam lingkup pelayanan jasa
              konsultansi.
            </p>
          </div>

          {/* STATISTIK / IDENTITAS SINGKAT */}
          <div className="about-stats">
            <div className="stat-item">
              <h3>Professional</h3>
              <p>Konsultan Terpercaya</p>
            </div>
            <div className="stat-item">
              <h3>Safety First</h3>
              <p>Fokus Utama Kami</p>
            </div>
          </div>
        </div>

        <div className="about-image-side">
          <div className="image-card">
            <img
              src={aboutImg}
              alt="Dokumentasi Pelatihan Geo Mandiri Kreasi"
              className="about-img"
            />
          </div>
        </div>
      </div>

      {/* FLOATING WHATSAPP BUTTON
      <a 
        href="https://wa.me/6289526948875"
        className="whatsapp-floating-btn"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hubungi kami via WhatsApp"
      >
        <svg viewBox="0 0 32 32" className="whatsapp-icon" fill="currentColor">
          <path d="M16 2a13 13 0 0 0-11.23 19.55L3 29l7.71-2A13 13 0 1 0 16 2zm6.85 18.52c-.3.84-1.49 1.54-2.45 1.74-.65.13-1.5.24-4.36-.94A15.82 15.82 0 0 1 11 18.12a9.14 9.14 0 0 1-2.47-6.17 6.49 6.49 0 0 1 2-4.8c.24-.24.53-.36.83-.36h.63c.2 0 .46 0 .68.52l.94 2.27c.1.24.16.48 0 .8a3 3 0 0 1-.39.63l-.52.6c-.16.18-.34.37-.14.71a10.09 10.09 0 0 0 1.83 2.27 8.39 8.39 0 0 0 2.64 1.63c.34.16.55.14.75-.1s.84-1 1.07-1.33c.22-.33.45-.28.75-.16l2.39 1.12c.3.15.5.23.58.35.07.13.07.75-.23 1.59z"/>
        </svg>
      </a> */}
    </section>
  );
}

export default AboutSection;

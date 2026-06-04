import React from "react";
import { Link } from "react-router-dom";

function Program() {
  return (
    <section className="program-section">
      <div className="program-container">
        {/* BLOK TABEL 1: SKEMA AHLI K3 UMUM */}
        <div className="program-block">
          <h2 className="program-title">Bidang Keahlian K3 Umum</h2>
          <div className="table-responsive">
            <table className="program-table">
              <thead>
                <tr>
                  <th style={{ width: "8%" }}>No</th>
                  <th>Nama Pelatihan</th>
                  <th>Biaya</th>
                  <th>Durasi</th>
                  <th>Instruktur</th>
                  <th style={{ width: "12%" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td className="text-bold">Ahli K3 Umum</td>
                  <td>Rp 8.500.000</td>
                  <td>12 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* BLOK TABEL 2: SKEMA AUDITOR SMK3 */}
        <div className="program-block">
          <h2 className="program-title">Bidang Sistim Manajemen K3 (SMK3)</h2>
          <div className="table-responsive">
            <table className="program-table">
              <thead>
                <tr>
                  <th style={{ width: "8%" }}>No</th>
                  <th>Nama Pelatihan</th>
                  <th>Biaya</th>
                  <th>Durasi</th>
                  <th>Instruktur</th>
                  <th style={{ width: "12%" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td className="text-bold">Auditor SMK3</td>
                  <td>Rp 8.000.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* Table 3 */}
        <div className="program-block">
          <h2 className="program-title">
            Bidang Ergonomi Lingkunan Kerja dan Bahan Berbahaya
          </h2>
          <div className="table-responsive">
            <table className="program-table">
              <thead>
                <tr>
                  <th style={{ width: "8%" }}>No</th>
                  <th>Nama Pelatihan</th>
                  <th>Biaya</th>
                  <th>Durasi</th>
                  <th>Instruktur</th>
                  <th style={{ width: "12%" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td className="text-bold">Ahli K3 Kimia</td>
                  <td>Rp 12.500.000</td>
                  <td>12 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>2</td>
                  <td className="text-bold">Petugas K3 Kimia</td>
                  <td>Rp 8.500.000</td>
                  <td>6 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>3</td>
                  <td className="text-bold">Ahli K3 Muda Lingkungan</td>
                  <td>Rp 12.000.000</td>
                  <td>7 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>4</td>
                  <td className="text-bold">Tehnisi Ruang Terbatas</td>
                  <td>Rp 8.500.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>5</td>
                  <td className="text-bold">Petugas K3 Penyelamat</td>
                  <td>Rp 7.500.000</td>
                  <td>3 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>6</td>
                  <td className="text-bold">Tehnisi K3 Deteksi Gas</td>
                  <td>Rp 7.500.000</td>
                  <td>3 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* Table 4 */}
        <div className="program-block">
          <h2 className="program-title">Bidang Pekerjaan Pada Ketinggian</h2>
          <div className="table-responsive">
            <table className="program-table">
              <thead>
                <tr>
                  <th style={{ width: "8%" }}>No</th>
                  <th>Nama Pelatihan</th>
                  <th>Biaya</th>
                  <th>Durasi</th>
                  <th>Instruktur</th>
                  <th style={{ width: "12%" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td className="text-bold">
                    Tenaga Kerja Bangunan Tingkat Tinggi 2
                  </td>
                  <td>Rp 7.500.000</td>
                  <td>3 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>2</td>
                  <td className="text-bold">Tenaga Kerja Pada Ketinggian 1</td>
                  <td>Rp 9.000.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>3</td>
                  <td className="text-bold">
                    Tenaga Kerja Pada Ketinggian Tingkat 2
                  </td>
                  <td>Rp 10.000.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* Table 5 */}
        <div className="program-block">
          <h2 className="program-title">Bidang Kesehatan Kerja</h2>
          <div className="table-responsive">
            <table className="program-table">
              <thead>
                <tr>
                  <th style={{ width: "8%" }}>No</th>
                  <th>Nama Pelatihan</th>
                  <th>Biaya</th>
                  <th>Durasi</th>
                  <th>Instruktur</th>
                  <th style={{ width: "12%" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td className="text-bold">Petugas P3K di Tempat Kerja</td>
                  <td>Rp 7.500.000</td>
                  <td>3 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>2</td>
                  <td className="text-bold">Hyperkes Untuk Paramedis</td>
                  <td>Rp 7.500.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>3</td>
                  <td className="text-bold">Hyperkes Untuk Dokter</td>
                  <td>Rp 8.500.000</td>
                  <td>6 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>4</td>
                  <td className="text-bold">K3 Rumah Sakit</td>
                  <td>Rp 6.500.000</td>
                  <td>4 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* Table 6 */}
        <div className="program-block">
          <h2 className="program-title">Bidang Listrik</h2>
          <div className="table-responsive">
            <table className="program-table">
              <thead>
                <tr>
                  <th style={{ width: "8%" }}>No</th>
                  <th>Nama Pelatihan</th>
                  <th>Biaya</th>
                  <th>Durasi</th>
                  <th>Instruktur</th>
                  <th style={{ width: "12%" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td className="text-bold">Ahli K3 Listrik</td>
                  <td>Rp 20.500.000</td>
                  <td>18 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>2</td>
                  <td className="text-bold">Tehnisi Listrik</td>
                  <td>Rp 8.500.000</td>
                  <td>7 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* Table 7 */}
        <div className="program-block">
          <h2 className="program-title">Bidang Elevator dan Eskalator</h2>
          <div className="table-responsive">
            <table className="program-table">
              <thead>
                <tr>
                  <th style={{ width: "8%" }}>No</th>
                  <th>Nama Pelatihan</th>
                  <th>Biaya</th>
                  <th>Durasi</th>
                  <th>Instruktur</th>
                  <th style={{ width: "12%" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td className="text-bold">Ahli K3 Elevator dan Eskalator</td>
                  <td>Rp 19.500.000</td>
                  <td>12 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>2</td>
                  <td className="text-bold">Tehnisi Elevator dan Eskalator</td>
                  <td>Rp 8.500.000</td>
                  <td>6 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>3</td>
                  <td className="text-bold">Operator Elevator dan Eskalator</td>
                  <td>Rp 8.500.000</td>
                  <td>6 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* Table 8 */}
        <div className="program-block">
          <h2 className="program-title">Bidang Penanggulangan Kebakaran</h2>
          <div className="table-responsive">
            <table className="program-table">
              <thead>
                <tr>
                  <th style={{ width: "8%" }}>No</th>
                  <th>Nama Pelatihan</th>
                  <th>Biaya</th>
                  <th>Durasi</th>
                  <th>Instruktur</th>
                  <th style={{ width: "12%" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td className="text-bold">
                    Ahli K3 Spesialis Kebakaran Tingkat A
                  </td>
                  <td>Rp 9.500.000</td>
                  <td>7 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>2</td>
                  <td className="text-bold">
                    Petugas (Koordinator) Kebakaran Tingkat B
                  </td>
                  <td>Rp 9.500.000</td>
                  <td>7 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>3</td>
                  <td className="text-bold">
                    Petugas (Regu) Kebakaran Tingkat C
                  </td>
                  <td>Rp 9.000.000</td>
                  <td>6 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>4</td>
                  <td className="text-bold">
                    Petugas (Peran) Kebakaran Tingkat D
                  </td>
                  <td>Rp 6.000.000</td>
                  <td>3 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Table 9 */}
        <div className="program-block">
          <h2 className="program-title">Bidang Kontruksi dan Bangunan</h2>
          <div className="table-responsive">
            <table className="program-table">
              <thead>
                <tr>
                  <th style={{ width: "8%" }}>No</th>
                  <th>Nama Pelatihan</th>
                  <th>Biaya</th>
                  <th>Durasi</th>
                  <th>Instruktur</th>
                  <th style={{ width: "12%" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td className="text-bold">Ahli K3 Madya Kontruksi</td>
                  <td>Rp 11.500.000</td>
                  <td>9 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>2</td>
                  <td className="text-bold">Ahli K3 Muda Kontruksi</td>
                  <td>Rp 9.000.000</td>
                  <td>7 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>3</td>
                  <td className="text-bold">Supervisi Perancah</td>
                  <td>Rp 8.500.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>4</td>
                  <td className="text-bold">Tehnisi Perancah</td>
                  <td>Rp 7.500.000</td>
                  <td>4 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* Table 10 */}
        <div className="program-block">
          <h2 className="program-title">
            Bidang Pesawat Angkat dan Pesawat Angkut
          </h2>
          <div className="table-responsive">
            <table className="program-table">
              <thead>
                <tr>
                  <th style={{ width: "8%" }}>No</th>
                  <th>Nama Pelatihan</th>
                  <th>Biaya</th>
                  <th>Durasi</th>
                  <th>Instruktur</th>
                  <th style={{ width: "12%" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td className="text-bold">
                    Ahli K3 Pesawat Angkat dan Pesawat Angkut
                  </td>
                  <td>Rp 34.000.000</td>
                  <td>25 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>2</td>
                  <td className="text-bold">
                    Tehnisi Pesawat Angkat dan Pesawat Angkut
                  </td>
                  <td>Rp12.100.000</td>
                  <td>9 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>3</td>
                  <td className="text-bold">Operator Overhead Crane Kelas 1</td>
                  <td>Rp 7.500.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>4</td>
                  <td className="text-bold">Operator Overhead Crane Kelas 2</td>
                  <td>Rp 6.500.000</td>
                  <td>4 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>5</td>
                  <td className="text-bold">Operator Overhead Crane Kelas 3</td>
                  <td>Rp 5.500.000</td>
                  <td>3 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>6</td>
                  <td className="text-bold">Operator Forklift Kelas 1</td>
                  <td>Rp 6.500.000</td>
                  <td>4 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>7</td>
                  <td className="text-bold">Operator Forklift Kelas 2</td>
                  <td>Rp 7.500.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>8</td>
                  <td className="text-bold">Operator Overhead Crane Kelas 2</td>
                  <td>Rp 6.500.000</td>
                  <td>4 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>9</td>
                  <td className="text-bold">Operator Overhead Crane Kelas 3</td>
                  <td>Rp 5.500.0000</td>
                  <td>3 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>10</td>
                  <td className="text-bold">Operator Forklift Kelas 1</td>
                  <td>Rp 6.500.000</td>
                  <td>4 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>11</td>
                  <td className="text-bold">Operator Forklift Kelas 2</td>
                  <td>Rp 5.500.000</td>
                  <td>3 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>12</td>
                  <td className="text-bold">Operator Alat Berat</td>
                  <td>Rp 7.000.000</td>
                  <td>4 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>13</td>
                  <td className="text-bold">
                    Juru Ikat (Ringger),Pita Transport (Conveyor)
                  </td>
                  <td>Rp 5.500.000</td>
                  <td>3 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>14</td>
                  <td className="text-bold">Operator Gondola</td>
                  <td>Rp 6.500.000</td>
                  <td>3 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* Table 11 */}
        <div className="program-block">
          <h2 className="program-title">Bidang Pesawat Tenaga dan Produksi</h2>
          <div className="table-responsive">
            <table className="program-table">
              <thead>
                <tr>
                  <th style={{ width: "8%" }}>No</th>
                  <th>Nama Pelatihan</th>
                  <th>Biaya</th>
                  <th>Durasi</th>
                  <th>Instruktur</th>
                  <th style={{ width: "12%" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td className="text-bold">
                    Ahli K3 Pesawat Tenaga dan Produksi
                  </td>
                  <td>Rp 33.500.000</td>
                  <td>25 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>2</td>
                  <td className="text-bold">
                    Tehnisi Pesawat Tenaga dan Produksi
                  </td>
                  <td>Rp12.000.000</td>
                  <td>9 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>3</td>
                  <td className="text-bold">
                    Operator Penggerak Mula (Motor Diesel,Turbin)
                  </td>
                  <td>Rp 7.000.000</td>
                  <td>4 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>4</td>
                  <td className="text-bold">
                    Operator Mesin Produksi dan Perkakas Kelas 1
                  </td>
                  <td>Rp 8.000.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>5</td>
                  <td className="text-bold">
                    Operator Mesin Produksi dan Perkakas Kelas 2
                  </td>
                  <td>Rp 7.000.000</td>
                  <td>4 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>6</td>
                  <td className="text-bold">Operator Tanur Kelas 1</td>
                  <td>Rp 8.000.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>7</td>
                  <td className="text-bold">Operator Tanur Kelas 2</td>
                  <td>Rp 7.000.000</td>
                  <td>4 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* Table 12 */}
        <div className="program-block">
          <h2 className="program-title">
            Bidang Pesawat Uap,Bejana Tekan & Tangki Timbun
          </h2>
          <div className="table-responsive">
            <table className="program-table">
              <thead>
                <tr>
                  <th style={{ width: "8%" }}>No</th>
                  <th>Nama Pelatihan</th>
                  <th>Biaya</th>
                  <th>Durasi</th>
                  <th>Instruktur</th>
                  <th style={{ width: "12%" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td className="text-bold">
                    Ahli K3 Pesawat Uap Bejana dan Tekan
                  </td>
                  <td>Rp 33.500.000</td>
                  <td>25 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>2</td>
                  <td className="text-bold">Tehnisi Pesawat Uap</td>
                  <td>Rp12.000.000</td>
                  <td>9 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>3</td>
                  <td className="text-bold">
                    Tehnisi Tangki Timbun dan Bejana Tekan
                  </td>
                  <td>Rp 12.000.000</td>
                  <td>9 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>4</td>
                  <td className="text-bold">Operator Boiler Kelas 1</td>
                  <td>Rp 9.000.000</td>
                  <td>6 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>5</td>
                  <td className="text-bold">Operator Boiler Kelas 2</td>
                  <td>Rp 7.000.000</td>
                  <td>4 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* Table 13 */}
        <div className="program-block">
          <h2 className="program-title">Bidang Pengelasan</h2>
          <div className="table-responsive">
            <table className="program-table">
              <thead>
                <tr>
                  <th style={{ width: "8%" }}>No</th>
                  <th>Nama Pelatihan</th>
                  <th>Biaya</th>
                  <th>Durasi</th>
                  <th>Instruktur</th>
                  <th style={{ width: "12%" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td className="text-bold">Juru Las GTAW/GMAW Kelas 1</td>
                  <td>Rp 30.000.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>2</td>
                  <td className="text-bold">Juru Las GTAW/GMAW Kelas 2</td>
                  <td>Rp25.000.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>3</td>
                  <td className="text-bold">Juru Las GTAW/GMAW Kelas 3</td>
                  <td>Rp 24.000.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>4</td>
                  <td className="text-bold">Juru Las Listrik / SMAW Kelas 1</td>
                  <td>Rp 25.000.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>5</td>
                  <td className="text-bold">Juru Las Listrik / SMAW Kelas 2</td>
                  <td>Rp 24.000.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>6</td>
                  <td className="text-bold">Juru Las Listrik / SMAW Kelas 3</td>
                  <td>Rp 23.000.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>7</td>
                  <td className="text-bold">
                    Juru Las Kombinasi GMAW / SMAW Kelas 1
                  </td>
                  <td>Rp 27.000.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>8</td>
                  <td className="text-bold">
                    Juru Las Kombinasi GMAW / SMAW Kelas 2
                  </td>
                  <td>Rp 26.000.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
              <tbody>
                <tr>
                  <td>9</td>
                  <td className="text-bold">
                    Juru Las Kombinasi GMAW / SMAW Kelas 3
                  </td>
                  <td>Rp 25.000.000</td>
                  <td>5 Hari</td>
                  <td>Kemnaker</td>
                  <td>
                    <Link to="/pendaftaran">
                      <button className="btn-daftar">Daftar</button>
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Program;

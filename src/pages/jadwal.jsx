function Jadwal() {
  return (
    <section className="jadwal-section">
      <div className="jadwal-container">
        {/* Bagian Informasi Tahun & Link Download */}
        <div className="jadwal-filter-bar">
          <div className="filter-tahun">
            <span>
              Tahun : <strong>2026</strong>
            </span>
          </div>
          <a href="#download" className="download-link">
            ( Download Jadwal 2026 )
          </a>
        </div>

        {/* Tabel Matriks Jadwal Bulanan Tahun 2026 */}
        <div className="jadwal-table-responsive">
          <table className="jadwal-table">
            <thead>
              <tr>
                <th style={{ width: "4%" }}>No.</th>
                <th style={{ width: "22%" }}>Training</th>
                <th style={{ width: "14%" }}>Lokasi</th>
                <th style={{ width: "4%" }}>Jml Hari</th>
                <th>Jan</th>
                <th>Feb</th>
                <th>Mar</th>
                <th>Apr</th>
                <th>Mei</th>
                <th>Jun</th>
                <th>Jul</th>
                <th>Agu</th>
                <th>Sep</th>
                <th>Okt</th>
                <th>Nop</th>
                <th>Des</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td className="text-left font-semibold">Ahli K3 Listrik</td>
                <td>Jakarta/Riau</td>
                <td>18</td>
                <td></td>
                <td>02 - 27</td>
                <td></td>
                <td>06 - 29</td>
                <td></td>
                <td>02 - 26</td>
                <td>06 - 29</td>
                <td>03 - 28</td>
                <td></td>
                <td>05 - 28</td>
                <td>02 - 25</td>
                <td></td>
              </tr>
              <tr>
                <td>2</td>
                <td className="text-left font-semibold">Teknisi K3 Listrik</td>
                <td>Blended/Jakarta/Riau</td>
                <td>7</td>
                <td></td>
                <td>02 - 10</td>
                <td>02 - 10</td>
                <td>06 - 14</td>
                <td>04 - 12</td>
                <td>02 - 10</td>
                <td>06 - 14</td>
                <td></td>
                <td>07 - 15</td>
                <td>05 - 13</td>
                <td>02 - 10</td>
                <td>07 - 15</td>
              </tr>
              <tr>
                <td>3</td>
                <td className="text-left font-semibold">
                  Ahli K3 Pesawat Angkat Angkut
                </td>
                <td>Jakarta/Bogor</td>
                <td>25</td>
                <td>22 - 20</td>
                <td></td>
                <td></td>
                <td></td>
                <td>04 - 09</td>
                <td></td>
                <td>13 - 11</td>
                <td></td>
                <td>07 - 05</td>
                <td></td>
                <td>09 - 08</td>
                <td></td>
              </tr>
              <tr>
                <td>4</td>
                <td className="text-left font-semibold">Ahli K3 Kimia</td>
                <td>Online</td>
                <td>12</td>
                <td>26 - 10</td>
                <td></td>
                <td>02 - 17</td>
                <td>13 - 28</td>
                <td>04 - 20</td>
                <td>02 - 18</td>
                <td>06 - 21</td>
                <td>03 - 19</td>
                <td>07 - 22</td>
                <td>12 - 27</td>
                <td>02 - 17</td>
                <td></td>
              </tr>
              <tr>
                <td>5</td>
                <td className="text-left font-semibold">Petugas K3 Kimia</td>
                <td>Online</td>
                <td>6</td>
                <td></td>
                <td>02 - 09</td>
                <td>02 - 09</td>
                <td>06 - 13</td>
                <td>04 - 11</td>
                <td>08 - 15</td>
                <td>06 - 13</td>
                <td>03 - 10</td>
                <td>07 - 14</td>
                <td>12 - 19</td>
                <td>02 - 09</td>
                <td>07 - 14</td>
              </tr>
              <tr>
                <td>6</td>
                <td className="text-left font-semibold">
                  Internal Auditor SMK3
                </td>
                <td>Online</td>
                <td>5</td>
                <td>26 - 30</td>
                <td>24 - 27</td>
                <td>09 - 13</td>
                <td>06 - 10</td>
                <td>04 - 08</td>
                <td>23 - 27</td>
                <td>06 - 10</td>
                <td>18 - 22</td>
                <td>07 - 11</td>
                <td>19 - 23</td>
                <td>09 - 13</td>
                <td>07 - 11</td>
              </tr>
              <tr>
                <td>7</td>
                <td className="text-left font-semibold">
                  Operator Overhead Crane Kelas III
                </td>
                <td>Blended/Jakarta/Riau</td>
                <td>3</td>
                <td>20 - 22</td>
                <td>10 - 12</td>
                <td>10 - 12</td>
                <td>14 - 16</td>
                <td>19 - 21</td>
                <td>09 - 11</td>
                <td>14 - 16</td>
                <td>18 - 20</td>
                <td>15 - 17</td>
                <td>13 - 15</td>
                <td>17 - 19</td>
                <td>08 - 10</td>
              </tr>
              <tr>
                <td>8</td>
                <td className="text-left font-semibold">
                  Alat Berat (Loader, Dump Truck, Excavator)
                </td>
                <td>Blended/Jakarta/Riau</td>
                <td>4</td>
                <td>20 - 23</td>
                <td>10 - 13</td>
                <td>10 - 13</td>
                <td>14 - 17</td>
                <td>19 - 22</td>
                <td>09 - 12</td>
                <td>14 - 17</td>
                <td>18 - 21</td>
                <td>15 - 18</td>
                <td>13 - 16</td>
                <td>17 - 20</td>
                <td>08 - 11</td>
              </tr>
              <tr>
                <td>9</td>
                <td className="text-left font-semibold">
                  Operator Forklift Kelas II
                </td>
                <td>Blended/Jakarta/Riau</td>
                <td>3</td>
                <td>20 - 22</td>
                <td>10 - 12</td>
                <td>10 - 12</td>
                <td>14 - 16</td>
                <td>19 - 21</td>
                <td>09 - 11</td>
                <td>14 - 16</td>
                <td>18 - 20</td>
                <td>15 - 17</td>
                <td>13 - 15</td>
                <td>17 - 19</td>
                <td>08 - 10</td>
              </tr>
              <tr>
                <td>10</td>
                <td className="text-left font-semibold">
                  Rigger / Juru Ikat Kelas II
                </td>
                <td>Blended/Jakarta/Riau</td>
                <td>4</td>
                <td>20 - 23</td>
                <td>10 - 13</td>
                <td>10 - 13</td>
                <td>14 - 17</td>
                <td>19 - 22</td>
                <td>09 - 12</td>
                <td>14 - 17</td>
                <td>18 - 21</td>
                <td>15 - 18</td>
                <td>13 - 16</td>
                <td>17 - 20</td>
                <td>08 - 11</td>
              </tr>
              <tr>
                <td>11</td>
                <td className="text-left font-semibold">
                  Scaffolder / Penanggung Jawab Perancah
                </td>
                <td>Blended/Jakarta/Riau</td>
                <td>4</td>
                <td>20 - 23</td>
                <td>10 - 13</td>
                <td>10 - 13</td>
                <td>14 - 17</td>
                <td>19 - 22</td>
                <td>09 - 12</td>
                <td>14 - 17</td>
                <td>18 - 21</td>
                <td>15 - 18</td>
                <td>13 - 16</td>
                <td>17 - 20</td>
                <td>08 - 11</td>
              </tr>
              <tr>
                <td>12</td>
                <td className="text-left font-semibold">Operator Gondola</td>
                <td>Blended/Jakarta/Riau</td>
                <td>3</td>
                <td>20 - 22</td>
                <td>10 - 12</td>
                <td>10 - 12</td>
                <td>14 - 16</td>
                <td>19 - 21</td>
                <td>09 - 11</td>
                <td>14 - 16</td>
                <td>18 - 20</td>
                <td>15 - 17</td>
                <td>13 - 15</td>
                <td>17 - 19</td>
                <td>08 - 10</td>
              </tr>
              <tr>
                <td>13</td>
                <td className="text-left font-semibold">
                  Operator Passenger Hoist
                </td>
                <td>Blended/Jakarta/Riau</td>
                <td>3</td>
                <td>20 - 22</td>
                <td>10 - 12</td>
                <td>10 - 12</td>
                <td>14 - 16</td>
                <td>19 - 21</td>
                <td>09 - 11</td>
                <td>14 - 16</td>
                <td>18 - 20</td>
                <td>15 - 17</td>
                <td>13 - 15</td>
                <td>17 - 19</td>
                <td>08 - 10</td>
              </tr>
              <tr>
                <td>14</td>
                <td className="text-left font-semibold">
                  Operator Crane Kelas II
                </td>
                <td>Blended/Jakarta/Riau</td>
                <td>5</td>
                <td>19 - 23</td>
                <td>09 - 13</td>
                <td>09 - 13</td>
                <td>13 - 17</td>
                <td>18 - 22</td>
                <td>08 - 12</td>
                <td>13 - 17</td>
                <td>17 - 21</td>
                <td>14 - 18</td>
                <td>12 - 16</td>
                <td>16 - 20</td>
                <td>07 - 11</td>
              </tr>
              <tr>
                <td>15</td>
                <td className="text-left font-semibold">
                  Operator Crane Kelas I
                </td>
                <td>Blended/Jakarta/Riau</td>
                <td>5</td>
                <td>19 - 23</td>
                <td>09 - 13</td>
                <td>09 - 13</td>
                <td>13 - 17</td>
                <td>18 - 22</td>
                <td>08 - 12</td>
                <td>13 - 17</td>
                <td>17 - 21</td>
                <td>14 - 18</td>
                <td>12 - 16</td>
                <td>16 - 20</td>
                <td>07 - 11</td>
              </tr>
              <tr>
                <td>16</td>
                <td className="text-left font-semibold">
                  Operator Forklift Kelas I
                </td>
                <td>Blended/Jakarta/Riau</td>
                <td>5</td>
                <td>19 - 23</td>
                <td>09 - 13</td>
                <td>09 - 13</td>
                <td>13 - 17</td>
                <td>18 - 22</td>
                <td>08 - 12</td>
                <td>13 - 17</td>
                <td>17 - 21</td>
                <td>14 - 18</td>
                <td>12 - 16</td>
                <td>16 - 20</td>
                <td>07 - 11</td>
              </tr>
              <tr>
                <td>17</td>
                <td className="text-left font-semibold">
                  Ahli K3 Utama Lingkungan Kerja (Muda/Madya)
                </td>
                <td>Online</td>
                <td>6</td>
                <td></td>
                <td>16 - 21</td>
                <td></td>
                <td>13 - 18</td>
                <td></td>
                <td>08 - 13</td>
                <td>13 - 18</td>
                <td>10 - 15</td>
                <td></td>
                <td>12 - 17</td>
                <td>09 - 14</td>
                <td></td>
              </tr>
              <tr>
                <td>18</td>
                <td className="text-left font-semibold">
                  Higiene Industri Muda (HIMU) / Madya (HIMA)
                </td>
                <td>Online</td>
                <td>6</td>
                <td></td>
                <td>16 - 21</td>
                <td></td>
                <td>13 - 18</td>
                <td></td>
                <td>08 - 13</td>
                <td>13 - 18</td>
                <td>10 - 15</td>
                <td></td>
                <td>12 - 17</td>
                <td>09 - 14</td>
                <td></td>
              </tr>
              <tr>
                <td>19</td>
                <td className="text-left font-semibold">
                  Petugas Utama Ruang Terbatas (Confined Space)
                </td>
                <td>Blended/Jakarta/Riau</td>
                <td>5</td>
                <td>19 - 23</td>
                <td>09 - 13</td>
                <td>09 - 13</td>
                <td>13 - 17</td>
                <td>18 - 22</td>
                <td>08 - 12</td>
                <td>13 - 17</td>
                <td>17 - 21</td>
                <td>14 - 18</td>
                <td>12 - 16</td>
                <td>16 - 20</td>
                <td>07 - 11</td>
              </tr>
              <tr>
                <td>20</td>
                <td className="text-left font-semibold">
                  Petugas Madya Ruang Terbatas (Confined Space)
                </td>
                <td>Blended/Jakarta/Riau</td>
                <td>4</td>
                <td>20 - 23</td>
                <td>10 - 13</td>
                <td>10 - 13</td>
                <td>14 - 17</td>
                <td>19 - 22</td>
                <td>09 - 12</td>
                <td>14 - 17</td>
                <td>18 - 21</td>
                <td>15 - 18</td>
                <td>13 - 16</td>
                <td>17 - 20</td>
                <td>08 - 11</td>
              </tr>
              <tr>
                <td>21</td>
                <td className="text-left font-semibold">
                  Petugas K3 Penyelamat Ruang Terbatas
                </td>
                <td>Blended/Jakarta/Riau</td>
                <td>3</td>
                <td></td>
                <td>05, 06, 09</td>
                <td>05, 06, 09</td>
                <td>23, 24, 27</td>
                <td>21, 22, 25</td>
                <td>18, 19, 22</td>
                <td>23, 24, 27</td>
                <td>20, 21, 24</td>
                <td>24, 25, 28</td>
                <td>22, 23, 26</td>
                <td>19, 20, 23</td>
                <td>03, 04, 07</td>
              </tr>
              <tr>
                <td>22</td>
                <td className="text-left font-semibold">
                  Tenaga Kerja Bangunan Tinggi (TKBT) Tingkat II
                </td>
                <td>Blended/Jakarta/Riau</td>
                <td>3</td>
                <td>20 - 22</td>
                <td>10 - 12</td>
                <td>10 - 12</td>
                <td>14 - 16</td>
                <td>19 - 22</td>
                <td>09 - 11</td>
                <td>14 - 16</td>
                <td>18 - 20</td>
                <td>15 - 17</td>
                <td>13 - 15</td>
                <td>17 - 19</td>
                <td>08 - 10</td>
              </tr>
              <tr>
                <td>23</td>
                <td className="text-left font-semibold">
                  Tenaga Kerja Pada Ketinggian (TKPK) Tingkat I
                </td>
                <td>Blended/Jakarta/Riau</td>
                <td>5</td>
                <td>19 - 23</td>
                <td>09 - 13</td>
                <td>09 - 13</td>
                <td>13 - 17</td>
                <td>18 - 22</td>
                <td>08 - 12</td>
                <td>13 - 17</td>
                <td>18 - 22</td>
                <td>14 - 18</td>
                <td>12 - 16</td>
                <td>16 - 20</td>
                <td>07 - 11</td>
              </tr>
              <tr>
                <td>24</td>
                <td className="text-left font-semibold">
                  Petugas P3K di Tempat Kerja
                </td>
                <td>Jakarta/Riau</td>
                <td>3</td>
                <td>20 - 22</td>
                <td>10 - 12</td>
                <td>10 - 12</td>
                <td>14 - 16</td>
                <td>19 - 22</td>
                <td>09 - 11</td>
                <td>14 - 16</td>
                <td>18 - 20</td>
                <td>15 - 17</td>
                <td>13 - 15</td>
                <td>17 - 19</td>
                <td>08 - 10</td>
              </tr>
              <tr>
                <td>25</td>
                <td className="text-left font-semibold">K3 Rumah Sakit</td>
                <td>Blended/Jakarta/Riau</td>
                <td>4</td>
                <td></td>
                <td>10 - 13</td>
                <td>03 - 06</td>
                <td>14 - 17</td>
                <td>05 - 08</td>
                <td>02 - 05</td>
                <td>07 - 10</td>
                <td>04 - 07</td>
                <td>08 - 11</td>
                <td>06 - 09</td>
                <td>02 - 06</td>
                <td>01 - 04</td>
              </tr>
              <tr>
                <td>26</td>
                <td className="text-left font-semibold">
                  Teknisi K3 Bejana Tekan dan Tangki Timbun
                </td>
                <td>Blended/Jakarta/Riau</td>
                <td>9</td>
                <td></td>
                <td>09 - 13, 16, 18 - 20</td>
                <td>02 - 06 & 09 - 12</td>
                <td>13 - 17 & 20 - 23</td>
                <td>04 - 08 & 11 - 13, 1</td>
                <td>08 - 12 & 15, 17 - 1</td>
                <td>13 - 17 & 20 - 23</td>
                <td>10 - 14 & 18 - 21</td>
                <td>14 - 18 & 21 - 24</td>
                <td>12 - 16 & 19 - 22</td>
                <td>09 - 13 & 16 - 19</td>
                <td></td>
              </tr>
              <tr>
                <td>27</td>
                <td className="text-left font-semibold">
                  Operator K3 Motor Diesel / Genset
                </td>
                <td>Blended/Jakarta/Riau</td>
                <td>4</td>
                <td>26 - 29</td>
                <td>23 - 26</td>
                <td></td>
                <td>20 - 23</td>
                <td>18 - 21</td>
                <td>22 - 25</td>
                <td>20 - 23</td>
                <td>10 - 13</td>
                <td>21 - 24</td>
                <td>26 - 29</td>
                <td>23 - 26</td>
                <td>14 - 17</td>
              </tr>
              <tr>
                <td>28</td>
                <td className="text-left font-semibold">
                  Operator Mesin Produksi & Perkakas
                </td>
                <td>Blended/Jakarta/Riau</td>
                <td>5</td>
                <td>26 - 30</td>
                <td>23 - 27</td>
                <td></td>
                <td>20 - 24</td>
                <td>18 - 22</td>
                <td>22 - 26</td>
                <td>20 - 24</td>
                <td>10 - 14</td>
                <td>21 - 25</td>
                <td>26 - 30</td>
                <td>23 - 27</td>
                <td>14 - 18</td>
              </tr>
              <tr>
                <td>29</td>
                <td className="text-left font-semibold">Operator Gondola</td>
                <td>Blended/Jakarta/Riau</td>
                <td>3</td>
                <td>20 - 22</td>
                <td>10 - 12</td>
                <td>10 - 12</td>
                <td>14 - 16</td>
                <td>19 - 21</td>
                <td>09 - 11</td>
                <td>14 - 16</td>
                <td>18 - 20</td>
                <td>15 - 17</td>
                <td>13 - 15</td>
                <td>17 - 19</td>
                <td>08 - 10</td>
              </tr>
              <tr>
                <td>30</td>
                <td className="text-left font-semibold">Juru Ikat</td>
                <td>Blended/Jakarta/Riau</td>
                <td>3</td>
                <td>20 - 22</td>
                <td>10 - 12</td>
                <td>10 - 12</td>
                <td>14 - 16</td>
                <td>19 - 21</td>
                <td>09 - 11</td>
                <td>14 - 16</td>
                <td>18 - 20</td>
                <td>15 - 17</td>
                <td>13 - 15</td>
                <td>17 - 19</td>
                <td>08 - 10</td>
              </tr>
              <tr>
                <td>31</td>
                <td className="text-left font-semibold">
                  Juru Las SMAW/GTAW/GMAW
                </td>
                <td>Blended/Jakarta/Karawang/Riau</td>
                <td>5</td>
                <td>26 - 30</td>
                <td>09 - 13</td>
                <td>09 - 13</td>
                <td>13 - 17</td>
                <td>04 - 08</td>
                <td>08 - 12</td>
                <td>13 - 17</td>
                <td>03 - 07</td>
                <td>14 - 18</td>
                <td>12 - 16</td>
                <td>09 - 12</td>
                <td>07 - 11</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default Jadwal;

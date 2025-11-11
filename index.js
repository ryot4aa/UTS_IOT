// ===========================================================
// Backend IoT Hidroponik - API untuk Frontend (GET data_sensor)
// ===========================================================
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();

// ===== Middleware =====
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===== Koneksi Database (Laragon) =====
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',         // user default Laragon
  password: '',         // kosong jika belum diset
  database: 'hidroponik'
});

// ===========================================================
// Endpoint: Ambil data sensor (GET)
// Digunakan oleh frontend untuk menampilkan data terbaru
// ===========================================================
app.get('/api/data_sensor', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM hidroponik ORDER BY waktu DESC');
    res.json(rows);
  } catch (error) {
    console.error('❌ Error mengambil data:', error);
    res.status(500).json({ message: 'Gagal mengambil data' });
  }
});

// ===========================================================
// Server API (untuk frontend saja)
// ===========================================================
const PORT = 8000;
app.listen(PORT, () => {
  console.log(`🚀 API berjalan di http://localhost:${PORT}/api/data_sensor`);
  console.log('📡 Data dikirim ke DB lewat MQTT (lihat mqtt_subscriber.js)');
});

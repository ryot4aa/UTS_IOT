// ===========================================================
// MQTT Subscriber - Terima data dari ESP32 (HiveMQ) dan simpan ke MySQL
// ===========================================================

const mqtt = require("mqtt");
const mysql = require("mysql2/promise");

// Koneksi broker HiveMQ
const broker = "mqtt://broker.hivemq.com";
const topic = "hidroponik/data";

const client = mqtt.connect(broker);

// Koneksi MySQL
const pool = mysql.createPool({
host: "localhost",
user: "root",
password: "",
database: "hidroponik",
});

// Saat terkoneksi ke MQTT
client.on("connect", () => {
console.log("✅ Terhubung ke HiveMQ broker");
client.subscribe(topic, (err) => {
    if (!err) console.log(`📡 Subscribe ke topic: ${topic}`);
});
});

// Saat pesan diterima
client.on("message", async (topic, message) => {
try {
    const data = JSON.parse(message.toString());
    console.log("📥 Data diterima dari ESP32:", data);

    await pool.query(
    "INSERT INTO data_sensor (suhu, humidity, lux) VALUES (?, ?, ?)",
    [data.suhu, data.humidity, data.lux]
    );

    console.log("✅ Data disimpan ke database!");
} catch (err) {
    console.error("❌ Error saat menyimpan data:", err.message);
}
});

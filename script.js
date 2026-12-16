const dataAwal = {
  inventaris: {
    toko: {
      nama_toko: "Toko Berkah Jaya",
      alamat: "Jl. Merdeka No. 12, Bandung",
      tahun_berdiri: 2018
    },
    daftar_barang: [
      {
        kode: "001",
        jenis: "Pecah Belah",
        nama: "Gelas",
        harga: 200000,
        stok: 25,
        supplier: { id: "SUP-01", nama: "CV Kaca Indah", kota_asal: "Surabaya" },
        lokasi: { kode_gudang: "GD-A", nama_gudang: "Gudang Utama" },
        kategori: ["Perlengkapan Rumah", "Dapur"]
      },
      {
        kode: "002",
        jenis: "Kain",
        nama: "Songket",
        harga: 500000,
        stok: 10,
        supplier: { id: "SUP-02", nama: "PT Tenun Nusantara", kota_asal: "Palembang" },
        lokasi: { kode_gudang: "GD-B", nama_gudang: "Gudang Tekstil" },
        kategori: ["Busana Adat", "Kerajinan"]
      },
      {
        kode: "003",
        jenis: "Makanan",
        nama: "Kerupuk",
        harga: 50000,
        stok: 100,
        supplier: { id: "SUP-03", nama: "UD Renyah Gurih", kota_asal: "Sidoarjo" },
        lokasi: { kode_gudang: "GD-C", nama_gudang: "Gudang Kering" },
        kategori: ["Camilan", "Oleh-oleh"]
      },
      {
        kode: "004",
        jenis: "Elektronik",
        nama: "Flashdisk",
        harga: 300000,
        stok: 15,
        supplier: { id: "SUP-04", nama: "PT Digital Maju", kota_asal: "Jakarta" },
        lokasi: { kode_gudang: "GD-D", nama_gudang: "Gudang Elektronik" },
        kategori: ["Penyimpanan Data"]
      },
      {
        kode: "005",
        jenis: "Elektronik",
        nama: "Keyboard",
        harga: 250000,
        stok: 20,
        supplier: { id: "SUP-04", nama: "PT Digital Maju", kota_asal: "Jakarta" },
        lokasi: { kode_gudang: "GD-D", nama_gudang: "Gudang Elektronik" },
        kategori: ["Komputer", "Periferal"]
      },
      {
        kode: "006",
        jenis: "Kain",
        nama: "Sarung",
        harga: 150000,
        stok: 30,
        supplier: { id: "SUP-02", nama: "PT Tenun Nusantara", kota_asal: "Palembang" },
        lokasi: { kode_gudang: "GD-B", nama_gudang: "Gudang Tekstil" },
        kategori: ["Busana Muslim", "Sandang"]
      }
    ]
  }
};

let stateData = structuredClone(dataAwal);
const outputEl = document.getElementById("output");
const formatRupiah = (angka) => "Rp" + Number(angka).toLocaleString("id-ID");

function tampilkan(judul, hasil) {
  const teksHasil = typeof hasil === "string" ? hasil : JSON.stringify(hasil, null, 2);
  outputEl.textContent = `=== ${judul} ===\n\n${teksHasil}`;
}

function resetData() {
  stateData = structuredClone(dataAwal);
  tampilkan("Reset Data Awal", stateData);
}

// --- BAGIAN B: PENGOLAHAN & ANALISIS ---
function b1_namaKodeHarga() {
  const res = stateData.inventaris.daftar_barang.map((b) => ({
    kode: b.kode,
    nama: b.nama,
    harga: formatRupiah(b.harga)
  }));
  tampilkan("B1. Nama, Kode, dan Harga Barang", res);
}

function b2_stokKurang20() {
  const res = stateData.inventaris.daftar_barang.filter((b) => b.stok < 20);
  tampilkan("B2. Barang dengan Stok < 20", res);
}

function b3_jenisElektronik() {
  const res = stateData.inventaris.daftar_barang.filter((b) => b.jenis === "Elektronik");
  tampilkan("B3. Barang Jenis Elektronik", res);
}

function b4_harga200rbStok10() {
  const res = stateData.inventaris.daftar_barang.filter((b) => b.harga > 200000 && b.stok > 10);
  tampilkan("B4. Harga > Rp200.000 dan Stok > 10", res);
}

function b5_barangSupplierKota() {
  const res = stateData.inventaris.daftar_barang.map((b) => ({
    nama_barang: b.nama,
    nama_supplier: b.supplier.nama,
    kota_asal: b.supplier.kota_asal
  }));
  tampilkan("B5. Nama Barang, Supplier, dan Kota Asal", res);
}

function b6_totalStok() {
  const total = stateData.inventaris.daftar_barang.reduce((sum, b) => sum + b.stok, 0);
  tampilkan("B6. Jumlah Seluruh Barang Tersedia", `Total stok: ${total} unit`);
}

function b7_nilaiInventaris() {
  const perBarang = stateData.inventaris.daftar_barang.map((b) => ({
    kode: b.kode,
    nama: b.nama,
    nilai: b.harga * b.stok,
    nilai_format: formatRupiah(b.harga * b.stok)
  }));
  const totalNilai = perBarang.reduce((sum, item) => sum + item.nilai, 0);
  tampilkan("B7. Total Nilai Inventaris (Harga x Stok)", {
    rincian: perBarang,
    total_keseluruhan: formatRupiah(totalNilai)
  });
}

function b8_termahalTermurah() {
  const sorted = [...stateData.inventaris.daftar_barang].sort((a, b) => b.harga - a.harga);
  tampilkan("B8. Barang Termahal dan Termurah", {
    paling_mahal: sorted[0],
    paling_murah: sorted[sorted.length - 1]
  });
}

function b9_urutHargaDesc() {
  const sorted = [...stateData.inventaris.daftar_barang].sort((a, b) => b.harga - a.harga);
  tampilkan("B9. Urutan Harga Tertinggi ke Terendah", sorted);
}

function b10_gudangTertentu(kodeGudang = "GD-B") {
  const res = stateData.inventaris.daftar_barang.filter((b) => b.lokasi.kode_gudang === kodeGudang);
  tampilkan(`B10. Barang di Gudang (${kodeGudang})`, res);
}

// --- BAGIAN C: MANIPULASI DATA ---
function c1_tambah007() {
  const sudahAda = stateData.inventaris.daftar_barang.some((b) => b.kode === "007");
  if (!sudahAda) {
    stateData.inventaris.daftar_barang.push({
      kode: "007",
      jenis: "Elektronik",
      nama: "Mouse Wireless",
      harga: 175000,
      stok: 40,
      supplier: { id: "", nama: "", kota_asal: "" },
      lokasi: { kode_gudang: "GD-D", nama_gudang: "Gudang Elektronik" },
      kategori: ["Komputer"]
    });
  }
  tampilkan("C1. Tambah Barang Kode 007 (Mouse Wireless)", stateData);
}

function c2_ubahHarga003() {
  const item = stateData.inventaris.daftar_barang.find((b) => b.kode === "003");
  if (item) item.harga = 60000;
  tampilkan("C2. Ubah Harga Kode 003 Menjadi 60000", stateData);
}

function c3_tambahKategori004() {
  const item = stateData.inventaris.daftar_barang.find((b) => b.kode === "004");
  if (item && !item.kategori.includes("Aksesoris")) {
    item.kategori.push("Aksesoris");
  }
  tampilkan("C3. Tambah Kategori 'Aksesoris' ke Kode 004", stateData);
}

function c4_ubahLokasi002() {
  const item = stateData.inventaris.daftar_barang.find((b) => b.kode === "002");
  if (item) {
    item.lokasi = { kode_gudang: "GD-E", nama_gudang: "Gudang Eksklusif" };
  }
  tampilkan("C4. Ubah Lokasi Kode 002 ke Gudang Baru", stateData);
}

function c5_hapus005() {
  stateData.inventaris.daftar_barang = stateData.inventaris.daftar_barang.filter((b) => b.kode !== "005");
  tampilkan("C5. Hapus Barang Kode 005", stateData);
}

function c6_supplier007() {
  let item = stateData.inventaris.daftar_barang.find((b) => b.kode === "007");
  if (!item) {
    c1_tambah007();
    item = stateData.inventaris.daftar_barang.find((b) => b.kode === "007");
  }
  item.supplier = {
    id: "SUP-05",
    nama: "PT Periferal Sentosa",
    kota_asal: "Bandung"
  };
  tampilkan("C6. Tambah Supplier & Kota Asal pada Kode 007", stateData);
}

tampilkan("Data Inventaris Awal (Bagian A)", stateData);
import React, { useState, useEffect } from "react";

export default function App() {
  const [saldoAwal, setSaldoAwal] = useState(0);
  const [transaksi, setTransaksi] = useState([]);

  const [form, setForm] = useState({
    tanggal: new Date().toISOString().slice(0, 10),
    produk: "",
    modal: "",
    jual: "",
    status: "LUNAS",
  });

  // LOAD DATA
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("connectMart")) || {};
    setSaldoAwal(data.saldoAwal || 0);
    setTransaksi(data.transaksi || []);
  }, []);

  // SAVE DATA
  useEffect(() => {
    localStorage.setItem(
      "connectMart",
      JSON.stringify({ saldoAwal, transaksi })
    );
  }, [saldoAwal, transaksi]);

  const tambah = () => {
    if (!form.produk || !form.modal || !form.jual) return;

    setTransaksi([
      ...transaksi,
      {
        id: Date.now(),
        ...form,
        modal: Number(form.modal),
        jual: Number(form.jual),
        laba: Number(form.jual) - Number(form.modal),
      },
    ]);

    setForm({
      ...form,
      produk: "",
      modal: "",
      jual: "",
      status: "LUNAS",
    });
  };

  const hapus = (id) => {
    setTransaksi(transaksi.filter((t) => t.id !== id));
  };

  const totalModal = transaksi.reduce((a, b) => a + b.modal, 0);
  const totalLaba = transaksi.reduce((a, b) => a + b.laba, 0);
  const totalUtang = transaksi
    .filter((t) => t.status === "UTANG")
    .reduce((a, b) => a + b.jual, 0);

  const saldoAkhir = saldoAwal - totalModal + totalLaba;

  return (
    <div style={{ padding: 20 }}>
      <h2>CONNECT MART</h2>

      <h3>Modal Awal</h3>
      <input
        type="number"
        value={saldoAwal}
        onChange={(e) => setSaldoAwal(Number(e.target.value))}
      />

      <h3>Tambah Transaksi</h3>
      <input
        type="date"
        value={form.tanggal}
        onChange={(e) => setForm({ ...form, tanggal: e.target.value })}
      />
      <br />

      <input
        placeholder="Nama Produk"
        value={form.produk}
        onChange={(e) => setForm({ ...form, produk: e.target.value })}
      />
      <br />

      <input
        type="number"
        placeholder="Harga Modal"
        value={form.modal}
        onChange={(e) => setForm({ ...form, modal: e.target.value })}
      />
      <br />

      <input
        type="number"
        placeholder="Harga Jual"
        value={form.jual}
        onChange={(e) => setForm({ ...form, jual: e.target.value })}
      />
      <br />

      <select
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
      >
        <option value="LUNAS">LUNAS</option>
        <option value="UTANG">UTANG</option>
      </select>
      <br />

      <button onClick={tambah}>Tambah</button>

      <h3>Data Penjualan</h3>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Tgl</th>
            <th>Produk</th>
            <th>Modal</th>
            <th>Jual</th>
            <th>Status</th>
            <th>Laba</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {transaksi.map((t) => (
            <tr key={t.id}>
              <td>{t.tanggal}</td>
              <td>{t.produk}</td>
              <td>{t.modal}</td>
              <td>{t.jual}</td>
              <td>{t.status}</td>
              <td>{t.laba}</td>
              <td>
                <button onClick={() => hapus(t.id)}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Ringkasan</h3>
      <p>Saldo Awal: Rp {saldoAwal}</p>
      <p>Total Modal Keluar: Rp {totalModal}</p>
      <p>Total Laba: Rp {totalLaba}</p>
      <p>Saldo Akhir: Rp {saldoAkhir}</p>
      <p>Total Utang: Rp {totalUtang}</p>
    </div>
  );
}

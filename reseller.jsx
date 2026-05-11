import { useState } from "react";

const tabs = [
  { id: "riset", label: "🔍 Riset Produk", short: "Riset" },
  { id: "negosiasi", label: "🤝 Negosiasi", short: "Negosiasi" },
  { id: "katalog", label: "📦 Katalog", short: "Katalog" },
  { id: "order", label: "💳 Order & Bayar", short: "Order" },
  { id: "scaleup", label: "🚀 Scale Up", short: "Scale Up" },
];

const Badge = ({ children, color = "green" }) => {
  const colors = {
    green: "background:#d1fae5;color:#065f46",
    orange: "background:#ffedd5;color:#9a3412",
    blue: "background:#dbeafe;color:#1e40af",
    red: "background:#fee2e2;color:#991b1b",
    purple: "background:#ede9fe;color:#5b21b6",
    yellow: "background:#fef9c3;color:#854d0e",
  };
  return (
    <span
      style={{
        ...Object.fromEntries(
          colors[color].split(";").map((s) => s.split(":"))
        ),
        padding: "2px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 700,
        fontFamily: "inherit",
        display: "inline-block",
      }}
    >
      {children}
    </span>
  );
};

const Card = ({ children, style = {} }) => (
  <div
    style={{
      background: "#fff",
      borderRadius: 16,
      padding: "20px 22px",
      marginBottom: 16,
      boxShadow: "0 2px 12px #0001",
      border: "1.5px solid #f0f0f0",
      ...style,
    }}
  >
    {children}
  </div>
);

const SectionTitle = ({ icon, title, sub }) => (
  <div style={{ marginBottom: 20 }}>
    <div style={{ fontSize: 22, fontWeight: 900, color: "#1a1a2e", fontFamily: "'Sora',sans-serif", display: "flex", alignItems: "center", gap: 8 }}>
      <span>{icon}</span> {title}
    </div>
    {sub && <div style={{ color: "#6b7280", fontSize: 13, marginTop: 4 }}>{sub}</div>}
  </div>
);

const CopyBox = ({ label, text }) => {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div style={{ background: "#f8fafc", border: "1.5px solid #e2e8f0", borderRadius: 12, padding: "14px 16px", marginBottom: 12, position: "relative" }}>
      {label && <div style={{ fontSize: 11, fontWeight: 700, color: "#94a3b8", marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>{label}</div>}
      <pre style={{ margin: 0, fontFamily: "'Courier New',monospace", fontSize: 13, color: "#1e293b", whiteSpace: "pre-wrap", lineHeight: 1.7 }}>{text}</pre>
      <button
        onClick={copy}
        style={{
          position: "absolute", top: 10, right: 10,
          background: copied ? "#10b981" : "#f97316",
          color: "#fff", border: "none", borderRadius: 8,
          padding: "4px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer",
          transition: "background .3s"
        }}
      >
        {copied ? "✓ Disalin!" : "Salin"}
      </button>
    </div>
  );
};

const RisetTab = () => {
  const [selected, setSelected] = useState(null);

  const kriteria = [
    { icon: "💰", label: "Margin ≥ 30%", desc: "Produk harus bisa dijual dengan profit minimal 30% dari harga beli", tip: "Harga jual = Harga beli × 1.4 (minimal)" },
    { icon: "📦", label: "Berat < 1 kg", desc: "Ongkir murah = margin lebih besar. Pilih produk ringan.", tip: "Produk < 500g ideal untuk pengiriman hemat" },
    { icon: "🔄", label: "Repeat Order Tinggi", desc: "Produk habis pakai lebih mudah scale up", tip: "Contoh: skincare, makanan, suplemen, alat tulis" },
    { icon: "📱", label: "Viral di TikTok/IG", desc: "Cek hashtag, views, dan engagement sebelum pilih produk", tip: "Produk yang sudah viral = demand sudah terbukti" },
    { icon: "🔧", label: "Minim Komplain", desc: "Hindari produk elektronik murahan atau ukuran (baju)", tip: "Produk tanpa ukuran = retur lebih kecil" },
    { icon: "🏷️", label: "Harga Jual Rp30K–300K", desc: "Range harga ideal: impulse buy tapi margin tetap besar", tip: "Di bawah Rp30K: margin kecil. Di atas Rp300K: keputusan lama" },
  ];

  const platform = [
    { name: "Tokopedia", icon: "🛒", cara: "Filter 'Terjual 1000+' → Sort harga terendah → Bandingkan harga supplier vs harga jual toko lain" },
    { name: "Shopee", icon: "🧡", cara: "Cek tab 'Flash Sale' untuk lihat produk demand tinggi. Filter sold 500+ per bulan" },
    { name: "TikTok Shop", icon: "🎵", cara: "Search hashtag #produkbagus #rekomendasiproduk → lihat video views tinggi + link produk" },
    { name: "Facebook Groups", icon: "👥", cara: "Masuk grup 'Reseller Indonesia' → lihat produk yang paling banyak dibahas" },
    { name: "Indotrading", icon: "🏭", cara: "Cari supplier langsung (bukan ecer) → harga grosir lebih murah 40-60%" },
    { name: "1688.com", icon: "🇨🇳", cara: "Harga paling murah. Gunakan Google Translate. Estimasi ongkir 2-3 minggu" },
  ];

  const niches = [
    { niche: "Skincare lokal", margin: "40-60%", modal: "Rp200K", contoh: "Serum vitamin C, toner, sunscreen" },
    { niche: "Alat dapur unik", margin: "35-55%", modal: "Rp150K", contoh: "Peeler serbaguna, cetakan kue, spatula silikon" },
    { niche: "Perlengkapan bayi", margin: "40-70%", modal: "Rp250K", contoh: "Bib anti-bocor, sendok makan bayi, pompa ASI" },
    { niche: "Aksesori HP", margin: "50-80%", modal: "Rp100K", contoh: "Case unik, holder, kabel data premium" },
    { niche: "Stationery aesthetic", margin: "45-65%", modal: "Rp150K", contoh: "Sticky note, washi tape, jurnal, pena warna" },
    { niche: "Produk kebugaran", margin: "35-50%", modal: "Rp200K", contoh: "Resistance band, yoga mat mini, skipping rope" },
  ];

  return (
    <div>
      <SectionTitle icon="🔍" title="Riset Produk Cerdas" sub="Temukan produk dengan margin terbaik sebelum keluar modal" />

      <Card style={{ background: "linear-gradient(135deg,#fff7ed,#ffedd5)", border: "2px solid #f97316" }}>
        <div style={{ fontWeight: 800, color: "#9a3412", fontSize: 15, marginBottom: 12 }}>⚡ Formula 6 Kriteria Produk Ideal</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {kriteria.map((k, i) => (
            <div
              key={i}
              onClick={() => setSelected(selected === i ? null : i)}
              style={{
                background: selected === i ? "#fff7ed" : "#fff",
                border: selected === i ? "2px solid #f97316" : "1.5px solid #fde8d0",
                borderRadius: 12, padding: "12px 14px", cursor: "pointer",
                transition: "all .2s"
              }}
            >
              <div style={{ fontSize: 18 }}>{k.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 13, color: "#1a1a2e", marginTop: 4 }}>{k.label}</div>
              {selected === i && (
                <div style={{ marginTop: 8 }}>
                  <div style={{ fontSize: 12, color: "#6b7280", lineHeight: 1.5 }}>{k.desc}</div>
                  <div style={{ fontSize: 12, color: "#f97316", fontWeight: 600, marginTop: 6 }}>💡 {k.tip}</div>
                </div>
              )}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 12, color: "#9a3412", marginTop: 10, textAlign: "center" }}>👆 Tap kriteria untuk detail</div>
      </Card>

      <Card>
        <div style={{ fontWeight: 800, color: "#1a1a2e", fontSize: 15, marginBottom: 14 }}>📊 Platform Riset & Cara Pakainya</div>
        {platform.map((p, i) => (
          <div key={i} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: i < platform.length - 1 ? "1px solid #f3f4f6" : "none", alignItems: "flex-start" }}>
            <div style={{ fontSize: 24, minWidth: 36 }}>{p.icon}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: "#1a1a2e" }}>{p.name}</div>
              <div style={{ fontSize: 13, color: "#6b7280", marginTop: 3, lineHeight: 1.6 }}>{p.cara}</div>
            </div>
          </div>
        ))}
      </Card>

      <Card>
        <div style={{ fontWeight: 800, color: "#1a1a2e", fontSize: 15, marginBottom: 14 }}>🎯 Rekomendasi Niche untuk Modal Rp500K</div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "#1a1a2e", color: "#fff" }}>
                {["Niche", "Margin", "Modal Awal", "Contoh Produk"].map(h => (
                  <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontWeight: 700 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {niches.map((n, i) => (
                <tr key={i} style={{ background: i % 2 === 0 ? "#f9fafb" : "#fff" }}>
                  <td style={{ padding: "10px 12px", fontWeight: 600, color: "#1a1a2e" }}>{n.niche}</td>
                  <td style={{ padding: "10px 12px" }}><Badge color="green">{n.margin}</Badge></td>
                  <td style={{ padding: "10px 12px", color: "#f97316", fontWeight: 700 }}>{n.modal}</td>
                  <td style={{ padding: "10px 12px", color: "#6b7280" }}>{n.contoh}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card style={{ background: "#1a1a2e", border: "none" }}>
        <div style={{ color: "#f97316", fontWeight: 800, fontSize: 15, marginBottom: 10 }}>🧮 Kalkulator Margin Cepat</div>
        <MarginCalc />
      </Card>
    </div>
  );
};

const MarginCalc = () => {
  const [hargaBeli, setHargaBeli] = useState(50000);
  const [hargaJual, setHargaJual] = useState(80000);
  const ongkir = 15000;
  const profit = hargaJual - hargaBeli - ongkir * 0;
  const margin = ((profit / hargaJual) * 100).toFixed(1);
  const status = margin >= 30 ? "✅ Layak!" : margin >= 20 ? "⚠️ Oke" : "❌ Terlalu kecil";

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
        {[
          { label: "Harga Beli (Rp)", val: hargaBeli, set: setHargaBeli },
          { label: "Harga Jual (Rp)", val: hargaJual, set: setHargaJual },
        ].map((f, i) => (
          <div key={i}>
            <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 6 }}>{f.label}</div>
            <input
              type="number"
              value={f.val}
              onChange={e => f.set(+e.target.value)}
              style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: "1.5px solid #334155", background: "#0f172a", color: "#fff", fontSize: 15, fontWeight: 700, boxSizing: "border-box" }}
            />
          </div>
        ))}
      </div>
      <div style={{ background: "#0f172a", borderRadius: 12, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ color: "#94a3b8", fontSize: 12 }}>Profit per unit</div>
          <div style={{ color: "#10b981", fontSize: 22, fontWeight: 900 }}>Rp{profit.toLocaleString("id-ID")}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ color: "#94a3b8", fontSize: 12 }}>Margin</div>
          <div style={{ color: margin >= 30 ? "#10b981" : margin >= 20 ? "#f59e0b" : "#ef4444", fontSize: 22, fontWeight: 900 }}>{margin}%</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ color: "#94a3b8", fontSize: 12 }}>Status</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>{status}</div>
        </div>
      </div>
    </div>
  );
};

const NegosiasiTab = () => {
  const [activeScript, setActiveScript] = useState(0);

  const scripts = [
    {
      label: "Opening Pertama ke Supplier",
      tag: "Pembuka",
      color: "blue",
      text: `Selamat pagi/siang Kak 🙏

Saya [Nama], reseller aktif yang sudah jalan [X] bulan dan saat ini punya [jumlah] pelanggan tetap.

Saya tertarik dengan produk [nama produk] yang ada di toko Kakak.

Boleh saya tanya:
1. Apakah ada harga khusus untuk pembelian reseller?
2. Berapa minimum order untuk dapat harga grosir?
3. Apakah tersedia program dropship?

Terima kasih sebelumnya 🙏`,
    },
    {
      label: "Minta Sampel / Tester",
      tag: "Sampel",
      color: "purple",
      text: `Kak, sebelum saya mulai resell dalam jumlah banyak, boleh saya minta 1-2 pcs sampel dulu?

Saya mau pastikan kualitasnya karena saya akan promosikan ke ratusan pelanggan saya.

Kalau kualitasnya bagus, saya rencana ambil [jumlah] pcs per minggu.

Biaya sampel saya bayar penuh, boleh ya Kak? 🙏`,
    },
    {
      label: "Negosiasi Harga",
      tag: "Tawar",
      color: "orange",
      text: `Kak, harga [Rp XXX] saya pertimbangkan dulu ya.

Saya sebenarnya sudah punya beberapa supplier lain di kisaran harga [Rp YYY].

Kalau Kakak bisa ke harga [Rp ZZZ], saya bisa komitmen order [X] pcs per minggu secara rutin.

Gimana Kak, ada ruang negosiasi? Kalau deal, kita bisa langsung mulai minggu ini 🙏`,
    },
    {
      label: "Minta Konten / Foto Produk",
      tag: "Konten",
      color: "green",
      text: `Kak, untuk keperluan promosi di Instagram dan WhatsApp saya, boleh saya minta:

📸 Foto produk (background putih)
📸 Foto lifestyle pemakaian
📹 Video demo produk (kalau ada)

Saya akan cantumkan nama toko Kakak juga kalau boleh, jadi ini saling menguntungkan 😊

Terima kasih Kak 🙏`,
    },
    {
      label: "Follow Up Setelah 3 Hari",
      tag: "Follow Up",
      color: "yellow",
      text: `Kak, maaf ganggu sebentar 🙏

Saya follow up terkait pertanyaan saya [X] hari lalu soal kerjasama reseller produk [nama].

Saya masih sangat tertarik dan sudah menyiapkan dana untuk order pertama.

Kalau Kakak berkenan, boleh kita lanjut diskusi? Saya fleksibel untuk menyesuaikan kondisi Kakak 😊`,
    },
    {
      label: "Nego COD / Bayar Tempo",
      tag: "Tempo",
      color: "red",
      text: `Kak, kalau untuk pembelian [X] pcs ke atas, apakah ada kemungkinan:

1. Bayar DP 50% dulu, sisanya setelah barang terjual (dalam 7 hari)?
2. Atau sistem konsinyasi untuk produk yang belum pernah saya coba?

Saya rekam track record order saya dengan baik dan siap tanda tangan surat perjanjian sederhana kalau diperlukan.

Ini memudahkan kita berdua berkembang bersama Kak 🙏`,
    },
  ];

  const tips = [
    { tip: "Selalu sebut jumlah pelanggan/omzet", alasan: "Supplier tertarik pada reseller yang bisa bawa volume penjualan" },
    { tip: "Tanya, jangan langsung minta diskon", alasan: "'Apakah ada harga khusus?' lebih halus dari 'kasih diskon dong'" },
    { tip: "Berikan komitmen angka", alasan: "'Saya bisa order 50 pcs/minggu' jauh lebih kuat dari 'saya mau beli banyak'" },
    { tip: "Bangun hubungan dulu", alasan: "Supplier yang happy = prioritas stok, info produk baru, harga terbaik" },
  ];

  return (
    <div>
      <SectionTitle icon="🤝" title="Skrip Negosiasi Supplier" sub="Copy-paste siap pakai, tinggal isi nama & angka" />

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {scripts.map((s, i) => (
          <button
            key={i}
            onClick={() => setActiveScript(i)}
            style={{
              padding: "6px 14px", borderRadius: 999, fontSize: 12, fontWeight: 700, cursor: "pointer",
              border: "none",
              background: activeScript === i ? "#f97316" : "#f3f4f6",
              color: activeScript === i ? "#fff" : "#374151",
              transition: "all .2s"
            }}
          >
            {s.tag}
          </button>
        ))}
      </div>

      <Card style={{ border: "2px solid #f97316" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ fontWeight: 800, fontSize: 15, color: "#1a1a2e" }}>{scripts[activeScript].label}</div>
          <Badge color={scripts[activeScript].color}>{scripts[activeScript].tag}</Badge>
        </div>
        <CopyBox text={scripts[activeScript].text} />
        <div style={{ fontSize: 12, color: "#6b7280", marginTop: 6 }}>
          💡 Ganti teks dalam [kurung] dengan data aktual kamu
        </div>
      </Card>

      <Card>
        <div style={{ fontWeight: 800, fontSize: 15, color: "#1a1a2e", marginBottom: 14 }}>🧠 Psikologi Negosiasi Supplier</div>
        {tips.map((t, i) => (
          <div key={i} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: i < tips.length - 1 ? "1px solid #f3f4f6" : "none" }}>
            <div style={{ background: "#fff7ed", borderRadius: 8, padding: "8px 10px", fontSize: 16, minWidth: 40, textAlign: "center", height: "fit-content" }}>✅</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: "#1a1a2e" }}>{t.tip}</div>
              <div style={{ fontSize: 13, color: "#6b7280", marginTop: 3 }}>{t.alasan}</div>
            </div>
          </div>
        ))}
      </Card>

      <Card style={{ background: "#fef2f2", border: "1.5px solid #fecaca" }}>
        <div style={{ fontWeight: 800, color: "#991b1b", fontSize: 14, marginBottom: 10 }}>⚠️ Red Flag Supplier — Hindari!</div>
        {[
          "Tidak mau kasih foto produk asli (hanya foto edit)",
          "Minta bayar lunas dulu tapi tidak ada testimoni",
          "Tidak bisa dijadikan dropshipper sama sekali",
          "Harga berubah-ubah tanpa alasan jelas",
          "Respon lama + tidak profesional",
        ].map((r, i) => (
          <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
            <span style={{ color: "#ef4444", fontSize: 16 }}>✗</span>
            <span style={{ fontSize: 13, color: "#7f1d1d" }}>{r}</span>
          </div>
        ))}
      </Card>
    </div>
  );
};

const KatalogTab = () => {
  const [activeKatalog, setActiveKatalog] = useState(0);

  const katalog = [
    {
      label: "Katalog WA — Broadcast",
      tag: "WhatsApp",
      text: `╔══════════════════════╗
║  🛍️ PRODUK TERBARU   ║
║  [NAMA TOKO KAMU]    ║
╚══════════════════════╝

📦 *[NAMA PRODUK]*
━━━━━━━━━━━━━━━━━━
✅ [Benefit 1]
✅ [Benefit 2]  
✅ [Benefit 3]

💰 Harga: ~~Rp 95.000~~ *Rp 75.000*
📦 Stok: TERBATAS!
🚚 Free ongkir min. order 2 pcs

🌟 SUDAH DIPERCAYA [X]+ PELANGGAN

Mau order atau tanya-tanya?
Chat langsung: wa.me/62[nomormu]

#[NamaToko] #[KategoriProduk] #FreeOngkir`,
    },
    {
      label: "Caption IG — Story/Feed",
      tag: "Instagram",
      text: `✨ [Judul Menarik yang Bikin Penasaran] ✨

Punya masalah [masalah yang diselesaikan produk]?
Ini solusinya! 👇

[Nama Produk] hadir untuk [benefit utama]:
🔹 [Keunggulan 1]
🔹 [Keunggulan 2]  
🔹 [Keunggulan 3]

💰 Harga spesial: Rp [harga]
(Normal Rp [harga coret])

🕐 *Stok terbatas!* Kalau habis gak ada restock 🥲

📲 Cara order:
DM / komen "MAUUU" atau klik link di bio!

⬇️ SAVE dulu biar gak lupa ya!

━━━━━━━━━━━━━━━
#[produk] #[niche] #rekomendasiproduk #produkbagus #[kotamu] #reseller`,
    },
    {
      label: "Daftar Harga — Price List",
      tag: "Price List",
      text: `╔════════════════════════════╗
║  💼 [NAMA TOKO]            ║
║  PRICE LIST [BULAN TAHUN]  ║  
╚════════════════════════════╝

📱 WA: 0812-XXXX-XXXX
📸 IG: @[username]

━━━━ KATEGORI 1 ━━━━
1. [Produk A]    — Rp XX.XXX
2. [Produk B]    — Rp XX.XXX
3. [Produk C]    — Rp XX.XXX

━━━━ KATEGORI 2 ━━━━
4. [Produk D]    — Rp XX.XXX
5. [Produk E]    — Rp XX.XXX

🎁 BONUS & PROMO:
• Beli 3 pcs → gratis ongkir
• Beli 5 pcs → diskon 10%
• Paket hemat: [Produk A+B] Rp XX.XXX

💳 Pembayaran: Transfer / QRIS
🚚 Pengiriman: JNT, Sicepat, COD (area tertentu)

*Harga belum termasuk ongkir
*Stok berubah sewaktu-waktu`,
    },
    {
      label: "Balasan Order Masuk",
      tag: "Auto-reply",
      text: `Halo Kak [Nama]! 👋

Makasih udah order ya, semoga cocok 😊

Berikut detail orderannya:
━━━━━━━━━━━━━━━━━━
🛍️ Produk: [nama produk]
📦 Qty: [jumlah] pcs
💰 Harga: Rp [total]
🚚 Ongkir: Rp [ongkir]
💳 TOTAL: *Rp [grand total]*

📤 Transfer ke:
Bank [nama bank]
No. Rek: [nomor rekening]
A/N: [nama]
— ATAU —
QRIS: [kirim foto QRIS]

Setelah transfer, mohon kirim bukti bayar ya Kak 🙏

Estimasi kirim: [X] hari kerja setelah pembayaran dikonfirmasi.

Ada yang mau ditanyain? Chat aja langsung ya! 😊`,
    },
  ];

  return (
    <div>
      <SectionTitle icon="📦" title="Template Katalog & Konten" sub="Template siap pakai untuk WA, IG, dan sistem order" />

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {katalog.map((k, i) => (
          <button
            key={i}
            onClick={() => setActiveKatalog(i)}
            style={{
              padding: "6px 14px", borderRadius: 999, fontSize: 12, fontWeight: 700, cursor: "pointer",
              border: "none",
              background: activeKatalog === i ? "#f97316" : "#f3f4f6",
              color: activeKatalog === i ? "#fff" : "#374151",
              transition: "all .2s"
            }}
          >
            {k.tag}
          </button>
        ))}
      </div>

      <Card style={{ border: "2px solid #f97316" }}>
        <div style={{ fontWeight: 800, fontSize: 15, color: "#1a1a2e", marginBottom: 14 }}>{katalog[activeKatalog].label}</div>
        <CopyBox text={katalog[activeKatalog].text} />
        <div style={{ fontSize: 12, color: "#6b7280" }}>💡 Ganti semua teks dalam [kurung] dengan info produk kamu</div>
      </Card>

      <Card>
        <div style={{ fontWeight: 800, fontSize: 15, color: "#1a1a2e", marginBottom: 14 }}>📸 Tips Foto Produk dari HP</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            { icon: "☀️", tip: "Cahaya alami", desc: "Foto di dekat jendela pagi hari. Gratis & bagus!" },
            { icon: "⬜", tip: "Background putih", desc: "Pakai karton putih atau kain putih polos" },
            { icon: "📐", tip: "3 angle wajib", desc: "Depan, samping, belakang kemasan" },
            { icon: "✏️", tip: "Edit gratis", desc: "Pakai Lightroom Mobile atau Snapseed" },
          ].map((t, i) => (
            <div key={i} style={{ background: "#f9fafb", borderRadius: 10, padding: "12px 14px" }}>
              <div style={{ fontSize: 22 }}>{t.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 13, color: "#1a1a2e", margin: "6px 0 4px" }}>{t.tip}</div>
              <div style={{ fontSize: 12, color: "#6b7280" }}>{t.desc}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card style={{ background: "#1a1a2e" }}>
        <div style={{ color: "#f97316", fontWeight: 800, fontSize: 14, marginBottom: 12 }}>🎯 Rumus Caption yang Konversi</div>
        {[
          { step: "1", label: "HOOK", desc: "Kalimat pertama = tangkap perhatian. Tanya masalah atau buat penasaran", color: "#ef4444" },
          { step: "2", label: "PROBLEM", desc: "Ingatkan masalah yang dialami target pasar kamu", color: "#f97316" },
          { step: "3", label: "SOLUTION", desc: "Kenalkan produk sebagai solusi. Sebutkan benefit, bukan fitur", color: "#f59e0b" },
          { step: "4", label: "PROOF", desc: "Testimoni, jumlah pembeli, atau sebelum-sesudah", color: "#10b981" },
          { step: "5", label: "CTA", desc: "Call to action yang jelas: 'DM sekarang', 'Komen MAUUU'", color: "#3b82f6" },
        ].map((s, i) => (
          <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 12 }}>
            <div style={{ background: s.color, color: "#fff", borderRadius: 8, padding: "4px 10px", fontWeight: 900, fontSize: 13, minWidth: 28, textAlign: "center" }}>{s.step}</div>
            <div>
              <span style={{ color: s.color, fontWeight: 800, fontSize: 13 }}>{s.label} </span>
              <span style={{ color: "#94a3b8", fontSize: 13 }}>— {s.desc}</span>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
};

const OrderTab = () => {
  const [step, setStep] = useState(0);

  const alur = [
    {
      icon: "📲", title: "Pelanggan Hubungi",
      desc: "Via WA, DM IG, atau komen. Sapa ramah, tanya kebutuhan mereka.",
      action: "Template: 'Halo Kak! Ada yang bisa saya bantu? 😊'"
    },
    {
      icon: "📋", title: "Konfirmasi Order",
      desc: "Catat nama, produk, jumlah, alamat lengkap & kode pos.",
      action: "Gunakan template form order di bawah"
    },
    {
      icon: "🚚", title: "Cek Ongkir",
      desc: "Buka cek ongkir di JNT/Sicepat. Konfirmasi total ke pelanggan.",
      action: "App: JNT Express, Sicepat, atau web rajaongkir.com"
    },
    {
      icon: "💳", title: "Kirim Invoice",
      desc: "Kirim rincian harga produk + ongkir + total yang harus dibayar.",
      action: "Copy template invoice di tab Katalog"
    },
    {
      icon: "✅", title: "Konfirmasi Bayar",
      desc: "Minta kirim bukti transfer. Cek rekening/QRIS sebelum proses.",
      action: "Jangan kirim barang sebelum pembayaran terkonfirmasi!"
    },
    {
      icon: "📦", title: "Proses & Kirim",
      desc: "Kemas rapi, foto paket sebelum kirim. Share nomor resi.",
      action: "Tambahkan thank you card atau stiker → kesan profesional"
    },
    {
      icon: "⭐", title: "Follow Up & Review",
      desc: "2-3 hari setelah terima, tanya kepuasan pelanggan & minta review.",
      action: "Template: 'Kak, paketnya sudah sampai? Cocok gak? 😊'"
    },
  ];

  const tools = [
    { name: "QRIS", icon: "📱", desc: "Terima pembayaran dari semua e-wallet & bank. Daftar di BRI/BCA/GoPay for Business", gratis: true },
    { name: "Google Sheets", icon: "📊", desc: "Catat semua order, stok, dan keuangan. Template gratis tersedia", gratis: true },
    { name: "WhatsApp Business", icon: "💬", desc: "Auto-reply, label kontak, katalog produk built-in", gratis: true },
    { name: "Notion", icon: "📝", desc: "Database pelanggan, to-do list, dan catatan bisnis", gratis: true },
    { name: "Canva", icon: "🎨", desc: "Desain konten, katalog, dan story IG", gratis: true },
    { name: "Linktree", icon: "🔗", desc: "Satu link untuk semua channel penjualan", gratis: true },
  ];

  return (
    <div>
      <SectionTitle icon="💳" title="Sistem Order & Pembayaran" sub="Alur sederhana yang bisa dijalankan 100% dari HP" />

      <Card>
        <div style={{ fontWeight: 800, fontSize: 15, color: "#1a1a2e", marginBottom: 14 }}>🔄 Alur Order 7 Langkah</div>
        {alur.map((a, i) => (
          <div
            key={i}
            onClick={() => setStep(step === i ? -1 : i)}
            style={{
              display: "flex", gap: 14, cursor: "pointer",
              padding: "12px 0",
              borderBottom: i < alur.length - 1 ? "1px solid #f3f4f6" : "none",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
              <div style={{
                width: 40, height: 40, borderRadius: "50%",
                background: step === i ? "#f97316" : "#fff7ed",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, flexShrink: 0,
                border: step === i ? "2px solid #f97316" : "2px solid #fde8d0",
                transition: "all .2s"
              }}>
                {a.icon}
              </div>
              {i < alur.length - 1 && <div style={{ width: 2, height: 12, background: "#f3f4f6", margin: "3px 0" }} />}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: "#1a1a2e" }}>
                  <span style={{ color: "#f97316", marginRight: 6 }}>#{i + 1}</span>{a.title}
                </div>
                <span style={{ color: "#94a3b8", fontSize: 12 }}>{step === i ? "▲" : "▼"}</span>
              </div>
              <div style={{ fontSize: 13, color: "#6b7280", marginTop: 3 }}>{a.desc}</div>
              {step === i && (
                <div style={{ background: "#fff7ed", borderRadius: 8, padding: "8px 12px", marginTop: 8, fontSize: 13, color: "#9a3412", fontWeight: 600 }}>
                  💡 {a.action}
                </div>
              )}
            </div>
          </div>
        ))}
      </Card>

      <Card>
        <div style={{ fontWeight: 800, fontSize: 15, color: "#1a1a2e", marginBottom: 14 }}>🛠️ Tools GRATIS yang Wajib Dipakai</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {tools.map((t, i) => (
            <div key={i} style={{ background: "#f9fafb", borderRadius: 10, padding: "12px 14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ fontSize: 20 }}>{t.icon}</div>
                <Badge color="green">GRATIS</Badge>
              </div>
              <div style={{ fontWeight: 700, fontSize: 13, color: "#1a1a2e", margin: "6px 0 4px" }}>{t.name}</div>
              <div style={{ fontSize: 12, color: "#6b7280", lineHeight: 1.5 }}>{t.desc}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <div style={{ fontWeight: 800, fontSize: 15, color: "#1a1a2e", marginBottom: 14 }}>📋 Template Form Order</div>
        <CopyBox
          label="Kirim ke pelanggan"
          text={`📝 *FORM ORDER [NAMA TOKO]*

Halo Kak! Mohon isi data berikut ya:

Nama lengkap  : 
No. HP        : 
Alamat lengkap: 
Kota          : 
Kode pos      : 
Kurir pilihan : JNT / Sicepat / J&T Express

Produk yang dipesan:
1. [Nama produk] × [qty] pcs

Kalau sudah lengkap, saya langsung cek ongkir dan kirim totalnya ya Kak 🙏`}
        />
      </Card>

      <Card style={{ background: "linear-gradient(135deg,#ecfdf5,#d1fae5)", border: "1.5px solid #6ee7b7" }}>
        <div style={{ fontWeight: 800, color: "#065f46", fontSize: 14, marginBottom: 12 }}>💡 Template Sistem Catatan Keuangan Harian</div>
        <CopyBox
          label="Copy ke Google Sheets / Notes"
          text={`TANGGAL | NAMA | PRODUK | QTY | HARGA | ONGKIR | TOTAL | STATUS BAYAR | STATUS KIRIM | RESI | PROFIT`}
        />
        <div style={{ fontSize: 12, color: "#065f46", marginTop: 8 }}>
          Buka Google Sheets → Buat tabel dengan kolom di atas → Isi setiap ada order masuk
        </div>
      </Card>
    </div>
  );
};

const ScaleUpTab = () => {
  const [activePhase, setActivePhase] = useState(0);

  const phases = [
    {
      label: "Fase 1",
      range: "Rp0 → Rp5 Juta/bln",
      durasi: "Bulan 1–2",
      color: "#6366f1",
      bg: "#ede9fe",
      targets: [
        "Validasi 1-2 produk terlaris",
        "Bangun 100+ kontak WA aktif",
        "Dapet 10-15 pelanggan repeat",
        "Net profit minimal Rp1.5 juta/bln",
      ],
      actions: [
        "Jual ke lingkaran terdekat dulu (keluarga, teman, teman teman)",
        "Buat story IG & WA setiap hari",
        "Minta testimoni setiap selesai transaksi",
        "Investasikan kembali profit untuk tambah stok",
      ]
    },
    {
      label: "Fase 2",
      range: "Rp5 Juta → Rp20 Juta/bln",
      durasi: "Bulan 3–5",
      color: "#f97316",
      bg: "#fff7ed",
      targets: [
        "Punya 3-5 produk andalan",
        "300+ kontak WA aktif",
        "Mulai punya reseller bawah",
        "Net profit Rp6-7 juta/bln",
      ],
      actions: [
        "Rekrut 3-5 reseller bawah (bagi katalog & harga khusus)",
        "Buat konten TikTok 3x seminggu",
        "Nego harga ke supplier dengan volume lebih besar",
        "Buka pre-order untuk kurangi modal stok",
      ]
    },
    {
      label: "Fase 3",
      range: "Rp20 Juta → Rp50 Juta/bln",
      durasi: "Bulan 6–12",
      color: "#10b981",
      bg: "#ecfdf5",
      targets: [
        "10-15 reseller aktif di bawah kamu",
        "Buka toko di Shopee/Tokopedia",
        "Iklan FB/IG Ads minimal",
        "Net profit Rp15-20 juta/bln",
      ],
      actions: [
        "Buka program reseller dengan sistem tier (Rp200K/bulan)",
        "Jalankan Google Ads & FB Ads (mulai Rp50K/hari)",
        "Kolaborasi dengan kreator konten mikro",
        "Pertimbangkan private label produk sendiri",
      ]
    },
  ];

  const metrics = [
    { label: "Target Penjualan/Hari", val: "Rp1.7 juta", sub: "(untuk Rp50 juta/bln)", icon: "📈" },
    { label: "Jumlah Reseller Bawah", val: "15 orang", sub: "@ Rp3 juta/bln = Rp45 juta", icon: "👥" },
    { label: "Produk Aktif", val: "5–8 SKU", sub: "1-2 hero product", icon: "📦" },
    { label: "Konversi Chat", val: "30-40%", sub: "10 chat = 3-4 order", icon: "💬" },
  ];

  return (
    <div>
      <SectionTitle icon="🚀" title="Roadmap Scale Up" sub="Dari Rp5 Juta ke Rp50 Juta dalam 12 bulan" />

      <Card style={{ background: "#1a1a2e", border: "none", marginBottom: 20 }}>
        <div style={{ color: "#f97316", fontWeight: 800, fontSize: 14, marginBottom: 14, textAlign: "center" }}>
          🎯 Target Metrik di Rp50 Juta/Bulan
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {metrics.map((m, i) => (
            <div key={i} style={{ background: "#0f172a", borderRadius: 12, padding: "14px" }}>
              <div style={{ fontSize: 20, marginBottom: 6 }}>{m.icon}</div>
              <div style={{ color: "#f97316", fontSize: 18, fontWeight: 900 }}>{m.val}</div>
              <div style={{ color: "#fff", fontSize: 12, fontWeight: 700, marginTop: 2 }}>{m.label}</div>
              <div style={{ color: "#64748b", fontSize: 11, marginTop: 2 }}>{m.sub}</div>
            </div>
          ))}
        </div>
      </Card>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {phases.map((p, i) => (
          <button
            key={i}
            onClick={() => setActivePhase(i)}
            style={{
              flex: 1, padding: "8px 4px", borderRadius: 10, cursor: "pointer",
              border: activePhase === i ? `2px solid ${p.color}` : "2px solid #f3f4f6",
              background: activePhase === i ? p.bg : "#f9fafb",
              color: activePhase === i ? p.color : "#6b7280",
              fontWeight: 800, fontSize: 12,
              transition: "all .2s"
            }}
          >
            {p.label}<br /><span style={{ fontSize: 10, fontWeight: 500 }}>{p.durasi}</span>
          </button>
        ))}
      </div>

      <Card style={{ border: `2px solid ${phases[activePhase].color}`, background: phases[activePhase].bg }}>
        <div style={{ fontWeight: 900, fontSize: 16, color: phases[activePhase].color, marginBottom: 4 }}>
          {phases[activePhase].label}: {phases[activePhase].range}
        </div>
        <div style={{ color: "#6b7280", fontSize: 13, marginBottom: 16 }}>{phases[activePhase].durasi}</div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: "#1a1a2e", marginBottom: 10 }}>🎯 Target yang Harus Tercapai:</div>
          {phases[activePhase].targets.map((t, i) => (
            <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 8 }}>
              <span style={{ color: phases[activePhase].color, fontSize: 14 }}>◆</span>
              <span style={{ fontSize: 13, color: "#374151" }}>{t}</span>
            </div>
          ))}
        </div>

        <div>
          <div style={{ fontWeight: 700, fontSize: 13, color: "#1a1a2e", marginBottom: 10 }}>⚡ Aksi yang Harus Dilakukan:</div>
          {phases[activePhase].actions.map((a, i) => (
            <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 8 }}>
              <span style={{ background: phases[activePhase].color, color: "#fff", borderRadius: 4, padding: "1px 7px", fontSize: 11, fontWeight: 800, minWidth: 20, textAlign: "center" }}>{i + 1}</span>
              <span style={{ fontSize: 13, color: "#374151" }}>{a}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <div style={{ fontWeight: 800, fontSize: 15, color: "#1a1a2e", marginBottom: 14 }}>📅 Rutinitas Harian Reseller Sukses</div>
        {[
          { waktu: "07.00", aktivitas: "Cek order masuk semalam, balas semua pesan", icon: "📬" },
          { waktu: "09.00", aktivitas: "Upload konten (story WA + IG, atau post feed)", icon: "📸" },
          { waktu: "12.00", aktivitas: "Kirim paket ke ekspedisi + foto resi", icon: "📦" },
          { waktu: "15.00", aktivitas: "Riset produk baru atau pantau kompetitor", icon: "🔍" },
          { waktu: "19.00", aktivitas: "Broadcast promo ke kontak WA (max 2x/minggu)", icon: "📢" },
          { waktu: "21.00", aktivitas: "Catat keuangan harian + evaluasi", icon: "📊" },
        ].map((r, i) => (
          <div key={i} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: i < 5 ? "1px solid #f3f4f6" : "none", alignItems: "center" }}>
            <div style={{ background: "#fff7ed", borderRadius: 8, padding: "6px 8px", minWidth: 52, textAlign: "center", fontSize: 12, fontWeight: 800, color: "#f97316" }}>
              {r.waktu}
            </div>
            <div style={{ fontSize: 18 }}>{r.icon}</div>
            <div style={{ fontSize: 13, color: "#374151" }}>{r.aktivitas}</div>
          </div>
        ))}
      </Card>

      <Card style={{ background: "linear-gradient(135deg,#fff7ed,#ffedd5)", border: "2px solid #f97316" }}>
        <div style={{ fontWeight: 800, color: "#9a3412", fontSize: 15, marginBottom: 12, textAlign: "center" }}>
          💡 Proyeksi Penghasilan Realistis
        </div>
        {[
          { bln: "Bln 1-2", omzet: "Rp2–5 juta", profit: "Rp600K–1.5 juta", catatan: "Fase belajar & validasi" },
          { bln: "Bln 3-4", omzet: "Rp5–15 juta", profit: "Rp1.5–4.5 juta", catatan: "Mulai ada reseller bawah" },
          { bln: "Bln 5-6", omzet: "Rp15–25 juta", profit: "Rp4.5–7.5 juta", catatan: "Sistem mulai berjalan" },
          { bln: "Bln 7-12", omzet: "Rp25–50 juta", profit: "Rp7.5–20 juta", catatan: "Scale up agresif" },
        ].map((p, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: i < 3 ? "1px solid #fde8d0" : "none", gap: 8 }}>
            <div style={{ fontWeight: 700, fontSize: 13, color: "#9a3412", minWidth: 60 }}>{p.bln}</div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 12, color: "#6b7280" }}>Omzet</div>
              <div style={{ fontWeight: 700, fontSize: 13, color: "#1a1a2e" }}>{p.omzet}</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 12, color: "#6b7280" }}>Net Profit</div>
              <div style={{ fontWeight: 700, fontSize: 13, color: "#10b981" }}>{p.profit}</div>
            </div>
            <div style={{ fontSize: 11, color: "#b45309", textAlign: "right", maxWidth: 90 }}>{p.catatan}</div>
          </div>
        ))}
      </Card>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState("riset");

  const renderTab = () => {
    switch (activeTab) {
      case "riset": return <RisetTab />;
      case "negosiasi": return <NegosiasiTab />;
      case "katalog": return <KatalogTab />;
      case "order": return <OrderTab />;
      case "scaleup": return <ScaleUpTab />;
      default: return null;
    }
  };

  return (
    <div style={{ fontFamily: "'Sora', 'Segoe UI', sans-serif", background: "#f8fafc", minHeight: "100vh", maxWidth: 480, margin: "0 auto" }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg,#1a1a2e 0%,#16213e 60%,#0f3460 100%)",
        padding: "28px 20px 24px",
        position: "relative", overflow: "hidden"
      }}>
        <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, borderRadius: "50%", background: "#f97316", opacity: 0.12 }} />
        <div style={{ position: "absolute", bottom: -20, left: -20, width: 80, height: 80, borderRadius: "50%", background: "#f97316", opacity: 0.08 }} />

        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <div style={{ background: "#f97316", borderRadius: 14, width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🛍️</div>
          <div>
            <div style={{ color: "#fff", fontWeight: 900, fontSize: 18, lineHeight: 1.2 }}>Sistem Bisnis Reseller</div>
            <div style={{ color: "#f97316", fontSize: 12, fontWeight: 600 }}>Modal Rp500K → Target Rp50 Juta/Bln</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          {[
            { label: "Modal Awal", val: "Rp500K" },
            { label: "Target Profit", val: "Rp35 Juta" },
            { label: "Waktu", val: "12 Bln" },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, background: "rgba(255,255,255,0.08)", borderRadius: 10, padding: "10px 8px", textAlign: "center" }}>
              <div style={{ color: "#f97316", fontWeight: 900, fontSize: 14 }}>{s.val}</div>
              <div style={{ color: "#94a3b8", fontSize: 10, marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{
        background: "#fff", borderBottom: "2px solid #f3f4f6",
        display: "flex", overflowX: "auto", gap: 0,
        position: "sticky", top: 0, zIndex: 100,
        boxShadow: "0 2px 12px #0001"
      }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            style={{
              flex: "0 0 auto", padding: "14px 16px",
              border: "none", background: "none", cursor: "pointer",
              fontWeight: 700, fontSize: 12, fontFamily: "inherit",
              color: activeTab === t.id ? "#f97316" : "#9ca3af",
              borderBottom: activeTab === t.id ? "3px solid #f97316" : "3px solid transparent",
              transition: "all .2s", whiteSpace: "nowrap"
            }}
          >
            {t.short}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: "20px 16px 40px" }}>
        {renderTab()}
      </div>

      {/* Footer */}
      <div style={{ background: "#1a1a2e", padding: "16px 20px", textAlign: "center" }}>
        <div style={{ color: "#64748b", fontSize: 11 }}>
          🔥 Konsisten adalah kunci — jalankan sistem ini setiap hari
        </div>
        <div style={{ color: "#f97316", fontWeight: 700, fontSize: 12, marginTop: 4 }}>
          Rp50 Juta/bulan bukan mimpi, asal sistemnya bener ✅
        </div>
      </div>
    </div>
  );
}
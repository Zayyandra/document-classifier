const metrics = [
  { label: "Val. Accuracy", value: "99.44%", icon: "ti-target",    color: "#16a34a", bg: "#f0fdf4" },
  { label: "Macro F1",      value: "0.9944", icon: "ti-chart-bar", color: "#1e40af", bg: "#eff6ff" },
  { label: "Dataset",       value: "2.388",  icon: "ti-database",  color: "#7c3aed", bg: "#f5f3ff" },
  { label: "Inferensi",     value: "~150ms", icon: "ti-bolt",      color: "#b45309", bg: "#fffbeb" },
];

const classMetrics = [
  { key: "KTP",      recall: 100.0, precision: 99.24, f1: 99.62, icon: "ti-id",               color: "#1d4ed8", bg: "#eff6ff" },
  { key: "SIM",      recall: 100.0, precision: 100.0, f1: 100.0, icon: "ti-steering-wheel",   color: "#16a34a", bg: "#f0fdf4" },
  { key: "Passport", recall: 98.45, precision: 99.22, f1: 98.83, icon: "ti-world",            color: "#7c3aed", bg: "#f5f3ff" },
  { key: "Other",    recall: 99.30, precision: 100.0, f1: 99.30, icon: "ti-file-description", color: "#b45309", bg: "#fffbeb" },
];

const arch = [
  ["Base model",  "MobileNetV2 (224×224, 3 channel)"],
  ["Pretrained",  "ImageNet (weights frozen: block 1–12)"],
  ["Fine-tuning", "30 layer terakhir MobileNetV2 (block 13–16)"],
  ["Head",        "GAP → BN → Dense(512, ReLU) → Dropout(0.4) → Softmax(4)"],
  ["Optimizer",   "Adam (fase 1: lr=5e-4 via KerasTuner)"],
  ["Loss",        "Categorical Crossentropy"],
  ["Epochs",      "10 (feature extraction) + 5 (fine-tuning)"],
  ["Framework",   "TensorFlow / Keras 3"],
];

export default function AboutPage() {
  return (
    <main style={{ flex: 1, padding: 16, overflowY: "auto" }}>
      <div style={{ maxWidth: 680, margin: "0 auto" }}>

        {/* Tujuan */}
        <div style={{
          background: "#eff6ff", border: "1px solid #bfdbfe",
          borderRadius: 10, padding: "14px 16px", marginBottom: 18,
          display: "flex", gap: 12, alignItems: "flex-start",
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8, flexShrink: 0,
            background: "white", border: "1px solid #bfdbfe",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <i className="ti ti-shield-check" style={{ fontSize: 16, color: "#1e40af" }} />
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#1e40af", marginBottom: 4 }}>Tujuan Sistem</p>
            <p style={{ fontSize: 12, color: "#1e3a8a", lineHeight: 1.7 }}>
              Sistem ini dirancang sebagai <strong>alat bantu klasifikasi otomatis dokumen identitas</strong> pada
              layanan digital. Dengan scan kamera atau upload foto dokumen, sistem mendeteksi jenis dokumen —
              KTP, SIM, Paspor, atau Other — secara instan menggunakan deep learning.
            </p>
          </div>
        </div>

        {/* Tentang model */}
        <div style={{ marginBottom: 18 }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", letterSpacing: "-0.01em", marginBottom: 4 }}>
            Tentang Model
          </h2>
          <p style={{ fontSize: 12, color: "#64748b", lineHeight: 1.7 }}>
            Klasifikasi dokumen identitas berbasis transfer learning MobileNetV2 dengan hyperparameter tuning
            (KerasTuner), dilatih dalam dua fase: feature extraction (10 epoch) dan fine-tuning (5 epoch)
            pada dataset 2.388 gambar dari Kaggle.
          </p>
        </div>

        {/* Metric cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
          {metrics.map(({ label, value, icon, color, bg }) => (
            <div key={label} style={{ background: "white", border: "1px solid #f1f5f9", borderRadius: 10, padding: 12 }}>
              <div style={{
                width: 30, height: 30, borderRadius: 8, background: bg,
                display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 8,
              }}>
                <i className={`ti ${icon}`} style={{ fontSize: 15, color }} />
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", letterSpacing: "-0.02em" }}>{value}</div>
              <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Per-class performance */}
        <div style={{ background: "white", border: "1px solid #f1f5f9", borderRadius: 10, padding: 14, marginBottom: 12 }}>
          <p style={{ fontSize: 10, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.08em", marginBottom: 14 }}>
            PERFORMA PER KELAS (DATA VALIDASI)
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {classMetrics.map(({ key, recall, precision, f1, icon, color, bg }) => (
              <div key={key}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <div style={{
                    width: 26, height: 26, borderRadius: 6, background: bg,
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <i className={`ti ${icon}`} style={{ fontSize: 13, color }} />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#0f172a", width: 64 }}>{key}</span>
                  <div style={{ display: "flex", gap: 10, marginLeft: "auto", flexWrap: "wrap" }}>
                    <span style={{ fontSize: 10, color: "#94a3b8" }}>Recall <strong style={{ color: "#0f172a" }}>{recall}%</strong></span>
                    <span style={{ fontSize: 10, color: "#94a3b8" }}>Precision <strong style={{ color: "#0f172a" }}>{precision}%</strong></span>
                    <span style={{ fontSize: 10, color: "#94a3b8" }}>F1 <strong style={{ color }}>{f1}%</strong></span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 4, paddingLeft: 34 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 9, color: "#94a3b8", marginBottom: 2 }}>Recall</div>
                    <div style={{ height: 5, background: "#f1f5f9", borderRadius: 3 }}>
                      <div style={{ width: `${recall}%`, height: 5, background: color, borderRadius: 3 }} />
                    </div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 9, color: "#94a3b8", marginBottom: 2 }}>F1-Score</div>
                    <div style={{ height: 5, background: "#f1f5f9", borderRadius: 3 }}>
                      <div style={{ width: `${f1}%`, height: 5, background: color, borderRadius: 3, opacity: 0.5 }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Arsitektur */}
        <div style={{ background: "white", border: "1px solid #f1f5f9", borderRadius: 10, padding: 14 }}>
          <p style={{ fontSize: 10, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.08em", marginBottom: 12 }}>
            ARSITEKTUR MODEL
          </p>
          {arch.map(([k, v], i) => (
            <div key={k} style={{
              display: "flex", justifyContent: "space-between", alignItems: "flex-start",
              padding: "7px 0", borderBottom: i < arch.length - 1 ? "1px solid #f8fafc" : "none", gap: 12,
            }}>
              <span style={{ fontSize: 11, color: "#94a3b8", flexShrink: 0 }}>{k}</span>
              <span style={{ fontSize: 11, fontWeight: 500, color: "#0f172a", textAlign: "right", lineHeight: 1.5 }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
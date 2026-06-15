import { useEffect } from "react";
import { DOC_TYPES, CONFIDENCE_THRESHOLD } from "../constants";

function speak(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = "id-ID";
  utt.rate = 0.95;
  window.speechSynthesis.speak(utt);
}

export default function ResultCard({ result, previewUrl }) {
  if (!result) return null;
  const { prediction, all_confidences, file_info, process_time_ms, from_cache } = result;

  const isUnknown =
    prediction.confidence < CONFIDENCE_THRESHOLD ||
    (prediction.class === "Other" && prediction.confidence < 95);

  const doc = isUnknown
    ? { color: "#dc2626", bg: "#fef2f2", border: "#fecaca", icon: "ti-alert-triangle", label: "Tidak Dikenali" }
    : DOC_TYPES.find((d) => d.key === prediction.class) || DOC_TYPES[3];

  const ttsText = isUnknown
    ? "Dokumen tidak dikenali. Confidence terlalu rendah. Pastikan foto jelas dan coba lagi."
    : `Dokumen terdeteksi: ${prediction.label}. Tingkat keyakinan: ${prediction.confidence} persen.`;

  useEffect(() => {
    speak(ttsText);
  }, [ttsText]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {/* Tombol aksesibilitas */}
      <div style={{ display: "flex", gap: 8 }}>
        <button
          onClick={() => speak(ttsText)}
          aria-label="Ulangi hasil klasifikasi dengan suara"
          style={{
            display: "flex", alignItems: "center", gap: 6,
            padding: "7px 14px", borderRadius: 7,
            background: "#eff6ff", border: "1px solid #bfdbfe",
            color: "#1e40af", fontSize: 12, fontWeight: 600, cursor: "pointer",
          }}
        >
          <i className="ti ti-volume" style={{ fontSize: 14 }} />
          Ulangi Suara
        </button>
        <button
          onClick={() => window.speechSynthesis?.cancel()}
          aria-label="Hentikan suara"
          style={{
            display: "flex", alignItems: "center", gap: 6,
            padding: "7px 14px", borderRadius: 7,
            background: "#f8fafc", border: "1px solid #e2e8f0",
            color: "#64748b", fontSize: 12, fontWeight: 600, cursor: "pointer",
          }}
        >
          <i className="ti ti-volume-off" style={{ fontSize: 14 }} />
          Hentikan
        </button>
      </div>

      <div style={{ display: "grid", gap: 10 }} className="result-grid">
        {/* Kolom kiri */}
        <div
          role="region"
          aria-label="Hasil klasifikasi dokumen"
          style={{
            background: "white", borderRadius: 10,
            border: "1px solid #f1f5f9", borderLeft: `3px solid ${doc.color}`,
            padding: "16px",
          }}
        >
          <p style={{ fontSize: 10, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.08em", marginBottom: 12 }}>
            HASIL UTAMA
          </p>

          {isUnknown && (
            <div style={{
              display: "flex", alignItems: "flex-start", gap: 8,
              padding: "10px 12px", borderRadius: 8, marginBottom: 14,
              background: "#fef2f2", border: "1px solid #fecaca",
            }}>
              <i className="ti ti-alert-triangle" style={{ fontSize: 16, color: "#dc2626", flexShrink: 0, marginTop: 1 }} />
              <div>
                <p style={{ fontSize: 12, fontWeight: 700, color: "#dc2626", marginBottom: 2 }}>
                  Dokumen Tidak Dikenali
                </p>
                <p style={{ fontSize: 11, color: "#b91c1c", lineHeight: 1.5 }}>
                  Gambar tidak terdeteksi sebagai dokumen identitas yang valid.
                  Pastikan foto jelas, tidak blur, dan memperlihatkan seluruh dokumen.
                </p>
              </div>
            </div>
          )}

          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            {previewUrl ? (
              <img
                src={previewUrl}
                alt={`Preview dokumen yang diklasifikasi sebagai ${isUnknown ? "tidak dikenali" : prediction.label}`}
                style={{ width: 52, height: 40, objectFit: "cover", borderRadius: 6, border: "1px solid #f1f5f9", flexShrink: 0 }}
              />
            ) : (
              <div style={{
                width: 52, height: 40, borderRadius: 6, flexShrink: 0,
                background: doc.bg, border: `1px solid ${doc.border}`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <i className={`ti ${doc.icon}`} style={{ fontSize: 20, color: doc.color }} />
              </div>
            )}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 3 }}>
                <span style={{
                  fontSize: 10, padding: "2px 7px",
                  background: doc.bg, color: doc.color,
                  border: `1px solid ${doc.border}`, borderRadius: 4, fontWeight: 600,
                }}>
                  {isUnknown ? "UNKNOWN" : prediction.class}
                </span>
                {from_cache && (
                  <span style={{
                    fontSize: 10, padding: "2px 7px",
                    background: "#fffbeb", color: "#b45309",
                    border: "1px solid #fde68a", borderRadius: 4,
                  }}>Cache</span>
                )}
              </div>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", letterSpacing: "-0.01em" }}>
                {isUnknown ? "Bukan Dokumen Identitas" : prediction.label}
              </p>
            </div>
          </div>

          <div style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 5 }}>
              <span style={{ fontSize: 11, color: "#94a3b8" }}>Confidence Score</span>
              <span style={{ fontSize: 22, fontWeight: 700, color: doc.color, letterSpacing: "-0.02em" }}>
                {prediction.confidence}%
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={prediction.confidence}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Confidence ${prediction.confidence} persen`}
              style={{ height: 5, background: "#f1f5f9", borderRadius: 3 }}
            >
              <div style={{
                width: `${prediction.confidence}%`, height: 5,
                background: doc.color, borderRadius: 3, transition: "width 0.8s ease",
              }} />
            </div>
          </div>

          <div style={{
            display: "inline-flex", alignItems: "center", gap: 5,
            padding: "4px 10px", borderRadius: 6,
            background: doc.bg, border: `1px solid ${doc.border}`,
            fontSize: 11, fontWeight: 500, color: doc.color,
          }}>
            <i className={`ti ${isUnknown ? "ti-alert-circle" : "ti-circle-check"}`} style={{ fontSize: 12 }} />
            {isUnknown ? "Confidence Rendah" : prediction.confidence_level}
          </div>

          <div style={{ marginTop: 12, paddingTop: 10, borderTop: "1px solid #f8fafc", fontSize: 10, color: "#94a3b8" }}>
            {file_info.filename} · {file_info.size_kb} KB · {process_time_ms}ms
          </div>
        </div>

        {/* Kolom kanan */}
        <div
          role="region"
          aria-label="Distribusi confidence semua kelas"
          style={{ background: "white", borderRadius: 10, border: "1px solid #f1f5f9", padding: "16px" }}
        >
          <p style={{ fontSize: 10, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.08em", marginBottom: 14 }}>
            DISTRIBUSI CONFIDENCE
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {DOC_TYPES.map(({ key, label, icon, color, bg, border }) => {
              const pct = all_confidences?.[key] ?? 0;
              const isTop = key === prediction.class;
              const barColor = isUnknown ? "#e2e8f0" : isTop ? color : "#e2e8f0";
              return (
                <div key={key} aria-label={`${key}: ${pct} persen`}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 5 }}>
                    <div style={{
                      width: 22, height: 22, borderRadius: 5, flexShrink: 0,
                      background: !isUnknown && isTop ? bg : "#f8fafc",
                      border: !isUnknown && isTop ? `1px solid ${border}` : "1px solid #f1f5f9",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <i className={`ti ${icon}`} style={{ fontSize: 12, color: !isUnknown && isTop ? color : "#cbd5e1" }} />
                    </div>
                    <span style={{
                      fontSize: 11, flex: 1,
                      color: !isUnknown && isTop ? "#0f172a" : "#94a3b8",
                      fontWeight: !isUnknown && isTop ? 600 : 400,
                    }}>
                      {key}
                      {!isUnknown && isTop && (
                        <span style={{
                          marginLeft: 5, fontSize: 9, padding: "1px 4px",
                          background: bg, color, border: `1px solid ${border}`,
                          borderRadius: 3, fontWeight: 700,
                        }}>✓</span>
                      )}
                    </span>
                    <span style={{
                      fontSize: 11, fontWeight: !isUnknown && isTop ? 700 : 400,
                      color: !isUnknown && isTop ? "#0f172a" : "#94a3b8",
                      flexShrink: 0, minWidth: 36, textAlign: "right",
                    }}>
                      {pct}%
                    </span>
                  </div>
                  <div style={{ height: 4, background: "#f1f5f9", borderRadius: 2, marginLeft: 28 }}>
                    <div style={{
                      width: `${pct}%`, height: 4,
                      background: barColor, borderRadius: 2, transition: "width 0.6s ease",
                    }} />
                  </div>
                </div>
              );
            })}
          </div>

          {isUnknown && (
            <div style={{
              marginTop: 14, paddingTop: 12, borderTop: "1px solid #f1f5f9",
              fontSize: 10, color: "#94a3b8", lineHeight: 1.6,
            }}>
              <i className="ti ti-info-circle" style={{ fontSize: 11, marginRight: 4 }} />
              Confidence di bawah threshold {CONFIDENCE_THRESHOLD}%. Coba ulangi dengan foto yang lebih jelas.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
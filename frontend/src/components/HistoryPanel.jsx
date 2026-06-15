import { DOC_TYPES } from "../constants";

export default function HistoryPanel({ history, setHistory }) {
  const stats = DOC_TYPES.map((doc) => ({
    ...doc,
    count: history.filter((h) => h.prediction.class === doc.key).length,
  }));

  if (history.length === 0)
    return (
      <main
        style={{
          flex: 1,
          overflowY: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ textAlign: "center", padding: 24 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "#f1f5f9",
              border: "1px solid #e2e8f0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 10px",
            }}
          >
            <i
              className="ti ti-history"
              style={{ fontSize: 20, color: "#cbd5e1" }}
            />
          </div>
          <p
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "#374151",
              marginBottom: 4,
            }}
          >
            Belum ada riwayat
          </p>
          <p style={{ fontSize: 12, color: "#94a3b8" }}>
            Scan atau upload dokumen di halaman Classifier untuk mulai
          </p>
        </div>
      </main>
    );

  return (
    <main style={{ flex: 1, padding: 16, overflowY: "auto" }}>
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <div>
            <h2
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: "#0f172a",
                letterSpacing: "-0.01em",
              }}
            >
              Riwayat Prediksi
            </h2>
            <p style={{ fontSize: 11, color: "#94a3b8", marginTop: 1 }}>
              {history.length} dokumen tersimpan
            </p>
          </div>
          <button
            onClick={() => setHistory([])}
            style={{
              fontSize: 11,
              color: "#dc2626",
              fontWeight: 500,
              background: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 4,
              padding: "6px 10px",
              borderRadius: 6,
              border: "1px solid #fecaca",
            }}
          >
            <i className="ti ti-trash" style={{ fontSize: 12 }} />
            Hapus semua
          </button>
        </div>

        {/* Stats — lebih compact */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr 1fr",
            gap: 6,
            marginBottom: 12,
          }}
        >
          {stats.map(({ key, icon, color, bg, border, count }) => (
            <div
              key={key}
              style={{
                background: count > 0 ? bg : "white",
                border: `1px solid ${count > 0 ? border : "#f1f5f9"}`,
                borderRadius: 8,
                padding: "10px 12px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 6,
                  flexShrink: 0,
                  background: count > 0 ? "white" : "#f8fafc",
                  border: `1px solid ${count > 0 ? border : "#f1f5f9"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <i
                  className={`ti ${icon}`}
                  style={{ fontSize: 12, color: count > 0 ? color : "#cbd5e1" }}
                />
              </div>
              <div>
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: count > 0 ? color : "#94a3b8",
                    letterSpacing: "-0.02em",
                    lineHeight: 1,
                  }}
                >
                  {count}
                </div>
                <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 1 }}>
                  {key}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* List */}
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {history.map((item, i) => {
            const doc =
              DOC_TYPES.find((d) => d.key === item.prediction.class) ||
              DOC_TYPES[3];
            return (
              <div
                key={i}
                style={{
                  background: "white",
                  border: "1px solid #f1f5f9",
                  borderLeft: `3px solid ${doc.color}`,
                  borderRadius: 8,
                  padding: "10px 12px",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  transition: "box-shadow 0.15s",
                }}
              >
                {item.previewUrl ? (
                  <img
                    src={item.previewUrl}
                    alt=""
                    style={{
                      width: 40,
                      height: 30,
                      objectFit: "cover",
                      borderRadius: 4,
                      flexShrink: 0,
                      border: "1px solid #f1f5f9",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: 40,
                      height: 30,
                      borderRadius: 4,
                      flexShrink: 0,
                      background: doc.bg,
                      border: `1px solid ${doc.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <i
                      className={`ti ${doc.icon}`}
                      style={{ fontSize: 14, color: doc.color }}
                    />
                  </div>
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#0f172a",
                      marginBottom: 1,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.file_info.filename}
                  </p>
                  <p style={{ fontSize: 10, color: "#94a3b8" }}>
                    {item.timestamp?.toLocaleTimeString("id-ID", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                    {" · "}
                    {item.file_info.size_kb} KB · {item.process_time_ms}ms
                    {item.from_cache && " · Cache"}
                  </p>
                </div>
                <span
                  style={{
                    fontSize: 10,
                    padding: "3px 8px",
                    background: doc.bg,
                    color: doc.color,
                    border: `1px solid ${doc.border}`,
                    borderRadius: 5,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {item.prediction.class} · {item.prediction.confidence}%
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}

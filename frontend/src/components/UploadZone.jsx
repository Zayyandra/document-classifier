import { useState, useRef, useCallback } from "react";

export default function UploadZone({ onUpload, loading }) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  const handleFile = useCallback((file) => {
    if (!file) return;
    const allowed = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) { alert("Format tidak didukung. Gunakan JPG, PNG, atau WEBP."); return; }
    if (file.size > 10 * 1024 * 1024) { alert("Ukuran maksimal 10MB."); return; }
    onUpload(file);
  }, [onUpload]);

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
      onClick={() => !loading && inputRef.current?.click()}
      style={{
        border: `1.5px dashed ${dragging ? "#1e40af" : "#e2e8f0"}`,
        borderRadius: 12, padding: "28px 24px", textAlign: "center",
        cursor: loading ? "default" : "pointer",
        background: dragging ? "#eff6ff" : "white",
        transition: "all 0.2s",
      }}
    >
      <input ref={inputRef} type="file" accept="image/*" style={{ display: "none" }}
        onChange={(e) => handleFile(e.target.files[0])} />

      <div style={{ position: "relative", width: 56, height: 66, margin: "0 auto 14px" }}>
        <div style={{
          width: 56, height: 66, background: "white",
          border: "2px solid #e2e8f0", borderRadius: 8,
          display: "flex", flexDirection: "column", padding: "8px 7px", gap: 4,
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}>
          <div style={{ height: 5, background: "#e2e8f0", borderRadius: 3, width: "70%" }} />
          <div style={{ height: 5, background: "#e2e8f0", borderRadius: 3, width: "100%" }} />
          <div style={{ height: 5, background: "#e2e8f0", borderRadius: 3, width: "85%" }} />
          <div style={{ width: 22, height: 22, background: "#f1f5f9", borderRadius: 5, margin: "2px auto 0" }} />
          <div style={{ height: 4, background: "#e2e8f0", borderRadius: 3, width: "60%", margin: "0 auto" }} />
        </div>
        <div style={{
          position: "absolute", bottom: -5, right: -5,
          width: 24, height: 24, borderRadius: "50%",
          background: loading ? "#16a34a" : "#1e40af",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
        }}>
          <i className={`ti ${loading ? "ti-loader-2" : "ti-cloud-upload"}`} style={{
            fontSize: 12, color: "white",
            animation: loading ? "spin 1s linear infinite" : "none",
          }} />
        </div>
      </div>

      <p style={{ fontSize: 13, fontWeight: 600, color: "#0f172a", marginBottom: 3 }}>
        {loading ? "Memproses gambar..." : dragging ? "Lepaskan file di sini" : "Upload foto dokumen"}
      </p>
      <p style={{ fontSize: 11, color: "#94a3b8", marginBottom: 14, lineHeight: 1.5 }}>
        {loading ? "Model sedang menganalisis" : "Drag & drop atau klik untuk memilih"}
      </p>
      {!loading && (
        <div style={{ display: "flex", gap: 6, justifyContent: "center", flexWrap: "wrap" }}>
          {["JPG", "PNG", "WEBP"].map((f) => (
            <span key={f} style={{
              fontSize: 10, padding: "2px 7px",
              border: "1px solid #e2e8f0", borderRadius: 4,
              color: "#64748b", fontWeight: 500,
            }}>{f}</span>
          ))}
          <span style={{ fontSize: 11, color: "#94a3b8" }}>· Maks 10MB</span>
        </div>
      )}
    </div>
  );
}
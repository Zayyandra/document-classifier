import { useState } from "react";

const navItems = [
  { key: "classifier", label: "Classifier"    },
  { key: "history",    label: "Riwayat"       },
  { key: "about",      label: "Tentang Model" },
];

export default function Header({ page, setPage, modelLoaded, muted, onToggleMute }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
      height: 48, background: "white",
      borderBottom: "1px solid #f1f5f9",
      display: "flex", alignItems: "center",
      justifyContent: "space-between", padding: "0 20px",
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{
          width: 30, height: 30, borderRadius: 8, background: "#1e40af",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <i className="ti ti-file-certificate" style={{ fontSize: 15, color: "white" }} />
        </div>
        <span style={{ fontSize: 13, fontWeight: 600, color: "#0f172a", letterSpacing: "-0.01em" }}>
          DocID Classifier
        </span>
        <span style={{
          fontSize: 11, color: "#94a3b8",
          borderLeft: "1px solid #e2e8f0", paddingLeft: 8, marginLeft: 2,
        }} className="hide-mobile">
          Sistem Klasifikasi Dokumen
        </span>
      </div>

      {/* Desktop nav */}
      <nav style={{ display: "flex", alignItems: "center", gap: 16 }} className="desktop-nav">
        {navItems.map(({ key, label }) => (
          <button key={key} onClick={() => setPage(key)} style={{
            fontSize: 13,
            color: page === key ? "#0f172a" : "#94a3b8",
            fontWeight: page === key ? 600 : 400,
            background: "none", border: "none", cursor: "pointer", padding: "4px 0",
            borderBottom: page === key ? "2px solid #1e40af" : "2px solid transparent",
            transition: "all 0.15s",
          }}>
            {label}
          </button>
        ))}

        {/* Tombol Mute */}
        <button
          onClick={onToggleMute}
          aria-label={muted ? "Aktifkan suara" : "Matikan suara"}
          title={muted ? "Aktifkan suara" : "Matikan suara"}
          style={{
            display: "flex", alignItems: "center", gap: 5,
            padding: "4px 10px", borderRadius: 20, cursor: "pointer",
            background: muted ? "#fef2f2" : "#f0fdf4",
            border: muted ? "1px solid #fecaca" : "1px solid #bbf7d0",
            fontSize: 11, fontWeight: 500,
            color: muted ? "#dc2626" : "#15803d",
            transition: "all 0.2s",
          }}
        >
          <i className={`ti ${muted ? "ti-volume-off" : "ti-volume"}`} style={{ fontSize: 12 }} />
          {muted ? "Suara off" : "Suara on"}
        </button>

        <div style={{
          display: "flex", alignItems: "center", gap: 5,
          padding: "4px 10px", borderRadius: 20,
          background: modelLoaded ? "#f0fdf4" : "#fef2f2",
          fontSize: 11, fontWeight: 500,
          color: modelLoaded ? "#15803d" : "#dc2626",
        }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: modelLoaded ? "#22c55e" : "#ef4444" }} />
          {modelLoaded ? "Model aktif" : "Offline"}
        </div>
      </nav>

      {/* Mobile right */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }} className="mobile-nav">
        <button
          onClick={onToggleMute}
          aria-label={muted ? "Aktifkan suara" : "Matikan suara"}
          style={{
            width: 28, height: 28, borderRadius: "50%", cursor: "pointer",
            background: muted ? "#fef2f2" : "#f0fdf4",
            border: muted ? "1px solid #fecaca" : "1px solid #bbf7d0",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <i className={`ti ${muted ? "ti-volume-off" : "ti-volume"}`} style={{ fontSize: 13, color: muted ? "#dc2626" : "#15803d" }} />
        </button>
        <div style={{
          display: "flex", alignItems: "center", gap: 4,
          padding: "3px 8px", borderRadius: 20,
          background: modelLoaded ? "#f0fdf4" : "#fef2f2",
          fontSize: 10, fontWeight: 500,
          color: modelLoaded ? "#15803d" : "#dc2626",
        }}>
          <div style={{ width: 5, height: 5, borderRadius: "50%", background: modelLoaded ? "#22c55e" : "#ef4444" }} />
          {modelLoaded ? "Aktif" : "Offline"}
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} style={{
          background: "none", border: "none", cursor: "pointer",
          width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <i className={`ti ${menuOpen ? "ti-x" : "ti-menu-2"}`} style={{ fontSize: 18, color: "#374151" }} />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position: "absolute", top: 48, left: 0, right: 0,
          background: "white", borderBottom: "1px solid #f1f5f9",
          padding: "8px 16px", boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        }}>
          {navItems.map(({ key, label }) => (
            <button key={key} onClick={() => { setPage(key); setMenuOpen(false); }} style={{
              display: "block", width: "100%", textAlign: "left",
              padding: "12px 0", fontSize: 14,
              color: page === key ? "#1e40af" : "#374151",
              fontWeight: page === key ? 600 : 400,
              background: "none", border: "none",
              borderBottom: "1px solid #f8fafc", cursor: "pointer",
            }}>
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
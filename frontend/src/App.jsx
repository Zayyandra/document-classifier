import { useState, useCallback, useRef, useEffect } from "react";
import Header from "./components/Header";
import UploadZone from "./components/UploadZone";
import ResultCard from "./components/ResultCard";
import HistoryPanel from "./components/HistoryPanel";
import AboutPage from "./components/AboutPage";
import { DOC_TYPES, MODEL_INFO, API_BASE } from "./constants";

// State mute global
let _muted = false;

function speak(text) {
  if (!window.speechSynthesis || _muted) return;
  window.speechSynthesis.cancel();

  const trySpeak = () => {
    const voices = window.speechSynthesis.getVoices();
    const utt = new SpeechSynthesisUtterance(text);

    // Prioritas: cari suara Indonesia perempuan yang lebih friendly
    const preferred =
      voices.find((v) => v.name.includes("Google Bahasa Indonesia")) ||
      voices.find(
        (v) => v.lang === "id-ID" && v.name.toLowerCase().includes("female"),
      ) ||
      voices.find((v) => v.lang === "id-ID") ||
      voices.find((v) => v.lang.startsWith("id")) ||
      voices.find((v) => v.name.includes("Google") && v.lang.startsWith("en"));

    if (preferred) utt.voice = preferred;
    utt.lang = "id-ID";
    utt.rate = 0.82; // lebih lambat = lebih jelas
    utt.pitch = 1.15; // sedikit lebih tinggi = lebih friendly
    utt.volume = 1.0;
    window.speechSynthesis.speak(utt);
  };

  // Voices kadang belum load saat pertama kali
  if (window.speechSynthesis.getVoices().length === 0) {
    window.speechSynthesis.onvoiceschanged = () => {
      trySpeak();
    };
  } else {
    trySpeak();
  }
}

/* ─── SIDEBAR ─── */
function Sidebar({ activeKey }) {
  return (
    <aside
      style={{
        width: 220,
        flexShrink: 0,
        background: "white",
        borderRight: "1px solid #f1f5f9",
        padding: "14px 12px",
        display: "flex",
        flexDirection: "column",
        gap: 18,
        overflowY: "auto",
      }}
      className="sidebar"
    >
      <section>
        <p
          style={{
            fontSize: 10,
            fontWeight: 600,
            color: "#94a3b8",
            letterSpacing: "0.08em",
            marginBottom: 8,
          }}
        >
          JENIS DOKUMEN
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {DOC_TYPES.map(({ key, label, icon, color, bg, border }) => {
            const active = activeKey === key;
            return (
              <div
                key={key}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "7px 10px",
                  borderRadius: 8,
                  background: active ? bg : "transparent",
                  border: active
                    ? `1px solid ${border}`
                    : "1px solid transparent",
                  borderLeft: active
                    ? `3px solid ${color}`
                    : "3px solid transparent",
                  transition: "all 0.15s",
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 6,
                    flexShrink: 0,
                    background: active ? "white" : "#f8fafc",
                    border: active
                      ? `1px solid ${border}`
                      : "1px solid #f1f5f9",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <i
                    className={`ti ${icon}`}
                    style={{ fontSize: 13, color: active ? color : "#94a3b8" }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: active ? color : "#374151",
                    }}
                  >
                    {key}
                  </div>
                  <div
                    style={{ fontSize: 10, color: "#94a3b8", lineHeight: 1.3 }}
                  >
                    {label}
                  </div>
                </div>
                {active && (
                  <div
                    style={{
                      width: 15,
                      height: 15,
                      borderRadius: "50%",
                      background: color,
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <i
                      className="ti ti-check"
                      style={{ fontSize: 9, color: "white" }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
      <section>
        <p
          style={{
            fontSize: 10,
            fontWeight: 600,
            color: "#94a3b8",
            letterSpacing: "0.08em",
            marginBottom: 8,
          }}
        >
          INFORMASI MODEL
        </p>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {MODEL_INFO.map(({ label, value }, i) => (
            <div
              key={label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "6px 0",
                borderBottom:
                  i < MODEL_INFO.length - 1 ? "1px solid #f8fafc" : "none",
              }}
            >
              <span style={{ fontSize: 11, color: "#94a3b8" }}>{label}</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: "#0f172a" }}>
                {value}
              </span>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
}

/* ─── STEPS ─── */
function Steps({ step }) {
  const items = ["Input Dokumen", "Analisis Model", "Hasil Klasifikasi"];
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        background: "white",
        border: "1px solid #f1f5f9",
        borderRadius: 8,
        padding: "8px 14px",
        marginBottom: 12,
      }}
    >
      {items.map((label, i) => (
        <div
          key={i}
          style={{ display: "flex", alignItems: "center", flex: i < 2 ? 1 : 0 }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: "50%",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background:
                  step > i ? "#1e40af" : step === i ? "#eff6ff" : "#f8fafc",
                border:
                  step === i
                    ? "1.5px solid #1e40af"
                    : step > i
                      ? "none"
                      : "1px solid #e2e8f0",
                fontSize: 10,
                fontWeight: 600,
                color: step > i ? "white" : step === i ? "#1e40af" : "#94a3b8",
              }}
            >
              {step > i ? (
                <i className="ti ti-check" style={{ fontSize: 10 }} />
              ) : (
                i + 1
              )}
            </div>
            <span
              style={{
                fontSize: 11,
                fontWeight: step === i ? 600 : 400,
                color: step >= i ? "#0f172a" : "#94a3b8",
                whiteSpace: "nowrap",
              }}
            >
              {label}
            </span>
          </div>
          {i < 2 && (
            <div
              style={{
                flex: 1,
                height: 1,
                margin: "0 10px",
                background: step > i ? "#1e40af" : "#e2e8f0",
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

/* ─── CAMERA ─── */
function CameraCapture({ onCapture, loading }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const [facingMode, setFacingMode] = useState("environment");
  const [mirrored, setMirrored] = useState(false);

  const startCamera = useCallback(async (mode) => {
    if (streamRef.current)
      streamRef.current.getTracks().forEach((t) => t.stop());
    setCameraError(null);
    setCameraReady(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: mode,
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current.play();
          setCameraReady(true);
          speak(
            "Kamera siap. Arahkan dokumen ke dalam kotak, lalu tekan tombol untuk mengambil gambar.",
          );
        };
      }
    } catch {
      setCameraError(
        "Tidak dapat mengakses kamera. Pastikan izin kamera diberikan.",
      );
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      startCamera(facingMode);
    }, 100);
    return () => {
      clearTimeout(timer);
      if (streamRef.current)
        streamRef.current.getTracks().forEach((t) => t.stop());
    };
  }, [facingMode, startCamera]);

  const capture = useCallback(() => {
    if (!videoRef.current || !canvasRef.current || !cameraReady) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;

    const vw = video.videoWidth;
    const vh = video.videoHeight;

    // Crop sesuai overlay box: 75% width, 55% height, centered
    const cropW = Math.round(vw * 0.75);
    const cropH = Math.round(vh * 0.55);
    const cropX = Math.round((vw - cropW) / 2);
    const cropY = Math.round((vh - cropH) / 2);

    // Langsung output 224x224 sesuai IMG_SIZE model
    canvas.width = 224;
    canvas.height = 224;
    const ctx = canvas.getContext("2d");

    // Fix mirror: sinkronkan canvas dengan tampilan UI
    if (mirrored) {
      ctx.save();
      ctx.translate(224, 0);
      ctx.scale(-1, 1);
    }

    ctx.drawImage(video, cropX, cropY, cropW, cropH, 0, 0, 224, 224);

    if (mirrored) ctx.restore();

    canvas.toBlob(
      (blob) => {
        if (blob)
          onCapture(
            new File([blob], "kamera_capture.jpg", { type: "image/jpeg" }),
          );
      },
      "image/jpeg",
      0.92,
    );
  }, [cameraReady, onCapture, mirrored]);

  useEffect(() => {
    const handler = (e) => {
      if (e.code === "Space" && cameraReady && !loading) {
        e.preventDefault();
        capture();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [cameraReady, loading, capture]);

  const flipCamera = () => {
    const next = facingMode === "environment" ? "user" : "environment";
    setFacingMode(next);
    setMirrored(next === "user");
  };

  if (cameraError)
    return (
      <div
        style={{
          background: "#fef2f2",
          border: "1px solid #fecaca",
          borderRadius: 12,
          padding: "40px 24px",
          textAlign: "center",
        }}
      >
        <i
          className="ti ti-camera-off"
          style={{
            fontSize: 32,
            color: "#dc2626",
            display: "block",
            marginBottom: 12,
          }}
        />
        <p
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: "#991b1b",
            marginBottom: 6,
          }}
        >
          Kamera tidak tersedia
        </p>
        <p style={{ fontSize: 12, color: "#b91c1c", marginBottom: 14 }}>
          {cameraError}
        </p>
        <button
          onClick={() => startCamera(facingMode)}
          style={{
            padding: "8px 18px",
            background: "#dc2626",
            color: "white",
            border: "none",
            borderRadius: 8,
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Coba Lagi
        </button>
      </div>
    );

  return (
    <div style={{ maxWidth: 560, margin: "0 auto" }}>
      <div
        style={{
          position: "relative",
          borderRadius: 12,
          overflow: "hidden",
          background: "#000",
          aspectRatio: "16/9",
          border: "1px solid #e2e8f0",
        }}
      >
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transform: mirrored ? "scaleX(-1)" : "none",
            transition: "transform 0.2s, opacity 0.4s",
            opacity: cameraReady ? 1 : 0,
          }}
        />
        <canvas ref={canvasRef} style={{ display: "none" }} />

        {!cameraReady && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
            }}
          >
            <div style={{ position: "relative", width: 56, height: 56 }}>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  border: "2px solid rgba(255,255,255,0.08)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  border: "2px solid transparent",
                  borderTopColor: "rgba(255,255,255,0.6)",
                  borderRightColor: "rgba(255,255,255,0.2)",
                  animation: "spin 1s linear infinite",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 8,
                  borderRadius: "50%",
                  border: "2px solid transparent",
                  borderTopColor: "#3b82f6",
                  animation: "spin 0.7s linear infinite reverse",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <i
                  className="ti ti-camera"
                  style={{ fontSize: 18, color: "rgba(255,255,255,0.5)" }}
                />
              </div>
            </div>
            <div style={{ textAlign: "center" }}>
              <p
                style={{
                  fontSize: 12,
                  color: "rgba(255,255,255,0.8)",
                  fontWeight: 500,
                  marginBottom: 3,
                }}
              >
                Menyalakan kamera...
              </p>
              <p style={{ fontSize: 10, color: "rgba(255,255,255,0.35)" }}>
                {facingMode === "user" ? "Kamera depan" : "Kamera belakang"}
              </p>
            </div>
          </div>
        )}

        {cameraReady && !loading && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                width: "75%",
                height: "55%",
                border: "2px solid rgba(255,255,255,0.7)",
                borderRadius: 10,
                boxShadow: "0 0 0 9999px rgba(0,0,0,0.4)",
                position: "relative",
              }}
            >
              {[
                {
                  top: -2,
                  left: -2,
                  borderTop: "3px solid white",
                  borderLeft: "3px solid white",
                  borderRadius: "4px 0 0 0",
                },
                {
                  top: -2,
                  right: -2,
                  borderTop: "3px solid white",
                  borderRight: "3px solid white",
                  borderRadius: "0 4px 0 0",
                },
                {
                  bottom: -2,
                  left: -2,
                  borderBottom: "3px solid white",
                  borderLeft: "3px solid white",
                  borderRadius: "0 0 0 4px",
                },
                {
                  bottom: -2,
                  right: -2,
                  borderBottom: "3px solid white",
                  borderRight: "3px solid white",
                  borderRadius: "0 0 4px 0",
                },
              ].map((s, i) => (
                <div
                  key={i}
                  style={{ position: "absolute", width: 16, height: 16, ...s }}
                />
              ))}
              <div
                style={{
                  position: "absolute",
                  top: -26,
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "rgba(0,0,0,0.65)",
                  borderRadius: 6,
                  padding: "3px 10px",
                  whiteSpace: "nowrap",
                }}
              >
                <span style={{ fontSize: 10, color: "white" }}>
                  Arahkan dokumen ke dalam kotak
                </span>
              </div>
            </div>
          </div>
        )}

        {loading && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(0,0,0,0.65)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
            }}
          >
            <i
              className="ti ti-loader-2"
              style={{
                fontSize: 28,
                color: "white",
                animation: "spin 1s linear infinite",
              }}
            />
            <p style={{ fontSize: 12, color: "white" }}>
              Menganalisis dokumen...
            </p>
          </div>
        )}

        {cameraReady && (
          <button
            onClick={flipCamera}
            title="Ganti kamera"
            aria-label="Ganti kamera"
            style={{
              position: "absolute",
              top: 10,
              right: 10,
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "rgba(0,0,0,0.5)",
              border: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <i
              className="ti ti-camera-rotate"
              style={{ fontSize: 17, color: "white" }}
            />
          </button>
        )}

        {cameraReady && (
          <button
            onClick={() => setMirrored((m) => !m)}
            title={mirrored ? "Nonaktifkan mirror" : "Aktifkan mirror"}
            aria-label={mirrored ? "Nonaktifkan mirror" : "Aktifkan mirror"}
            style={{
              position: "absolute",
              top: 10,
              left: 10,
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: mirrored ? "rgba(30,64,175,0.75)" : "rgba(0,0,0,0.5)",
              border: mirrored ? "1.5px solid #bfdbfe" : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            <i
              className="ti ti-flip-horizontal"
              style={{ fontSize: 17, color: "white" }}
            />
          </button>
        )}
      </div>

      {cameraReady && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 12,
            marginTop: 8,
          }}
        >
          <span
            style={{
              fontSize: 10,
              color: "#94a3b8",
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <i
              className={`ti ${facingMode === "user" ? "ti-camera-selfie" : "ti-camera"}`}
              style={{ fontSize: 11 }}
            />
            {facingMode === "user" ? "Kamera depan" : "Kamera belakang"}
          </span>
          {mirrored && (
            <span
              style={{
                fontSize: 10,
                color: "#1d4ed8",
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <i className="ti ti-flip-horizontal" style={{ fontSize: 11 }} />
              Mirror aktif
            </span>
          )}
        </div>
      )}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: 12,
          gap: 8,
        }}
      >
        <button
          onClick={capture}
          disabled={!cameraReady || loading}
          aria-label="Ambil gambar dokumen"
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: cameraReady && !loading ? "#1e40af" : "#e2e8f0",
            border: `4px solid ${cameraReady && !loading ? "#bfdbfe" : "#f1f5f9"}`,
            cursor: cameraReady && !loading ? "pointer" : "not-allowed",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.2s",
            boxShadow:
              cameraReady && !loading
                ? "0 4px 14px rgba(30,64,175,0.3)"
                : "none",
          }}
        >
          <i
            className="ti ti-camera"
            style={{
              fontSize: 26,
              color: cameraReady && !loading ? "white" : "#94a3b8",
            }}
          />
        </button>
        <p style={{ fontSize: 11, color: "#94a3b8" }}>
          Tekan tombol atau Spasi untuk mengambil gambar
        </p>
      </div>
    </div>
  );
}

/* ─── CLASSIFIER PAGE ─── */
function ClassifierPage({ history, setHistory }) {
  const [mode, setMode] = useState("camera");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [error, setError] = useState(null);

  const handleFile = async (file) => {
    setLoading(true);
    setError(null);
    setResult(null);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await fetch(`${API_BASE}/predict`, {
        method: "POST",
        body: formData,
      }).catch(() => {
        throw new Error(
          "Tidak dapat terhubung ke server. Pastikan backend aktif dan coba lagi.",
        );
      });
      if (!res.ok) {
        const e = await res
          .json()
          .catch(() => ({ detail: "Terjadi kesalahan pada server." }));
        throw new Error(e.detail || "Gagal memproses gambar.");
      }
      const data = await res.json();
      setResult(data);
      setHistory((prev) => [
        { ...data, previewUrl: url, timestamp: new Date() },
        ...prev.slice(0, 19),
      ]);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setPreviewUrl(null);
    setError(null);
  };

  return (
    <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
      <Sidebar activeKey={result?.prediction?.class ?? null} />
      <main style={{ flex: 1, padding: 16, overflowY: "auto" }}>
        <Steps step={result ? 2 : loading ? 1 : 0} />

        {!result && !loading && (
          <div
            style={{
              display: "flex",
              background: "#f1f5f9",
              borderRadius: 8,
              padding: 2,
              marginBottom: 12,
              gap: 2,
            }}
          >
            {[
              { key: "camera", icon: "ti-camera", label: "Kamera Langsung" },
              { key: "upload", icon: "ti-cloud-upload", label: "Upload File" },
            ].map(({ key, icon, label }) => (
              <button
                key={key}
                onClick={() => {
                  setMode(key);
                  reset();
                }}
                aria-label={label}
                style={{
                  flex: 1,
                  padding: "7px 12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  borderRadius: 6,
                  border: "none",
                  cursor: "pointer",
                  background: mode === key ? "white" : "transparent",
                  boxShadow:
                    mode === key ? "0 1px 2px rgba(0,0,0,0.06)" : "none",
                  fontSize: 12,
                  fontWeight: mode === key ? 500 : 400,
                  color: mode === key ? "#0f172a" : "#94a3b8",
                  transition: "all 0.15s",
                }}
              >
                <i className={`ti ${icon}`} style={{ fontSize: 13 }} />
                {label}
              </button>
            ))}
          </div>
        )}

        {error && (
          <div
            style={{
              background: "#fef2f2",
              border: "1px solid #fecaca",
              borderRadius: 10,
              padding: "12px 14px",
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              marginBottom: 12,
            }}
          >
            <i
              className="ti ti-alert-circle"
              style={{
                fontSize: 16,
                color: "#dc2626",
                flexShrink: 0,
                marginTop: 1,
              }}
            />
            <div style={{ flex: 1 }}>
              <p
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#991b1b",
                  marginBottom: 2,
                }}
              >
                Prediksi gagal
              </p>
              <p style={{ fontSize: 11, color: "#b91c1c", lineHeight: 1.5 }}>
                {error}
              </p>
            </div>
            <button
              onClick={reset}
              style={{
                fontSize: 11,
                color: "#dc2626",
                fontWeight: 600,
                background: "none",
                border: "none",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              Coba lagi
            </button>
          </div>
        )}

        {!result && !loading && mode === "camera" && (
          <CameraCapture onCapture={handleFile} loading={loading} />
        )}
        {!result && !loading && mode === "upload" && (
          <UploadZone onUpload={handleFile} loading={false} />
        )}
        {loading && mode === "upload" && (
          <UploadZone onUpload={() => {}} loading={true} />
        )}

        {result && !loading && (
          <>
            <ResultCard result={result} previewUrl={previewUrl} />
            <button
              onClick={reset}
              aria-label="Klasifikasikan dokumen lain"
              style={{
                width: "100%",
                marginTop: 12,
                padding: "11px 0",
                background: "#1e40af",
                color: "white",
                border: "none",
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <i className="ti ti-refresh" style={{ fontSize: 14 }} />
              Klasifikasikan dokumen lain
            </button>
          </>
        )}
      </main>
    </div>
  );
}

/* ─── ROOT APP ─── */
export default function App() {
  const [page, setPage] = useState("classifier");
  const [history, setHistory] = useState([]);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [muted, setMuted] = useState(false);

  const handleToggleMute = () => {
    const next = !muted;
    _muted = next;
    setMuted(next);
    if (next) window.speechSynthesis?.cancel();
  };

  useEffect(() => {
    setTimeout(() => {
      speak(
        "Selamat datang di DocID Classifier. Aplikasi klasifikasi dokumen identitas. Pilih mode kamera atau upload file untuk memulai.",
      );
    }, 500);
  }, []);

  useEffect(() => {
    const checkHealth = () => {
      fetch(`${API_BASE}/health`)
        .then((r) => r.json())
        .then((d) => setModelLoaded(d.model_loaded))
        .catch(() => setModelLoaded(false));
    };
    checkHealth();
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        background: "#f8fafc",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <style>{`
        @import url('https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/dist/tabler-icons.min.css');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { margin: 0; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 2px; }
        .desktop-nav { display: flex !important; }
        .mobile-nav  { display: none  !important; }
        .sidebar     { display: flex  !important; }
        .hide-mobile { display: inline !important; }
        .result-grid { grid-template-columns: 1fr 1fr; }
        @media (max-width: 768px) {
          .desktop-nav { display: none  !important; }
          .mobile-nav  { display: flex  !important; }
          .sidebar     { display: none  !important; }
          .hide-mobile { display: none  !important; }
        }
        @media (max-width: 600px) {
          .result-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <Header
        page={page}
        setPage={setPage}
        modelLoaded={modelLoaded}
        muted={muted}
        onToggleMute={handleToggleMute}
      />

      <div
        style={{ display: "flex", flex: 1, marginTop: 48, overflow: "hidden" }}
      >
        {page === "classifier" && (
          <ClassifierPage history={history} setHistory={setHistory} />
        )}
        {page === "history" && (
          <HistoryPanel history={history} setHistory={setHistory} />
        )}
        {page === "about" && <AboutPage />}
      </div>
    </div>
  );
}
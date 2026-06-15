export const DOC_TYPES = [
  { key: "KTP",      label: "Kartu Tanda Penduduk",   icon: "ti-id",               color: "#1d4ed8", bg: "#eff6ff", border: "#bfdbfe" },
  { key: "SIM",      label: "Surat Izin Mengemudi",   icon: "ti-steering-wheel",   color: "#16a34a", bg: "#f0fdf4", border: "#bbf7d0" },
  { key: "Passport", label: "Passport Internasional", icon: "ti-world",            color: "#7c3aed", bg: "#f5f3ff", border: "#ddd6fe" },
  { key: "Other",    label: "Dokumen Lainnya",         icon: "ti-file-description", color: "#b45309", bg: "#fffbeb", border: "#fde68a" },
];

export const MODEL_INFO = [
  { label: "Arsitektur",    value: "MobileNetV2"  },
  { label: "Pretrained",    value: "ImageNet"      },
  { label: "Dataset",       value: "2.388 gambar"  },
  { label: "Val. Accuracy", value: "99.44%"        },
  { label: "Macro F1",      value: "0.9944"        },
  { label: "Inferensi",     value: "~150ms"        },
];

export const API_BASE = "https://zayyandra-docid-classifier-api.hf.space";
export const CONFIDENCE_THRESHOLD = 70; // Di bawah ini → "Tidak Dikenali"
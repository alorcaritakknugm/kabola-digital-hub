import { ImageResponse } from "next/og";

export const alt = "Kabola Digital Hub — Wisata, UMKM & Budaya Kabola, Alor, NTT";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #0A3D62 0%, #198D8D 100%)",
          color: "#FFFAF6",
        }}
      >
        <div style={{ fontSize: 34, opacity: 0.85 }}>jelajah.alorcarita.com</div>
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 16 }}>Kabola Digital Hub</div>
        <div style={{ fontSize: 40, marginTop: 24, maxWidth: 950 }}>
          Wisata, UMKM, budaya &amp; data Kecamatan Kabola, Alor, NTT
        </div>
        <div style={{ fontSize: 28, marginTop: 48, opacity: 0.8 }}>KKN-PPM UGM 2026</div>
      </div>
    ),
    size,
  );
}

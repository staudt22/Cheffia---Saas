/**
 * Supermercado de bairro: gôndolas com produtos (esvaziáveis), placas de seção,
 * caixa com esteira, luzes fluorescentes. `sepia` transforma em flashback anos 80/90.
 * Chão em y=950. Gôndola central (frente) entre x 300 e 1500.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { Layer } from "../camera/Camera";
import { PAL, shade } from "../core/color";
import { Box3D } from "../props/props";
import { Grade } from "./common";
import { FONT_TITLE, FONT_UI } from "../fonts";
import { rand } from "../core/anim";

const INK = PAL.ink;
export const MARKET_FLOOR = 950;
const PRODUCT_COLORS = ["#e5574d", "#ffd34d", "#4f7fbf", "#2aa79b", "#ff8a3d", "#a684d6", "#7cc26b", "#f4f1ea"];

/** Uma gôndola de 4 prateleiras. fill 0..1 = quanto ainda tem de produto. */
export const Shelf: React.FC<{ x: number; base: number; w?: number; fill?: number; seed?: number; tags?: string[]; tagHighlight?: number }> = ({
  x, base, w = 560, fill = 1, seed = 1, tags, tagHighlight = -1,
}) => {
  const rows = 4;
  const rowH = 120;
  return (
    <g>
      <Box3D x={x} y={base - rows * rowH - 30} w={w} h={rows * rowH + 30} d={40} color="#c9cfd8" />
      {Array.from({ length: rows }).map((_, r) => {
        const y = base - r * rowH - 20;
        const n = Math.floor(w / 46);
        return (
          <g key={r}>
            {Array.from({ length: n }).map((__, i) => {
              if (rand(i + r * 31, seed) > fill) return null;
              const c = PRODUCT_COLORS[Math.floor(rand(i * 7 + r, seed + 3) * PRODUCT_COLORS.length)];
              const h = 60 + rand(i, seed + r) * 40;
              const kind = Math.floor(rand(i + 3, seed + r * 5) * 3);
              return kind === 0 ? (
                <rect key={i} x={x + 12 + i * 46} y={y - h} width={36} height={h} rx={4} fill={c} stroke={INK} strokeWidth={3} />
              ) : kind === 1 ? (
                <g key={i}>
                  <rect x={x + 16 + i * 46} y={y - h} width={28} height={h} rx={12} fill={c} stroke={INK} strokeWidth={3} />
                  <rect x={x + 23 + i * 46} y={y - h - 10} width={14} height={12} fill={shade(c, 0.7)} stroke={INK} strokeWidth={2} />
                </g>
              ) : (
                <g key={i}>
                  <rect x={x + 10 + i * 46} y={y - 50} width={40} height={50} rx={6} fill={c} stroke={INK} strokeWidth={3} />
                  <rect x={x + 16 + i * 46} y={y - 38} width={28} height={14} fill="#fff" opacity={0.7} />
                </g>
              );
            })}
            <rect x={x} y={y} width={w} height={14} fill="#9aa0a8" stroke={INK} strokeWidth={3} />
            {tags && tags[r] && (
              <g transform={`translate(${x + w - 110},${y + 2})`}>
                <rect width={100} height={34} fill={tagHighlight === r ? "#ffe066" : "#fff"} stroke={INK} strokeWidth={3} />
                <text x={50} y={25} textAnchor="middle" fontFamily={FONT_UI} fontWeight={800} fontSize={20} fill={PAL.red}>{tags[r]}</text>
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

export const Supermarket: React.FC<{
  frame: number;
  fill?: number;
  sepia?: boolean;
  tags?: string[];
  tagHighlight?: number;
  title?: string;
  behind?: React.ReactNode;
  children?: React.ReactNode;
  fg?: React.ReactNode;
}> = ({ frame, fill = 1, sepia = false, tags, tagHighlight, title = "MERCADO BOA COMPRA", behind, children, fg }) => {
  const F = MARKET_FLOOR;
  const flick = sepia ? 0.9 + 0.1 * Math.sin(frame * 1.7) * Math.sin(frame * 0.37) : 1;
  return (
    <>
      <Layer depth={0.85}>
        <rect x={-800} y={-400} width={3600} height={F + 400} fill="#eef1e6" />
        <rect x={-800} y={-400} width={3600} height={330} fill="#dfe5d6" />
        {/* luzes fluorescentes */}
        {Array.from({ length: 9 }).map((_, i) => (
          <g key={i}>
            <rect x={-500 + i * 380} y={-20} width={220} height={18} rx={9} fill="#fffde8" stroke={INK} strokeWidth={3} />
            <ellipse cx={-390 + i * 380} cy={40} rx={170} ry={60} fill="#fffbe0" opacity={0.35} />
          </g>
        ))}
        <text x={960} y={140} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={64} fill={PAL.teal}>{title}</text>
        {/* gôndolas do fundo */}
        {[-500, 160, 820, 1480, 2140].map((sx, i) => (
          <g key={sx} opacity={0.85}>
            <Shelf x={sx} base={F - 190} w={560} fill={fill} seed={i + 20} />
          </g>
        ))}
        {/* placas de seção */}
        {[["MERCEARIA", 420], ["BEBIDAS", 1100], ["LIMPEZA", 1760]].map(([t, x]) => (
          <g key={t as string} transform={`translate(${x},200)`}>
            <line x1={0} y1={-60} x2={0} y2={0} stroke={INK} strokeWidth={3} />
            <rect x={-110} y={0} width={220} height={52} rx={8} fill={PAL.red} stroke={INK} strokeWidth={4} />
            <text x={0} y={36} textAnchor="middle" fontFamily={FONT_UI} fontWeight={800} fontSize={28} fill="#fff">{t}</text>
          </g>
        ))}
      </Layer>
      <Layer depth={1}>
        <rect x={-800} y={F - 190} width={3600} height={800} fill="#e3e0d6" />
        {Array.from({ length: 30 }).map((_, i) => (
          <line key={i} x1={-800 + i * 130} y1={F - 190} x2={-800 + i * 130 + (i * 130 - 1760) * 0.5} y2={F + 400} stroke="#cfcabe" strokeWidth={3} />
        ))}
        {behind}
        <Shelf x={240} base={F - 40} w={700} fill={fill} seed={7} tags={tags} tagHighlight={tagHighlight} />
        {/* caixa */}
        <g transform={`translate(1500,${F - 40})`}>
          <Box3D x={0} y={-150} w={420} h={150} d={40} color="#4f7fbf" />
          <rect x={10} y={-170} width={300} height={22} fill="#2d2a38" stroke={INK} strokeWidth={3} />
          <rect x={330} y={-260} width={70} height={90} fill="#6f7f8f" stroke={INK} strokeWidth={4} />
          <rect x={340} y={-250} width={50} height={30} fill="#7cf0a8" />
          <rect x={300} y={-330} width={14} height={160} fill="#9aa0a8" />
          <circle cx={307} cy={-340} r={24} fill="#ffd34d" stroke={INK} strokeWidth={4} />
          <text x={307} y={-332} textAnchor="middle" fontFamily={FONT_UI} fontWeight={800} fontSize={24} fill={INK}>3</text>
        </g>
        {children}
      </Layer>
      {fg && <Layer depth={1.3}>{fg}</Layer>}
      <Grade vignette={sepia ? 0.6 : 0.3} tint={sepia ? "#c79a5b" : "#fff6d8"} tintAmount={sepia ? 0.55 : 0.05} />
      {sepia && (
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          <AbsoluteFill style={{ background: "#704a1a", opacity: 0.18 * flick, mixBlendMode: "overlay" }} />
          <svg width={1920} height={1080} style={{ position: "absolute" }}>
            {Array.from({ length: 50 }).map((_, i) => (
              <circle key={i} cx={rand(i + frame * 3, 4) * 1920} cy={rand(i * 3 + frame * 7, 5) * 1080} r={1 + rand(i, frame) * 2} fill="#2b1a08" opacity={0.35} />
            ))}
            {rand(frame, 9) > 0.7 && <line x1={rand(frame, 2) * 1920} y1={0} x2={rand(frame, 2) * 1920 + 6} y2={1080} stroke="#2b1a08" strokeWidth={2} opacity={0.3} />}
            <text x={1840} y={1040} textAnchor="end" fontFamily={FONT_UI} fontWeight={800} fontSize={40} fill="#fff6dd" opacity={0.85}>1993</text>
          </svg>
        </AbsoluteFill>
      )}
    </>
  );
};

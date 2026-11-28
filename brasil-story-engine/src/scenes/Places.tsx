/**
 * Cenários de lugares: Escritório, Agência bancária, Parque, Aeroporto, Restaurante (PF/lanchonete).
 * Mesmo padrão: Layer <1 (parede/céu) → Layer 1 (chão, objetos, children) → fg → Grade.
 * Contornos de fundo mais finos que os dos personagens (guia de estilo §7).
 */
import React from "react";
import { Layer } from "../camera/Camera";
import { PAL, shade } from "../core/color";
import { Box3D, Chair, Plant, Mug } from "../props/props";
import { Clouds, Grade, Sky, Sun, TimeOfDay, Tree } from "./common";
import { FONT_TITLE, FONT_UI } from "../fonts";
import { noise } from "../core/anim";

const INK = PAL.ink;
const BG = 3; // contorno de fundo
const OBJ = 4; // contorno de objeto

const Floor: React.FC<{ y: number; color: string; line: string; step?: number; tilt?: number }> = ({ y, color, line, step = 120, tilt = 0.5 }) => (
  <g>
    <rect x={-800} y={y} width={3600} height={700} fill={color} />
    {Array.from({ length: 32 }).map((_, i) => (
      <line key={i} x1={-800 + i * step} y1={y} x2={-800 + i * step + (i * step - 1760) * tilt} y2={y + 700} stroke={line} strokeWidth={3} />
    ))}
    <line x1={-800} y1={y} x2={2800} y2={y} stroke={INK} strokeWidth={BG + 1} />
  </g>
);

const Monitor: React.FC<{ on?: number; color?: string }> = ({ on = 1, color = "#4f7fbf" }) => (
  <g>
    <rect x={-70} y={-110} width={140} height={90} rx={8} fill="#2d2a38" stroke={INK} strokeWidth={OBJ} />
    <rect x={-62} y={-102} width={124} height={74} rx={4} fill={on ? color : "#3d4a66"} />
    {on > 0 && [0, 1, 2].map((k) => <rect key={k} x={-50} y={-92 + k * 18} width={60 + (k % 2) * 30} height={8} rx={4} fill="#fff" opacity={0.6} />)}
    <rect x={-10} y={-20} width={20} height={20} fill="#6f7f8f" />
    <rect x={-40} y={-4} width={80} height={8} rx={4} fill="#6f7f8f" stroke={INK} strokeWidth={2} />
  </g>
);

// ------------------------------------------------------------------ ESCRITÓRIO
export const OFFICE_FLOOR = 930;
export const Office: React.FC<{ frame: number; time?: TimeOfDay; empty?: boolean; children?: React.ReactNode; fg?: React.ReactNode; board?: string }> = ({ frame, time = "day", empty = false, children, fg, board = "META DO MÊS" }) => {
  const F = OFFICE_FLOOR;
  return (
    <>
      <Layer depth={0.9}>
        <rect x={-800} y={-400} width={3600} height={F + 400} fill="#e8ecef" />
        {/* janelas panorâmicas com prédios */}
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${-200 + i * 620},120)`}>
            <rect width={520} height={420} fill={time === "night" ? "#1d2347" : "#bfe6f7"} stroke={INK} strokeWidth={BG} />
            {[60, 180, 300, 420].map((bx, k) => <rect key={k} x={bx - 40} y={200 - (k % 2) * 80} width={90} height={220 + (k % 2) * 80} fill={time === "night" ? "#2a3060" : "#c9d6e2"} />)}
            <line x1={260} y1={0} x2={260} y2={420} stroke={INK} strokeWidth={BG} />
          </g>
        ))}
        <g transform="translate(1500,60)">
          <rect x={-180} y={0} width={360} height={60} rx={8} fill="#2d3770" stroke={INK} strokeWidth={BG} />
          <text y={42} textAnchor="middle" fontFamily={FONT_UI} fontWeight={800} fontSize={32} fill="#fff">{board}</text>
        </g>
        <rect x={-800} y={F - 24} width={3600} height={24} fill="#c9cfd8" stroke={INK} strokeWidth={BG} />
      </Layer>
      <Layer depth={1}>
        <Floor y={F} color="#9aa6b5" line="#8a95a3" />
        {[200, 800, 1400].map((dx, i) => (
          <g key={dx} transform={`translate(${dx},${F})`}>
            {/* baia */}
            <rect x={-40} y={-260} width={460} height={14} fill="#6f7f8f" stroke={INK} strokeWidth={BG} />
            <rect x={-40} y={-246} width={14} height={110} fill="#6f7f8f" />
            <Box3D x={0} y={-150} w={400} h={20} d={30} color="#e9c98a" />
            <rect x={20} y={-130} width={14} height={130} fill="#6f7f8f" />
            <rect x={366} y={-130} width={14} height={130} fill="#6f7f8f" />
            <g transform="translate(200,-158)"><Monitor on={empty ? 0 : 1} color={["#4f7fbf", "#2aa79b", "#a684d6"][i]} /></g>
            <g transform="translate(330,-160)"><Mug color={["#e5574d", "#ffd34d", "#2aa79b"][i]} /></g>
            <g transform="translate(120,0)"><Chair color="#2d2a38" /></g>
          </g>
        ))}
        <g transform={`translate(2000,${F})`}><Plant scale={1.1} /></g>
        {children}
      </Layer>
      {fg && <Layer depth={1.3}>{fg}</Layer>}
      <Grade time={time} vignette={0.28} />
    </>
  );
};

// ------------------------------------------------------------------ AGÊNCIA BANCÁRIA
export const BANK_FLOOR = 940;
export const Bank: React.FC<{ frame: number; queue?: number; children?: React.ReactNode; fg?: React.ReactNode; ticket?: string }> = ({ frame, children, fg, ticket = "A 047" }) => {
  const F = BANK_FLOOR;
  return (
    <>
      <Layer depth={0.9}>
        <rect x={-800} y={-400} width={3600} height={F + 400} fill="#f3efe6" />
        <rect x={-800} y={-400} width={3600} height={300} fill={PAL.teal} />
        <text x={960} y={-170} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={80} fill="#fff">BANCO BAIRRO</text>
        {/* painel de senhas */}
        <g transform="translate(300,150)">
          <rect x={-170} y={0} width={340} height={170} rx={14} fill="#2d2a38" stroke={INK} strokeWidth={BG + 1} />
          <text y={50} textAnchor="middle" fontFamily={FONT_UI} fontWeight={800} fontSize={30} fill="#cfd6ff">SENHA</text>
          <text y={130} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={80} fill={Math.floor(frame / 15) % 2 ? "#ff6b5a" : "#ffd34d"}>{ticket}</text>
        </g>
        {/* caixas eletrônicos */}
        {[1500, 1720, 1940].map((x) => (
          <g key={x} transform={`translate(${x},${F - 20})`}>
            <Box3D x={-80} y={-380} w={160} h={380} d={30} color="#c9cfd8" />
            <rect x={-60} y={-340} width={120} height={90} rx={6} fill="#2aa79b" stroke={INK} strokeWidth={BG} />
            <rect x={-50} y={-220} width={100} height={50} rx={6} fill="#9aa0a8" stroke={INK} strokeWidth={BG} />
            <rect x={-40} y={-140} width={80} height={10} fill="#2d2a38" />
          </g>
        ))}
        <rect x={-800} y={F - 20} width={3600} height={20} fill="#c9c4cf" stroke={INK} strokeWidth={BG} />
      </Layer>
      <Layer depth={1}>
        <Floor y={F} color="#d8d2c4" line="#c4bba8" step={140} />
        {/* guichês com vidro */}
        {[520, 900].map((x, i) => (
          <g key={x} transform={`translate(${x},${F})`}>
            <Box3D x={-170} y={-200} w={340} h={200} d={40} color="#4f7fbf" />
            <rect x={-170} y={-420} width={340} height={220} fill="#cfeef7" opacity={0.55} stroke={INK} strokeWidth={BG} />
            <rect x={-60} y={-470} width={120} height={44} rx={8} fill="#2d2a38" />
            <text y={-438} textAnchor="middle" fontFamily={FONT_UI} fontWeight={800} fontSize={26} fill="#7cf0a8">CAIXA {i + 1}</text>
          </g>
        ))}
        {/* cordão de fila */}
        {[1100, 1300, 1500].map((x) => <g key={x}><rect x={x - 6} y={F - 100} width={12} height={100} fill="#c9a227" stroke={INK} strokeWidth={2} /><circle cx={x} cy={F - 104} r={12} fill="#c9a227" stroke={INK} strokeWidth={2} /></g>)}
        <path d={`M1100,${F - 90} Q1200,${F - 50} 1300,${F - 90} Q1400,${F - 50} 1500,${F - 90}`} fill="none" stroke="#c4452f" strokeWidth={8} />
        {children}
      </Layer>
      {fg && <Layer depth={1.3}>{fg}</Layer>}
      <Grade vignette={0.28} />
    </>
  );
};

// ------------------------------------------------------------------ PARQUE / PRAÇA
export const PARK_GROUND = 940;
export const Park: React.FC<{ frame: number; time?: TimeOfDay; children?: React.ReactNode; fg?: React.ReactNode }> = ({ frame, time = "day", children, fg }) => (
  <>
    <Layer depth={0.04}>
      <Sky time={time} frame={frame} x0={-3000} x1={5000} />
      <Sun x={1500} y={200} time={time} />
    </Layer>
    <Layer depth={0.15}><Clouds frame={frame} x0={-1500} x1={3500} n={6} y={100} /></Layer>
    <Layer depth={0.4}>
      <path d="M-1500,720 Q-800,560 0,680 Q800,560 1600,690 Q2400,580 3400,700 L3400,1300 L-1500,1300 Z" fill="#8cc779" />
      {Array.from({ length: 12 }).map((_, i) => <Tree key={i} x={-1200 + i * 420} y={720} s={0.55} frame={frame} color={i % 2 ? "#6fb35e" : "#7cc26b"} />)}
    </Layer>
    <Layer depth={1}>
      <rect x={-1500} y={800} width={6000} height={700} fill={PAL.grass} />
      <path d={`M-1500,${PARK_GROUND - 40} L4500,${PARK_GROUND - 40} L4500,${PARK_GROUND + 60} L-1500,${PARK_GROUND + 60} Z`} fill="#e6d3a8" />
      <line x1={-1500} y1={PARK_GROUND - 40} x2={4500} y2={PARK_GROUND - 40} stroke={INK} strokeWidth={BG} />
      <line x1={-1500} y1={PARK_GROUND + 60} x2={4500} y2={PARK_GROUND + 60} stroke={INK} strokeWidth={BG} />
      <Tree x={150} y={PARK_GROUND - 40} s={1.2} frame={frame} />
      <Tree x={1750} y={PARK_GROUND - 40} s={1.1} frame={frame} color="#6fb35e" />
      {/* banco de praça */}
      <g transform={`translate(900,${PARK_GROUND - 40})`}>
        <rect x={-160} y={-150} width={320} height={20} rx={6} fill={PAL.wood} stroke={INK} strokeWidth={OBJ} />
        <rect x={-160} y={-90} width={320} height={22} rx={6} fill={PAL.wood} stroke={INK} strokeWidth={OBJ} />
        <rect x={-140} y={-68} width={14} height={68} fill="#2d2a38" />
        <rect x={126} y={-68} width={14} height={68} fill="#2d2a38" />
      </g>
      {/* poste de luz + lixeira + pombos */}
      <g transform={`translate(1300,${PARK_GROUND - 40})`}>
        <rect x={-8} y={-420} width={16} height={420} fill="#2d2a38" />
        <circle cx={0} cy={-430} r={30} fill={time === "night" ? "#fff2a8" : "#f4f1ea"} stroke={INK} strokeWidth={OBJ} />
      </g>
      {[600, 660, 1150].map((x, i) => {
        const peck = Math.max(0, Math.sin(frame / 6 + i * 2));
        return (
          <g key={x} transform={`translate(${x},${PARK_GROUND + 30})`}>
            <ellipse cx={0} cy={-14} rx={18} ry={12} fill="#9aa0a8" stroke={INK} strokeWidth={2.5} />
            <circle cx={14} cy={-22 + peck * 10} r={7} fill="#7f8690" stroke={INK} strokeWidth={2.5} />
          </g>
        );
      })}
      {children}
    </Layer>
    {fg && <Layer depth={1.3}>{fg}</Layer>}
    <Grade time={time} vignette={0.25} />
  </>
);

// ------------------------------------------------------------------ AEROPORTO
export const AIRPORT_FLOOR = 950;
export const Airport: React.FC<{ frame: number; flights?: [string, string, string][]; children?: React.ReactNode; fg?: React.ReactNode }> = ({ frame, flights, children, fg }) => {
  const F = AIRPORT_FLOOR;
  const rows = flights ?? [["PARIS", "08:40", "ESGOTADO"], ["LISBOA", "09:15", "ESGOTADO"], ["ORLANDO", "10:05", "ESGOTADO"], ["SALVADOR", "10:30", "ATRASADO"]];
  const plane = (frame * 3) % 2600;
  return (
    <>
      <Layer depth={0.2}>
        <rect x={-2000} y={-600} width={6000} height={1400} fill="#9fd8f2" />
        <g transform={`translate(${-400 + plane},${300 - plane * 0.12})`}>
          <path d="M-80,0 L70,-8 Q100,0 70,8 Z M-10,-4 L-40,-60 L-16,-60 L20,-4 Z M-10,4 L-40,60 L-16,60 L20,4 Z" fill="#fff" stroke={INK} strokeWidth={3} />
        </g>
      </Layer>
      <Layer depth={0.9}>
        {/* fachada de vidro */}
        {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-600 + i * 400} y={-300} width={400} height={F - 30 + 300} fill="none" stroke="#6f7f8f" strokeWidth={10} />)}
        <rect x={-800} y={F - 30} width={3600} height={30} fill="#c9cfd8" stroke={INK} strokeWidth={BG} />
        {/* painel de voos */}
        <g transform="translate(960,90)">
          <rect x={-480} y={0} width={960} height={70 + rows.length * 70} rx={14} fill="#1a1d2a" stroke={INK} strokeWidth={BG + 2} />
          <text x={-440} y={50} fontFamily={FONT_UI} fontWeight={800} fontSize={32} fill="#ffd34d">PARTIDAS</text>
          {rows.map((r, i) => (
            <g key={i} transform={`translate(0,${110 + i * 70})`}>
              <text x={-440} fontFamily={FONT_UI} fontWeight={800} fontSize={34} fill="#fff">{r[0]}</text>
              <text x={-40} fontFamily={FONT_UI} fontWeight={800} fontSize={34} fill="#fff">{r[1]}</text>
              <text x={440} textAnchor="end" fontFamily={FONT_UI} fontWeight={800} fontSize={34} fill={r[2] === "ESGOTADO" || r[2] === "CANCELADO" ? "#ff6b5a" : "#7cf0a8"} opacity={0.6 + 0.4 * Math.abs(Math.sin(frame / 10 + i))}>{r[2]}</text>
            </g>
          ))}
        </g>
      </Layer>
      <Layer depth={1}>
        <Floor y={F} color="#e9e6ef" line="#d6d1de" step={160} />
        {/* balcão de check-in */}
        <g transform={`translate(1450,${F})`}>
          <Box3D x={-300} y={-170} w={600} h={170} d={40} color="#3f8fd1" />
          <rect x={-300} y={-190} width={600} height={20} fill="#2d3770" stroke={INK} strokeWidth={BG} />
          <rect x={-120} y={-420} width={240} height={70} rx={10} fill="#2d3770" stroke={INK} strokeWidth={BG} />
          <text y={-374} textAnchor="middle" fontFamily={FONT_UI} fontWeight={800} fontSize={30} fill="#fff">CHECK-IN</text>
        </g>
        {/* malas */}
        {[300, 420, 520].map((x, i) => (
          <g key={x} transform={`translate(${x},${F + 20})`}>
            <rect x={-40} y={-110 + i * 10} width={80} height={110 - i * 10} rx={12} fill={["#e5574d", "#ffd34d", "#2aa79b"][i]} stroke={INK} strokeWidth={OBJ} />
            <rect x={-14} y={-140 + i * 10} width={28} height={30} rx={6} fill="none" stroke={INK} strokeWidth={OBJ} />
          </g>
        ))}
        {children}
      </Layer>
      {fg && <Layer depth={1.3}>{fg}</Layer>}
      <Grade vignette={0.25} tint="#e6f2ff" tintAmount={0.04} />
    </>
  );
};

// ------------------------------------------------------------------ RESTAURANTE (PF / lanchonete)
export const RESTAURANT_FLOOR = 940;
export const Restaurant: React.FC<{ frame: number; menu?: [string, string][]; children?: React.ReactNode; fg?: React.ReactNode; onTable?: React.ReactNode }> = ({ frame, menu, children, fg, onTable }) => {
  const F = RESTAURANT_FLOOR;
  const items = menu ?? [["PF do dia", "R$ 22,00"], ["Coxinha", "R$ 7,00"], ["Suco", "R$ 8,00"], ["Pastel", "R$ 9,00"]];
  return (
    <>
      <Layer depth={0.9}>
        <rect x={-800} y={-400} width={3600} height={F + 400} fill="#f7e3c4" />
        <rect x={-800} y={F - 360} width={3600} height={360} fill="#c4673f" />
        {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={-800 + i * 90} y1={F - 360} x2={-800 + i * 90} y2={F} stroke={shade("#c4673f", 0.8)} strokeWidth={3} />)}
        <g transform="translate(400,120)">
          <rect x={0} y={0} width={480} height={90 + items.length * 64} rx={12} fill="#2d3a2f" stroke={PAL.wood} strokeWidth={14} />
          <text x={240} y={60} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={44} fill="#fff6dd">CARDÁPIO</text>
          {items.map(([a, b], i) => (
            <g key={a} transform={`translate(30,${120 + i * 64})`}>
              <text fontFamily={FONT_UI} fontWeight={800} fontSize={32} fill="#fff">{a}</text>
              <text x={420} textAnchor="end" fontFamily={FONT_UI} fontWeight={800} fontSize={32} fill={PAL.gold}>{b}</text>
            </g>
          ))}
        </g>
        {/* janela de pedidos da cozinha com vapor */}
        <g transform="translate(1300,200)">
          <rect width={460} height={220} fill="#3a2a22" stroke={INK} strokeWidth={BG + 1} />
          <rect x={-20} y={220} width={500} height={24} fill={PAL.wood} stroke={INK} strokeWidth={BG} />
          {[0, 1, 2].map((k) => { const t = (frame + k * 20) % 60; return <path key={k} d={`M${150 + k * 80},${210 - t * 2} q12,-16 0,-32 q-12,-16 0,-32`} fill="none" stroke="#fff" strokeWidth={6} opacity={(1 - t / 60) * 0.6} />; })}
        </g>
        {/* ventilador de teto */}
        <g transform="translate(960,-20)">
          <line x1={0} y1={-100} x2={0} y2={50} stroke={INK} strokeWidth={6} />
          <g transform={`translate(0,50) scale(1,0.2) rotate(${frame * 22})`}>{[0, 120, 240].map((a) => <ellipse key={a} transform={`rotate(${a}) translate(0,-110)`} rx={30} ry={100} fill="#9aa0a8" stroke={INK} strokeWidth={8} />)}</g>
        </g>
      </Layer>
      <Layer depth={1}>
        <rect x={-800} y={F} width={3600} height={700} fill="#e9e3d6" />
        {Array.from({ length: 30 }).map((_, i) => Array.from({ length: 4 }).map((__, j) => ((i + j) % 2 ? <rect key={`${i}-${j}`} x={-800 + i * 120 + j * 40} y={F + j * 50} width={120} height={50} fill="#d8cfbe" /> : null)))}
        <line x1={-800} y1={F} x2={2800} y2={F} stroke={INK} strokeWidth={BG + 1} />
        {/* mesas com toalha xadrez */}
        {[700, 1400].map((x, i) => (
          <g key={x} transform={`translate(${x},${F + 20})`}>
            <rect x={-12} y={-190} width={24} height={190} fill="#6f7f8f" />
            <path d="M-200,-200 L200,-200 L220,-150 L-220,-150 Z" fill="#fff" stroke={INK} strokeWidth={OBJ} />
            {Array.from({ length: 8 }).map((_, k) => <rect key={k} x={-210 + k * 54} y={-196} width={27} height={42} fill="#e5574d" opacity={0.75} />)}
            <g transform="translate(-260,0)"><Chair color="#e5574d" /></g>
            {i === 0 && onTable && <g transform="translate(0,-205)">{onTable}</g>}
          </g>
        ))}
        {children}
      </Layer>
      {fg && <Layer depth={1.3}>{fg}</Layer>}
      <Grade vignette={0.3} tint="#ffd9a0" tintAmount={0.05} />
    </>
  );
};

/** Prato feito (arroz, feijão, bife, salada) — para pôr em `onTable`. */
export const PratoFeito: React.FC = () => (
  <g>
    <ellipse cx={0} cy={0} rx={90} ry={24} fill="#fff" stroke={INK} strokeWidth={4} />
    <ellipse cx={-30} cy={-8} rx={34} ry={12} fill="#fffaf0" stroke={INK} strokeWidth={2} />
    <ellipse cx={20} cy={-6} rx={26} ry={10} fill="#5a3b2e" stroke={INK} strokeWidth={2} />
    <ellipse cx={45} cy={-14} rx={22} ry={8} fill="#a8653a" stroke={INK} strokeWidth={2} />
    <circle cx={-56} cy={-10} r={8} fill="#7cc26b" stroke={INK} strokeWidth={2} />
  </g>
);

export { noise };

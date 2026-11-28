/**
 * PRESETS DE ESTILO VISUAL. O preset ativo vem de config/style.json.
 * Todo o rig de personagem lê daqui: espessuras, formato dos olhos, proporções.
 */
import cfg from "../../config/style.json";

export type StylePreset = {
  name: string;
  ink: string; // cor do contorno
  outline: number; // contorno do personagem
  outlineObj: number; // contorno de objetos
  limb: number; // espessura do braço
  leg: number; // espessura da perna
  hand: number; // raio da mão
  shoe: number; // escala do pé
  headScale: number;
  headRx: number;
  headRy: number;
  eyes: "dot" | "sclera";
  nose: boolean;
  ears: boolean;
  torsoW: number;
  hipW: number;
  brow: number; // espessura da sobrancelha
  mouth: number; // escala da boca
  shading: number; // 0..1 intensidade da sombra própria
};

export const PRESETS: Record<string, StylePreset> = {
  minimal: {
    name: "minimal", ink: "#151515", outline: 6, outlineObj: 4.5, limb: 13, leg: 15, hand: 11.5, shoe: 0.82,
    headScale: 1.1, headRx: 86, headRy: 84, eyes: "dot", nose: false, ears: false, torsoW: 86, hipW: 78, brow: 6, mouth: 0.9, shading: 0.6,
  },
  bairro: {
    name: "bairro", ink: "#2b2233", outline: 5, outlineObj: 5, limb: 28, leg: 30, hand: 15, shoe: 1,
    headScale: 1, headRx: 84, headRy: 80, eyes: "sclera", nose: true, ears: true, torsoW: 100, hipW: 90, brow: 7.5, mouth: 1, shading: 1,
  },
};

export const STYLE: StylePreset = PRESETS[(cfg as { preset: string }).preset] ?? PRESETS.minimal;

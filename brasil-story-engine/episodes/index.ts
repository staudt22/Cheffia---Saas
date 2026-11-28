/** Registro de episódios. `npm run new-episode` adiciona entradas aqui automaticamente. */
import type { EpisodeModule } from "../src/episode/types";
import umMilhao from "./um-milhao";
import umMilhaoLongo from "./um-milhao-longo";
// @imports

export const EPISODES: EpisodeModule[] = [
  umMilhao,
  umMilhaoLongo,
  // @episodes
];

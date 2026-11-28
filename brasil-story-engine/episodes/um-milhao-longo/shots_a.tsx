/** ATOS A–C: Hook · Premissa · Primeira fase */
import React from "react";
import { Camera, ScreenLayer } from "../../src/camera/Camera";
import { Character } from "../../src/characters/Character";
import { CAST, extra } from "../../src/characters/cast";
import { poseTrack, exprTrack, walkBetween, jumpAt } from "../../src/characters/library";
import { useLine, useSpeaking } from "../../src/core/timeline";
import { clamp, prog, sec, track, noise, pop, EASE } from "../../src/core/anim";
import { PAL } from "../../src/core/color";
import * as S from "../../src/scenes";
import { Phone, MoneyRain, PriceTag, Bread, Car } from "../../src/props/props";
import { Firework, Speedboat, GameConsole } from "../../src/props/props2";
import { NotifBubble, PhoneScreen, Stamp, ImpactLines, Confetti, Counter } from "../../src/ui/overlays";
import { NewsBroadcast, ShopApp, ErrorScreen, BigInfoScreen, DebtList, CheckItem } from "../../src/ui/screens";
import { buzzAt, PhoneShot, GraphicShot, Split, BigText, SmallText, HouseIcon } from "./kit";
import { FONT_TITLE } from "../../src/fonts";
import type { ShotComponent } from "../../src/episode/types";

// ------------------------------------------------------------ s01 acorda com o celular
const s01: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l001");
  const wake = l.start + sec(1.3);
  const sitUp = l.start + sec(2.2);
  const grab = l.end - sec(0.6);
  const buzz = buzzAt(f, [3, wake, grab]);
  const grabbed = f >= grab + 6;
  const pose = poseTrack(f, [[0, "sleep"], [sitUp, { base: "sitLean", handF: "open", armF: [40, 40] }], [grab, { base: "phoneUp", legF: [88, 88], legB: [84, 84] }]], 12);
  const x = track(f, [[sitUp, 330], [sitUp + 12, 560, "out"]]);
  const y = track(f, [[sitUp, 909], [sitUp + 12, 905, "out"]]);
  const expr = exprTrack(f, [[0, "sleepy"], [wake, { base: "surprised", lid: 0.35 }], [sitUp + 10, "confused"], [grab + 8, "surprised"]]);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 712, y: 735, zoom: 2.7 }, { f: l.start + 4, x: 712, y: 735, zoom: 2.7 }, { f: l.start + 36, x: 470, y: 640, zoom: 1.45 }, { f: sitUp + 6, x: 520, y: 640, zoom: 1.5 }, { f: grab + 4, x: 620, y: 560, zoom: 2.0 }, { f: dur, x: 630, y: 550, zoom: 2.15 }]}>
      <S.Bedroom frame={f} time="morning" onNightstand={!grabbed ? <g transform={`translate(${buzz * 3}, 0) rotate(-90)`}><Phone glow={buzz ? 1 : 0.2} buzz={buzz} /></g> : null}>
        <Character def={CAST.voce} frame={f} x={x} y={y} pose={pose} expr={expr} gaze={f < wake ? [0, 0] : [0.8, 0.3]} holdF={grabbed ? <Phone glow={buzz ? 1 : 0.6} buzz={buzz} /> : undefined} shadow={false} />
        {f < wake && [0, 1, 2].map((i) => { const t = ((f + i * 14) % 42) / 42; return <text key={i} x={150 + t * 60 + i * 10} y={700 - t * 120} fontFamily={FONT_TITLE} fontWeight={700} fontSize={36 + i * 8} fill={PAL.ink} opacity={Math.sin(t * Math.PI)}>z</text>; })}
      </S.Bedroom>
    </Camera>
  );
};

// ------------------------------------------------------------ s02 tela do banco
const s02: ShotComponent = ({ frame: f, dur }) => {
  const l2 = useLine("l002");
  const l3 = useLine("l003");
  const notif = l2.start + sec(1.0);
  const countEnd = l3.end - sec(0.2);
  const bal = 47.32 + 1_000_000 * prog(f, l3.start, countEnd, "in");
  const enter = EASE.backOut(clamp(f / 14));
  return (
    <Camera frame={f} keys={[{ f: 0, zoom: 1 }, { f: l3.start, zoom: 1.04 }, { f: countEnd, zoom: 1.12, ease: "in" }, { f: dur, zoom: 1.14 }]} shakes={[{ at: countEnd, amp: 16, dur: 14 }]}>
      <S.GraphicBg frame={f} color="#18454a" color2="#21616a">
        <PhoneScreen frame={f} balance={bal} notifAt={notif} highlight={prog(f, l3.start, countEnd)} y={560 + (1 - enter) * 900} scale={0.8} tilt={-3 + noise(f / 40, 2) * 1.5} />
        <ImpactLines frame={f} at={countEnd} x={960} y={420} r={430} color="#fff" />
        <Confetti frame={f} at={countEnd} x={960} y={420} n={50} />
        <MoneyRain frame={f} start={countEnd - 4} count={26} />
      </S.GraphicBg>
    </Camera>
  );
};

// ------------------------------------------------------------ s03 conta os zeros (close)
const s03: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l004");
  const zeros = [1.2, 1.6, 2.0].map((t) => l.start + sec(t));
  const six = l.end - sec(0.6);
  const digits = "R$ 1.000.000,00";
  return (
    <Camera frame={f} keys={[{ f: 0, x: 580, y: 600, zoom: 2.3 }, { f: dur, x: 580, y: 620, zoom: 2.7, ease: "linear" }]} shakes={[{ at: six, amp: 10 }]}>
      <S.Bedroom frame={f} time="morning">
        <Character def={CAST.voce} frame={f} x={560} y={905} pose={{ base: "phoneUp", legF: [88, 88], legB: [84, 84] }} holdF={<Phone glow={0.8} />}
          expr={exprTrack(f, [[0, "confused"], [zeros[0], { base: "surprised", lid: 0 }], [six, "shocked"]])} gaze={[0.9, 0.4]} shadow={false} />
      </S.Bedroom>
      <ScreenLayer>
        <g transform="translate(1330,300)" opacity={clamp((f - zeros[0] + 6) / 6)}>
          <rect x={-420} y={-90} width={840} height={150} rx={30} fill="#fffdf8" stroke={PAL.ink} strokeWidth={6} />
          {digits.split("").map((c, i) => {
            const zi = [5, 6, 7, 9, 10, 11].indexOf(i);
            const hit = zi >= 0 && f >= zeros[0] + zi * 5;
            return (
              <g key={i} transform={`translate(${-380 + i * 52},20)`}>
                {hit && <circle cx={20} cy={-26} r={30 * pop(f, zeros[0] + zi * 5)} fill={PAL.gold} opacity={0.75} />}
                <text x={20} y={0} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={80} fill={PAL.ink}>{c}</text>
              </g>
            );
          })}
        </g>
        {f > six && <BigText x={1330} y={520} text="SEIS ZEROS" size={110 * pop(f, six)} color={PAL.gold} />}
      </ScreenLayer>
    </Camera>
  );
};

// ------------------------------------------------------------ s04 pula na cama
const s04: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l005");
  const js = [2.2, 3.0, 3.8].map((t) => l.start + sec(t) - 4);
  let j = { y: 0, squash: 1, air: false };
  for (const s of js) { const r = jumpAt(f, s, 95, 18); if (r.y !== 0 || r.squash !== 1) j = r; }
  const standUp = l.start + sec(1.2);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 600, y: 560, zoom: 1.5 }, { f: standUp, x: 560, y: 560, zoom: 1.35 }, { f: dur, x: 520, y: 560, zoom: 1.2, ease: "linear" }]}>
      <S.Bedroom frame={f} time="morning" blanketFold={0.4}>
        <Character def={CAST.voce} frame={f} x={track(f, [[standUp, 560], [standUp + 14, 420, "inOut"]])} y={track(f, [[standUp, 905], [standUp + 14, 795, "inOut"]])} lift={j.y}
          pose={f < standUp ? { base: "phoneUp", legF: [88, 88], legB: [84, 84] } : { ...(j.air ? { base: "armsUp" as const } : { base: "cheer" as const }), squash: j.squash, handF: "hold" as const }}
          expr={f < standUp ? "greedy" : "ecstatic"} holdF={<Phone glow={0.6} />} gaze={[0.3, -0.5]} shadow={f > standUp} />
      </S.Bedroom>
      <ScreenLayer>{f > standUp && <MoneyRain frame={f} start={standUp} count={30} seed={4} />}</ScreenLayer>
    </Camera>
  );
};

// ------------------------------------------------------------ s05 telejornal: não é golpe
const s05: ShotComponent = ({ frame: f, dur }) => {
  const talk = useSpeaking("reporter", f);
  return (
    <Camera frame={f} keys={[{ f: 0, zoom: 1.0 }, { f: dur, zoom: 1.1, x: 880, ease: "linear" }]} handheld={0.2}>
      <S.GraphicBg frame={f} color="#111" color2="#222">
        <NewsBroadcast frame={f} anchor={CAST.lu} headline="BC confirma: Pix de R$ 1 milhão não é golpe" talking={talk} expr="neutral" />
      </S.GraphicBg>
    </Camera>
  );
};

// ------------------------------------------------------------ s06 o país inteiro
const s06: ShotComponent = ({ frame: f, dur }) => {
  const l7 = useLine("l007");
  const l8 = useLine("l008");
  const spots = [[380, 420], [820, 300], [1250, 380], [1600, 260], [520, 600], [1050, 560], [1450, 540], [300, 250], [1750, 470], [700, 470], [1200, 200], [950, 420]];
  const kidsAt = l7.start + Math.round((l7.end - l7.start) * 0.38);
  const kidPop = pop(f, kidsAt);
  const oldPop = pop(f, kidsAt + 14);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 860, y: 520, zoom: 1.08 }, { f: l8.start, x: 1060, y: 560, zoom: 1.16, ease: "linear" }, { f: dur, x: 960, y: 520, zoom: 0.9, ease: "inOut" }]}>
      <S.City frame={f} time="morning">
        {spots.map(([x, y], i) => <NotifBubble key={i} frame={f} at={l7.start + 6 + i * 7} x={x + 120} y={y} title="Pix recebido" body="+ R$ 1.000.000,00" scale={0.42 + (i % 3) * 0.06} />)}
        <g opacity={clamp(kidPop * 2)}>
          <Character def={CAST.theo} frame={f} x={700} y={900 + (1 - kidPop) * 200} pose={{ base: "cheer", handF: "hold", armF: [150, 30] }} holdF={<Phone glow={0.8} />} expr="ecstatic" lift={jumpAt(f, kidsAt + 20, 70, 16).y} />
        </g>
        <g opacity={clamp(oldPop * 2)}>
          <Character def={CAST.joao} frame={f} x={1420} y={900 + (1 - oldPop) * 200} facing={-1} pose="holdPhone" holdF={<Phone glow={0.8} />} expr={f > kidsAt + 40 ? "shocked" : "surprised"} gaze={[0.5, 0.8]} />
        </g>
      </S.City>
      <ScreenLayer>
        {f > l8.start && (
          <g>
            <rect x={460} y={830} width={1000} height={170} rx={30} fill="#1d2347" opacity={0.85 * clamp((f - l8.start) / 6)} />
            <Counter frame={f} to={213_400_000} f0={l8.start} f1={l8.end - 6} x={960} y={940} size={96} color={PAL.gold} />
            <SmallText x={960} y={985} text="Pix ao mesmo tempo" color="#fff" size={30} opacity={clamp((f - l8.start) / 6)} />
          </g>
        )}
      </ScreenLayer>
    </Camera>
  );
};

// ------------------------------------------------------------ s07 as regras
const s07: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l009");
  return (
    <GraphicShot frame={f} dur={dur}>
      <BigText x={960} y={240} text="AS REGRAS" size={120 * pop(f, l.start)} color={PAL.gold} />
      <CheckItem frame={f} at={l.start + sec(1.9)} x={460} y={460} text="O dinheiro é de verdade" />
      <CheckItem frame={f} at={l.start + sec(3.1)} x={460} y={620} text="Já está na conta" />
      <CheckItem frame={f} at={l.start + sec(4.1)} x={460} y={780} text="Ninguém precisa devolver" />
      <g transform={`translate(1650,${860 + Math.sin(f / 10) * 8})`}><Character def={CAST.voce} frame={f} x={0} y={140} scale={0.8} pose="point" expr="happy" facing={-1} /></g>
    </GraphicShot>
  );
};

// ------------------------------------------------------------ s08 os preços continuam os mesmos
const s08: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l010");
  const end = l.end;
  const items = [["Pão", "R$ 0,80"], ["Café", "R$ 3,00"], ["Ônibus", "R$ 5,00"], ["Aluguel", "R$ 1.200"]];
  return (
    <GraphicShot frame={f} dur={dur} color="#2b2346" color2="#3d3363" shakes={[{ at: end - 3, amp: 14 }]}>
      <BigText x={960} y={230} text="PREÇOS DE ONTEM" size={96} color="#fff" opacity={clamp((f - 4) / 8)} />
      {items.map(([a, b], i) => (
        <g key={a} transform={`translate(${330 + i * 420},${560}) scale(${pop(f, 10 + i * 8)})`}>
          <PriceTag price={b} scale={1.1} swing={Math.sin((f + i * 20) / 12) * 6} />
          <SmallText x={0} y={150} text={a} color="#fff" size={44} />
        </g>
      ))}
      <g transform={`translate(960,840)`}>
        <circle r={70} fill="#fff" stroke={PAL.ink} strokeWidth={7} />
        <line x1={0} y1={0} x2={0} y2={-48} stroke={PAL.ink} strokeWidth={8} strokeLinecap="round" transform={`rotate(${f * 6})`} />
        <line x1={0} y1={0} x2={34} y2={0} stroke={PAL.ink} strokeWidth={8} strokeLinecap="round" transform={`rotate(${f * 0.5})`} />
      </g>
      <Stamp frame={f} at={end - 4} x={960} y={1000} text="POR ENQUANTO..." size={90} color="#fff" bg={PAL.red} rot={-3} />
    </GraphicShot>
  );
};

// ------------------------------------------------------------ s09 cozinha: primeira hora
const s09: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l011");
  const ironic = l.start + Math.round((l.end - l.start) * 0.55);
  const buzz = buzzAt(f, [l.end - sec(0.2)]);
  return (
    <Camera frame={f} keys={[{ f: 0, x: 1000, y: 560, zoom: 1.15 }, { f: ironic, x: 1060, y: 600, zoom: 1.3 }, { f: dur, x: 1080, y: 560, zoom: 1.9, ease: "inOut" }]}>
      <S.Kitchen frame={f} time="day">
        <Character def={CAST.voce} frame={f + 3} x={1080 + Math.sin(f / 9) * 20} y={S.KITCHEN_FLOOR + 30} lift={-Math.abs(Math.sin(f / 4.5)) * (f < ironic ? 18 : 0)}
          pose={f < ironic ? { base: "cheer", handF: "hold" } : { base: "holdPhone" }} holdF={<Phone glow={buzz ? 1 : 0.5} buzz={buzz} />}
          expr={f < ironic ? "joy" : f < l.end - 4 ? "smug" : "surprised"} gaze={f < ironic ? [0.4, -0.4] : [0.5, 0.8]} />
      </S.Kitchen>
    </Camera>
  );
};

// ------------------------------------------------------------ s10 Bia ligando (tela dividida)
const s10: ShotComponent = ({ frame: f, dur }) => {
  const biaTalk = useSpeaking("bia", f);
  const p = EASE.backOut(clamp(f / 10));
  return (
    <Split p={p}
      left={<Camera frame={f} state={{ x: 1340, y: 600, zoom: 1.8 }}><S.Kitchen frame={f}><Character def={CAST.voce} frame={f} x={1060} y={S.KITCHEN_FLOOR + 30} pose={{ base: "phoneUp", armF: [20, 160] }} holdF={<Phone />} expr={f < 20 ? "happy" : "surprised"} gaze={[0.7, 0]} /></S.Kitchen></Camera>}
      right={<Camera frame={f} state={{ x: 720, y: 600, zoom: 1.7 }}><S.Bedroom frame={f} time="day"><Character def={CAST.bia} frame={f} x={1000} y={S.BEDROOM_FLOOR + 30} facing={-1} pose={{ base: "cheer", armF: [20, 160], handF: "hold" }} holdF={<Phone />} expr="ecstatic" talking={biaTalk} lift={jumpAt(f % 22, 2, 40, 14).y} /></S.Bedroom></Camera>}
    />
  );
};

// ------------------------------------------------------------ s11 app de compras
const s11: ShotComponent = ({ frame: f, dur }) => {
  const l = useLine("l013");
  const at = (t: number) => l.start + sec(t);
  const tv = <g><rect x={-50} y={-36} width={100} height={64} rx={6} fill="#2d2a38" stroke={PAL.ink} strokeWidth={4} /><rect x={-42} y={-28} width={84} height={48} fill="#4f7fbf" /></g>;
  const sofa = <g><rect x={-56} y={-30} width={112} height={40} rx={12} fill="#a684d6" stroke={PAL.ink} strokeWidth={4} /><rect x={-56} y={-56} width={112} height={30} rx={10} fill="#8f6cc4" stroke={PAL.ink} strokeWidth={4} /></g>;
  return (
    <PhoneShot frame={f} dur={dur} color="#7a3b1e" color2="#9a5230">
      <ShopApp frame={f} items={[
        { name: "Smart TV 75\"", price: "R$ 6.999,00", icon: tv, at: at(2.6) },
        { name: "Videogame", price: "R$ 4.499,00", icon: <GameConsole />, at: at(4.3) },
        { name: "Sofá retrátil", price: "R$ 3.890,00", icon: sofa, at: at(6.4) },
      ]} total={f > at(6.6) ? "Finalizar compra" : undefined} />
    </PhoneShot>
  );
};

// ------------------------------------------------------------ s12 app cai / 47 dias
const s12: ShotComponent = ({ frame: f, dur }) => {
  const l14 = useLine("l014");
  const l15 = useLine("l015");
  const crash = l14.end - sec(0.7);
  return (
    <PhoneShot frame={f} dur={dur} color="#7a3b1e" color2="#9a5230" shakes={[{ at: crash, amp: 12 }]}>
      {f < l15.start - 4 ? (
        <g>
          <ShopApp frame={f + 999} items={[{ name: "Finalizando…", price: "aguarde", icon: <circle r={30} fill="none" stroke={PAL.teal} strokeWidth={8} strokeDasharray="60 120" transform={`rotate(${f * 12})`} />, at: 0 }]} />
          {f >= crash && <ErrorScreen frame={f} at={crash} />}
        </g>
      ) : (
        <BigInfoScreen frame={f} at={l15.start} header="CompraJá" color="#ff8a3d" label="Previsão de entrega" value="47 dias" valueColor={PAL.red} sub="Alta demanda em todo o Brasil" />
      )}
    </PhoneShot>
  );
};

// ------------------------------------------------------------ s12b quita as dívidas
const s12b: ShotComponent = ({ frame: f, dur }) => {
  const b = useLine("l015b");
  const c = useLine("l015c");
  return (
    <PhoneShot frame={f} dur={dur}>
      <DebtList frame={f} items={[
        { name: "Cartão de crédito", value: "R$ 4.380,12", at: b.start + sec(3.4) },
        { name: "Cheque especial", value: "R$ 1.912,50", at: b.start + sec(4.4) },
        { name: "Parcelas da moto", value: "R$ 9.740,00", at: b.start + sec(5.6) },
      ]} />
      {f > c.start && (
        <g transform={`translate(300,880) scale(${pop(f, c.start)})`}>
          <rect x={-260} y={-70} width={520} height={130} rx={30} fill={PAL.money} stroke={PAL.ink} strokeWidth={6} />
          <text y={20} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={54} fill="#fff">Dívidas: R$ 0,00</text>
        </g>
      )}
    </PhoneShot>
  );
};

// ------------------------------------------------------------ s13 a rua inteira já sabe (Neide)
const s13: ShotComponent = ({ frame: f, dur }) => {
  const l6 = useLine("l016");
  const l7 = useLine("l017");
  const W0 = sec(0.8);
  const W1 = l6.start + sec(2.0);
  const w = walkBetween(f, W0, W1, 515, 1180);
  const reveal = l6.start + Math.round((l6.end - l6.start) * 0.55);
  const neideTalking = useSpeaking("neide", f);
  const extras = [extra(3), extra(8), extra(12)];
  const camX = track(f, [[0, 620], [W0, 620], [W1, 1150, "inOut"], [reveal, 1150], [reveal + 18, 1500, "inOut"], [l7.start - 4, 1500], [l7.start + 12, 1330, "inOut"]]);
  const camZ = track(f, [[0, 1.35], [reveal, 1.35], [reveal + 18, 0.78, "inOut"], [l7.start - 4, 0.78], [l7.start + 12, 1.55, "inOut"], [dur, 1.62]]);
  const camY = track(f, [[0, 690], [reveal, 690], [reveal + 18, 560, "inOut"], [l7.start - 4, 560], [l7.start + 12, 700, "inOut"]]);
  return (
    <Camera frame={f} state={{ x: camX, y: camY, zoom: camZ }}>
      <S.Street frame={f} time="day" gateOpen={prog(f, 0, sec(0.7), "out")}>
        {extras.map((d, i) => (
          <Character key={i} def={d} frame={f + i * 9} x={1950 + i * 230} y={S.STREET_WALK} facing={i % 2 ? -1 : 1} pose={i === 1 ? "armsUp" : i === 0 ? { base: "cheer", handF: "hold" } : "wave"} wave={i === 2 ? 1 : 0}
            holdF={i === 0 ? <Phone glow={0.7} /> : undefined} expr={i === 1 ? "joy" : "ecstatic"} lift={i === 1 ? jumpAt(f % 34, 4, 60, 18).y : 0} />
        ))}
        <Character def={CAST.neide} frame={f} x={1530} y={S.STREET_WALK} facing={-1}
          pose={poseTrack(f, [[0, "holdPhone"], [l7.start, { base: "wave", handB: "hold", armB: [40, 70] }], [l7.start + sec(1.6), { base: "pointUp", handB: "hold", armB: [40, 70] }]])}
          holdF={f < l7.start ? <Phone glow={0.7} /> : undefined} holdB={f >= l7.start ? <Phone glow={0.7} /> : undefined} wave={f >= l7.start && f < l7.start + sec(1.6) ? 1 : 0}
          expr={f < l7.start ? { base: "happy", lid: 0.2 } : "ecstatic"} talking={neideTalking} gaze={f < l7.start ? [0.4, 0.9] : [0.6, 0]} />
        <Character def={CAST.voce} frame={f} x={w.x} y={S.STREET_WALK} walk={w} pose={f < l7.start ? "relaxed" : f < l7.start + sec(1.8) ? "shocked" : "shrug"}
          expr={f < reveal ? "happy" : f < l7.start + sec(1.8) ? "surprised" : "laughing"} gaze={f < reveal ? [0.6, 0] : [1, -0.1]} />
        {f > l7.start + sec(1.4) && (
          <g transform={`translate(${1500 - (f - l7.start - sec(1.4)) * 6},${560 - (f - l7.start - sec(1.4)) * 4}) rotate(-20) scale(${pop(f, l7.start + sec(1.4))})`}>
            <path d="M-50,0 L40,-8 Q60,0 40,8 Z M-10,-4 L-30,-40 L-14,-40 L14,-4 Z M-10,4 L-30,40 L-14,40 L14,4 Z M-44,0 L-58,-18 L-50,-18 L-36,0 Z" fill="#fff" stroke={PAL.ink} strokeWidth={4} strokeLinejoin="round" />
          </g>
        )}
      </S.Street>
    </Camera>
  );
};

// ------------------------------------------------------------ s14 rojão e a lancha
const s14: ShotComponent = ({ frame: f, dur }) => {
  const l18 = useLine("l018");
  const l19 = useLine("l019");
  const boatAt = l18.start + Math.round((l18.end - l18.start) * 0.5);
  const fw = [l18.start + sec(0.3), l18.start + sec(1.3), l18.start + sec(2.0)];
  const extras = [extra(2), extra(5), extra(9), extra(14)];
  return (
    <Camera frame={f} keys={[{ f: 0, x: 1500, y: 500, zoom: 0.8 }, { f: boatAt, x: 1700, y: 540, zoom: 0.85, ease: "linear" }, { f: boatAt + 14, x: 2200, y: 720, zoom: 1.25, ease: "inOut" }, { f: l19.start, x: 2200, y: 720, zoom: 1.3 }, { f: l19.start + 10, x: 2240, y: 700, zoom: 1.5, ease: "snap" }, { f: dur, x: 2240, y: 700, zoom: 1.55 }]}>
      <S.Street frame={f} time="day"
        back={fw.map((t, i) => <Firework key={i} x={900 + i * 500} y={180 + (i % 2) * 60} t={f - t} color={[PAL.gold, PAL.red, PAL.teal][i]} />)}>
        {extras.map((d, i) => (
          <Character key={i} def={d} frame={f + i * 7} x={900 + i * 260} y={S.STREET_WALK} facing={i % 2 ? -1 : 1} pose={i % 2 ? "cheer" : "armsUp"} expr={i % 2 ? "joy" : "ecstatic"} lift={jumpAt((f + i * 9) % 30, 4, 50, 16).y} />
        ))}
        <g transform={`translate(2120,${S.STREET_WALK + 20}) scale(0.75)`}>
          <rect x={-240} y={0} width={480} height={20} fill="#6f7f8f" stroke={PAL.ink} strokeWidth={4} />
          {[-160, 160].map((x) => <circle key={x} cx={x} cy={30} r={26} fill="#2d2a38" stroke={PAL.ink} strokeWidth={4} />)}
          <Speedboat />
          {f > boatAt && <g transform={`translate(0,-160) scale(${pop(f, boatAt)})`}><rect x={-80} y={-34} width={160} height={50} rx={10} fill={PAL.red} stroke={PAL.ink} strokeWidth={4} /><text y={2} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={30} fill="#fff">NOVA!</text></g>}
        </g>
        <Character def={extra(17)} frame={f} x={2380} y={S.STREET_WALK} facing={-1} pose={f < l19.start ? { base: "point", armF: [110, 0] } : "shrug"} expr={f < l19.start ? "smug" : "confused"} gaze={[-0.5, 0]} />
      </S.Street>
      <ScreenLayer>
        {f > l19.start + 4 && (
          <g transform={`translate(1500,200) scale(${pop(f, l19.start + 4)})`}>
            <rect x={-300} y={-70} width={600} height={140} rx={30} fill="#fff" stroke={PAL.ink} strokeWidth={6} />
            <path d="M-250,30 q30,-40 60,0 t60,0 t60,0" fill="none" stroke="#3f8fd1" strokeWidth={8} />
            <text x={80} y={20} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={52} fill={PAL.ink}>MAR: 500 km</text>
          </g>
        )}
      </ScreenLayer>
    </Camera>
  );
};

// ------------------------------------------------------------ s14b o milionário e o porteiro
const s14b: ShotComponent = ({ frame: f, dur }) => {
  const a = useLine("l019b");
  const c = useLine("l019c");
  const rich = { ...extra(1), id: "rico", shirt: { style: "jacket" as const, color: "#2d3770" }, accessories: { glasses: "#c9a227" } };
  const porter = { ...extra(6), id: "porteiro", shirt: { style: "polo" as const, color: "#6f7f8f" }, accessories: { cap: "#2d3770" } };
  return (
    <Camera frame={f} keys={[{ f: 0, x: 900, y: 500, zoom: 1.0 }, { f: c.start, x: 960, y: 620, zoom: 1.35, ease: "inOut" }, { f: dur, x: 960, y: 620, zoom: 1.45 }]}>
      <S.City frame={f} time="morning" traffic={0.4}>
        <g transform="translate(560,0)">
          <rect x={-150} y={S.CITY_GROUND - 360} width={300} height={330} rx={10} fill="#c9cfd8" stroke={PAL.ink} strokeWidth={5} />
          <rect x={-120} y={S.CITY_GROUND - 330} width={240} height={140} fill="#bfe6f7" stroke={PAL.ink} strokeWidth={4} />
          <text x={0} y={S.CITY_GROUND - 370} textAnchor="middle" fontFamily={FONT_TITLE} fontWeight={700} fontSize={34} fill={PAL.ink}>PORTARIA</text>
        </g>
        <Character def={porter} frame={f} x={700} y={S.CITY_GROUND - 20} facing={1} pose={f < c.start ? { base: "cheer", handF: "hold" } : "armsUp"} holdF={<Phone glow={0.8} />} expr={f < c.start ? "ecstatic" : "joy"} lift={jumpAt(f % 26, 2, 40, 14).y} />
        <Character def={rich} frame={f} x={1220} y={S.CITY_GROUND - 20} facing={-1} pose={f < c.start ? "holdPhone" : "tantrum"} holdF={<Phone glow={0.6} />} expr={f < a.mid ? "smug" : f < c.start ? "disbelief" : "frustrated"} gaze={[0.6, f < c.start ? 0.8 : 0]} />
        {f > c.start + sec(0.6) && <BigText x={960} y={S.CITY_GROUND - 360} text="=" size={180 * pop(f, c.start + sec(0.6))} color={PAL.gold} />}
      </S.City>
    </Camera>
  );
};

export const SHOTS_A = { s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11, s12, s12b, s13, s14, s14b };
export { Bread, Car, HouseIcon };

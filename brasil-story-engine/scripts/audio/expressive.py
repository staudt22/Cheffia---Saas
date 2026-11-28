"""
NARRAÇÃO EXPRESSIVA — indicações entre colchetes (estilo ElevenLabs v3 / MiniMax Audio).

O texto da fala pode conter tags curtas:
    "[reflexivo] Mas três dias depois… [pausa curta] você percebe o problema."

- ElevenLabs (eleven_v3): as tags vão direto para a API (ela interpreta).
- Kokoro (local): cada tag vira controle real de voz:
    estilo   → velocidade, tom (semitons) e volume do trecho seguinte (até a próxima tag de estilo)
    pausa    → silêncio
    respiração/suspiro → som de respiração sintetizado
Tags desconhecidas são ignoradas com aviso (nunca são lidas em voz alta).
"""
from __future__ import annotations
import re
import unicodedata
import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000

# estilo: (velocidade×, tom em semitons, ganho dB)
STYLES = {
    "neutro": (1.0, 0.0, 0.0), "normal": (1.0, 0.0, 0.0),
    "animado": (1.09, 0.8, 1.5), "empolgado": (1.12, 1.2, 2.0), "eufórico": (1.15, 1.6, 2.5), "euforico": (1.15, 1.6, 2.5),
    "alegre": (1.06, 0.8, 1.0), "sorrindo": (1.04, 0.6, 0.5), "rindo": (1.06, 1.0, 0.5),
    "reflexivo": (0.9, -0.6, -1.0), "pensativo": (0.9, -0.5, -1.0), "nostálgico": (0.88, -0.6, -1.5), "nostalgico": (0.88, -0.6, -1.5),
    "suavemente": (0.92, -0.3, -3.5), "baixinho": (0.93, -0.2, -5.0), "sussurrando": (0.9, -0.2, -6.5), "calmo": (0.93, -0.3, -1.5),
    "sério": (0.94, -0.9, 0.0), "serio": (0.94, -0.9, 0.0), "grave": (0.92, -1.2, 0.5), "dramático": (0.87, -1.2, 1.0), "dramatico": (0.87, -1.2, 1.0),
    "tenso": (1.0, -0.4, 0.5), "preocupado": (0.97, -0.3, 0.0), "nervoso": (1.1, 0.5, 0.5), "apressado": (1.15, 0.3, 0.5), "rápido": (1.15, 0.0, 0.0), "rapido": (1.15, 0.0, 0.0),
    "devagar": (0.85, 0.0, 0.0), "lentamente": (0.85, 0.0, 0.0), "pausado": (0.88, 0.0, 0.0),
    "irônico": (0.96, 0.5, 0.0), "ironico": (0.96, 0.5, 0.0), "sarcástico": (0.95, 0.6, 0.0), "sarcastico": (0.95, 0.6, 0.0),
    "surpreso": (1.05, 1.4, 1.5), "chocado": (0.95, 1.0, 1.5), "incrédulo": (0.94, 0.9, 0.5), "incredulo": (0.94, 0.9, 0.5),
    "triste": (0.88, -0.8, -2.0), "cansado": (0.88, -0.6, -2.0), "derrotado": (0.86, -0.9, -2.5),
    "misterioso": (0.9, -0.6, -2.0), "suspense": (0.9, -0.5, -1.5), "intrigado": (0.95, 0.3, -0.5),
    "épico": (0.9, -0.8, 2.0), "epico": (0.9, -0.8, 2.0), "solene": (0.88, -0.8, 0.5), "enfático": (0.95, 0.0, 2.0), "enfatico": (0.95, 0.0, 2.0),
    "conspiratório": (0.92, -0.3, -4.0), "conspiratorio": (0.92, -0.3, -4.0), "aliviado": (0.94, -0.2, -0.5),
}
PAUSES = {"pausa curta": 0.35, "pausa": 0.6, "pausa longa": 1.0, "pausa dramática": 1.25, "pausa dramatica": 1.25, "silêncio": 1.2, "silencio": 1.2, "breve pausa": 0.3}
BREATHS = {"respira fundo": ("inhale", 0.75), "respira": ("inhale", 0.45), "inspira": ("inhale", 0.6), "suspira": ("sigh", 0.9), "suspiro": ("sigh", 0.9), "expira": ("sigh", 0.7)}
# tags que o Kokoro não consegue fazer de verdade → viram um estilo aproximado
APPROX = {"dá uma risadinha": "sorrindo", "da uma risadinha": "sorrindo", "risadinha": "sorrindo", "ri": "rindo", "risada": "rindo", "gargalha": "rindo",
          "engole seco": "nervoso", "hesitante": "pausado", "gaguejando": "nervoso"}

TAG_RE = re.compile(r"\[([^\]]+)\]")


def _key(s: str) -> str:
    return re.sub(r"\s+", " ", s.strip().lower())


def strip_tags(text: str) -> str:
    return re.sub(r"\s{2,}", " ", TAG_RE.sub("", text)).strip()


def parse(text: str):
    """→ lista de eventos: ("say", texto, estilo) | ("pause", s) | ("breath", tipo, s)"""
    events, style, pos = [], "neutro", 0
    for m in TAG_RE.finditer(text):
        chunk = text[pos:m.start()].strip()
        if chunk:
            events.append(("say", chunk, style))
        pos = m.end()
        tag = _key(m.group(1))
        if tag in PAUSES:
            events.append(("pause", PAUSES[tag]))
        elif tag in BREATHS:
            events.append(("breath", *BREATHS[tag]))
            events.append(("pause", 0.12))
        elif tag in STYLES:
            style = tag
        elif tag in APPROX:
            style = APPROX[tag]
        else:
            # combinações tipo "animado, rápido" → usa a primeira conhecida
            parts = [p.strip() for p in re.split(r"\s*(?:,|/|\se\s)\s*", tag)]
            known = next((p for p in parts if p in STYLES), None)
            if known:
                style = known
            else:
                print(f"  [expressivo] tag ignorada no Kokoro: [{m.group(1)}]")
    tail = text[pos:].strip()
    if tail:
        events.append(("say", tail, style))
    return events


def breath(kind: str, d: float, seed: int = 0) -> np.ndarray:
    """Respiração sintetizada: ruído filtrado com formante, envelope de inspiração/suspiro."""
    n = int(d * SR)
    r = np.random.default_rng(seed + 31)
    x = r.standard_normal(n)
    lo, hi = (500, 2600) if kind == "inhale" else (250, 1600)
    y = sosfilt(butter(2, [lo / (SR / 2), hi / (SR / 2)], "band", output="sos"), x)
    t = np.linspace(0, 1, n)
    env = (np.sin(np.pi * t) ** 1.5) * (t ** 0.4 if kind == "inhale" else (1 - t) ** 0.3)
    y = y * env
    y = y / (np.max(np.abs(y)) or 1) * (0.11 if kind == "inhale" else 0.09)
    return y.astype(np.float32)


def has_tags(text: str) -> bool:
    return bool(TAG_RE.search(text))


def to_ascii_tag(s: str) -> str:
    return unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()

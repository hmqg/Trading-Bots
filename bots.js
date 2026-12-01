/* ==========================================================
   DEINE DATEN — nur diese Datei musst du bearbeiten.
   ========================================================== */

window.SITE_CONFIG = {
  telegramUrl: "https://t.me/Hmqgx",
  telegramHandle: "@Hmqgx",

  // Sätze, die im Hero getippt werden
  heroPhrases: [
    "Strategien lernen. Testen. Automatisieren.",
    "Breakout · Liquidity Sweep · Trend Following",
    "Risikomanagement zuerst.",
    "Nur die besten Ideen werden Bots.",
  ],
};

/*
  Felder pro Bot:
  name         Name des Bots
  market       Markt / Instrument, z. B. "XAUUSD"
  strategy     Strategie-Typ, nur grob (keine Details zur Logik!)
  description  1–2 Sätze
  status       "live" | "backtest" | "dev"   (dev = "In Entwicklung")
  profit       Profit in %           z. B. 12.4   (null = noch keine Daten)
  maxDrawdown  Max Drawdown in %     positive Zahl, z. B. 6.8
  winRate      Win Rate in %         z. B. 48.5
  avgRR        Average RR            z. B. 2.1  (wird als 1:2,10 angezeigt)
  trades       Anzahl Trades         z. B. 214
  period       Zeitraum als Text     z. B. "01/2024 – 11/2026"
  equity       Equity-Kurve als Zahlenliste (optional, [] = keine Kurve)
  placeholder  true = zeigt "Beispieldaten". Bei echten Zahlen auf false setzen.

  ALLE ZAHLEN UNTEN SIND PLATZHALTER.
*/

window.BOTS = [
  {
    name: "AURUM-01",
    market: "XAUUSD",
    strategy: "Liquidity Sweep",
    description: "Wartet auf Liquiditätsabgriffe an wichtigen Levels und handelt die Reaktion darauf. Feste Risikogrenze pro Trade.",
    status: "backtest",
    profit: 18.4,
    maxDrawdown: 6.2,
    winRate: 46.5,
    avgRR: 2.3,
    trades: 214,
    period: "01/2023 – 10/2026",
    equity: [100, 101.2, 100.6, 102.4, 103.1, 102.2, 104.0, 105.3, 104.6, 106.2, 107.8, 106.9, 108.1, 109.4, 108.2, 110.1, 111.6, 110.8, 112.3, 113.0, 111.9, 113.8, 115.2, 114.4, 116.1, 117.0, 116.3, 118.4],
    placeholder: true,
  },
  {
    name: "NQ-BREAKER",
    market: "NAS100",
    strategy: "Breakout",
    description: "Handelt Ausbrüche aus der Eröffnungsphase im US-Handel. Höchstens ein Trade pro Tag.",
    status: "live",
    profit: 5.9,
    maxDrawdown: 2.8,
    winRate: 52.6,
    avgRR: 1.6,
    trades: 38,
    period: "08/2026 – 11/2026",
    equity: [100, 100.8, 100.2, 101.5, 102.1, 101.4, 102.6, 103.4, 102.9, 104.1, 104.8, 104.0, 105.2, 105.9],
    placeholder: true,
  },
  {
    name: "TRENDLINE-X",
    market: "EURUSD",
    strategy: "Trend Following",
    description: "Folgt mittelfristigen Trends und bleibt drin, solange der Trend hält. Wenige Trades, große Gewinner.",
    status: "backtest",
    profit: 14.0,
    maxDrawdown: 7.4,
    winRate: 38.2,
    avgRR: 2.9,
    trades: 156,
    period: "01/2022 – 06/2026",
    equity: [100, 99.2, 100.5, 101.8, 100.9, 99.6, 101.2, 103.5, 104.1, 102.8, 103.9, 106.2, 105.1, 104.3, 106.8, 108.9, 107.6, 109.2, 111.5, 110.3, 108.9, 111.2, 113.6, 112.4, 114.0],
    placeholder: true,
  },
  {
    name: "GHOST-SWEEP",
    market: "GER40",
    strategy: "Mean Reversion",
    description: "Neue Idee für den DAX. Aktuell in der Entwicklung, noch keine belastbaren Zahlen.",
    status: "dev",
    profit: null,
    maxDrawdown: null,
    winRate: null,
    avgRR: null,
    trades: null,
    period: "in Arbeit",
    equity: [],
    placeholder: true,
  },
];

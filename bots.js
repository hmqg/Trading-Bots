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

*/

window.BOTS = [
  {
    // Quelle: MT5-Strategietesterbericht "Final test.html"
    // XAUUSD-STD, M5, 2026.01.01 - 2026.11.30, 100 % echte Ticks, Start 10.000 USD, Risiko 0,5 % pro Trade
    name: "ALB Breakout",
    market: "XAUUSD",
    strategy: "Breakout",
    description: "Handelt Ausbrüche auf Gold in der London-Session. Festes Risiko von 0,5 % pro Trade, höchstens ein Trade pro Tag.",
    status: "backtest",
    profit: 14.4,        // Nettogewinn 1.440,22 / Ersteinlage 10.000
    maxDrawdown: 3.04,   // Rückgang Equity relativ
    winRate: 52.68,      // Gewonnene Trades 59 von 112
    avgRR: 1.54,         // Ø Gewinntrade 58,70 / Ø Verlusttrade 38,17
    trades: 112,
    period: "01/2026 – 11/2026",
    equity: [10000, 9960.02, 9919.30, 9959.00, 9994.66, 10055.49, 10015.40, 9967.26, 9931.62, 9900.82, 9871.26, 9832.16, 9785.73, 9827.44, 9863.00, 9834.00, 9900.46, 9872.80, 9923.24, 9886.29, 9935.47, 9919.93, 9875.73, 9874.23, 9823.74, 9823.94, 9891.84, 9989.78, 10027.04, 10097.70, 10187.50, 10259.32, 10350.64, 10363.92, 10385.80, 10344.86, 10383.03, 10398.66, 10380.68, 10376.74, 10405.14, 10483.48, 10578.04, 10662.96, 10628.74, 10659.52, 10695.96, 10695.27, 10649.28, 10626.18, 10730.26, 10734.81, 10688.99, 10792.77, 10898.81, 10984.45, 11074.03, 11030.67, 10982.75, 10986.75, 11084.40, 11143.83, 11095.44, 11175.22, 11132.68, 11198.33, 11309.01, 11263.77, 11225.92, 11241.21, 11319.21, 11377.50, 11441.48, 11420.90, 11367.86, 11462.04, 11415.92, 11371.90, 11466.28, 11464.72, 11409.26, 11512.67, 11467.23, 11511.65, 11458.95, 11406.21, 11394.49, 11471.93, 11419.67, 11452.42, 11471.98, 11427.22, 11395.30, 11352.48, 11368.42, 11457.82, 11488.54, 11595.46, 11553.66, 11507.14, 11460.72, 11403.92, 11362.54, 11372.18, 11472.02, 11415.82, 11363.72, 11396.50, 11339.53, 11424.45, 11448.69, 11476.27, 11440.22],        // Kontostand nach jedem Trade
    placeholder: false,
  },
];

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, ComposedChart, Area
} from "recharts";
import { RefreshCw } from "lucide-react";
import WaveDecoration from "./WaveDecoration";

// Mock EMA/Price data
const emaData = Array.from({ length: 60 }, (_, i) => {
  const base = 150 + Math.sin(i / 5) * 80 + Math.random() * 30;
  return {
    idx: i,
    price: Math.round(base),
    emaShort: Math.round(base + Math.sin(i / 3) * 15),
    emaLong: Math.round(base + Math.cos(i / 4) * 20),
  };
});

// Mock MACD data
const macdData = Array.from({ length: 60 }, (_, i) => ({
  idx: i,
  macd: Math.sin(i / 4) * 15 + Math.random() * 5 - 2.5,
  signal: Math.sin(i / 4 + 0.5) * 12,
  histogram: Math.sin(i / 4) * 3 + Math.random() * 2 - 1,
}));

const indicators = [
  { name: "EMA Short", value: 28 },
  { name: "EMA Long", value: 16 },
  { name: "MACD Signal", value: 18 },
];

const BestStrategy = () => {
  return (
    <section className="section-container">
      <WaveDecoration className="top-0 left-0 w-[600px] -rotate-3" />

      <h2 className="text-4xl md:text-6xl font-bold font-display text-center mb-12 uppercase tracking-wider z-10 text-foreground">
        Best Strategy Trading
      </h2>

      <div className="flex flex-col lg:flex-row gap-8 z-10">
        {/* Indicators panel */}
        <div className="glass-card p-8 w-full lg:w-80">
          <div className="flex items-center gap-2 mb-8">
            <RefreshCw className="w-5 h-5 text-accent" />
            <h3 className="text-xl font-bold font-display text-foreground">Indicators composition</h3>
          </div>

          <div className="space-y-6">
            {indicators.map((ind) => (
              <div key={ind.name}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-foreground">{ind.name}</span>
                  <span className="text-sm text-muted-foreground">{ind.value}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-secondary">
                  <div
                    className="indicator-bar"
                    style={{ width: `${ind.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Charts */}
        <div className="flex-1 space-y-4">
          <div className="glass-card p-4">
            <p className="text-xs text-center text-muted-foreground mb-2">Technical Analysis - Price & EMA</p>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={emaData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(228 25% 22%)" />
                <XAxis dataKey="idx" stroke="hsl(215 20% 55%)" tick={false} />
                <YAxis stroke="hsl(215 20% 55%)" />
                <Tooltip contentStyle={{ background: "hsl(228 35% 14%)", border: "1px solid hsl(228 25% 22%)", borderRadius: "8px", color: "hsl(210 40% 96%)" }} />
                <Line type="monotone" dataKey="price" stroke="hsl(0 0% 80%)" strokeWidth={1} dot={false} />
                <Line type="monotone" dataKey="emaShort" stroke="hsl(230 80% 60%)" strokeWidth={1} dot={false} />
                <Line type="monotone" dataKey="emaLong" stroke="hsl(340 80% 55%)" strokeWidth={1} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card p-4">
            <p className="text-xs text-center text-muted-foreground mb-2">MACD Index</p>
            <ResponsiveContainer width="100%" height={180}>
              <ComposedChart data={macdData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(228 25% 22%)" />
                <XAxis dataKey="idx" stroke="hsl(215 20% 55%)" tick={false} />
                <YAxis stroke="hsl(215 20% 55%)" />
                <Tooltip contentStyle={{ background: "hsl(228 35% 14%)", border: "1px solid hsl(228 25% 22%)", borderRadius: "8px", color: "hsl(210 40% 96%)" }} />
                <Bar dataKey="histogram" fill="hsl(340 60% 50% / 0.5)" />
                <Line type="monotone" dataKey="macd" stroke="hsl(230 80% 60%)" strokeWidth={1.5} dot={false} />
                <Line type="monotone" dataKey="signal" stroke="hsl(340 80% 55%)" strokeWidth={1.5} dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestStrategy;

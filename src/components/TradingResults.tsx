import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot } from "recharts";
import { Gauge, DollarSign, TrendingUp, Target, Percent, BarChart3 } from "lucide-react";
import WaveDecoration from "./WaveDecoration";

// Mock signal data
const signalData = Array.from({ length: 80 }, (_, i) => {
  const base = 30 + i * 0.5 + Math.sin(i / 5) * 15 + Math.random() * 8;
  return { idx: i, price: Math.round(base * 10) / 10 };
});

const stats = [
  { icon: DollarSign, label: "Initial Capital", value: "$10,000" },
  { icon: TrendingUp, label: "Total Profit", value: "$4,250" },
  { icon: Target, label: "Win rate", value: "68%" },
  { icon: DollarSign, label: "Final Capital", value: "$14,250" },
  { icon: Percent, label: "Annualized Return", value: "42.5%" },
  { icon: BarChart3, label: "Average profit", value: "$320/trade" },
];

const TradingResults = () => {
  return (
    <section className="section-container">
      <WaveDecoration className="top-0 left-0 w-[500px]" />
      <WaveDecoration className="bottom-0 right-0 w-[400px] rotate-12" />

      <h2 className="text-5xl md:text-6xl font-bold font-display text-center mb-10 z-10 text-foreground">
        Trading Results
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10 z-10">
        {stats.map((s) => (
          <div key={s.label} className="stat-card">
            <s.icon className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            <div>
              <p className="text-sm text-muted-foreground">{s.label}:</p>
              <p className="text-lg font-bold text-foreground">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card p-8 z-10">
        <div className="flex items-center gap-3 mb-4">
          <Gauge className="w-7 h-7 text-muted-foreground" />
          <h3 className="text-xl font-bold font-display uppercase text-foreground">Plot Signal</h3>
        </div>

        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={signalData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(228 25% 22%)" />
            <XAxis dataKey="idx" stroke="hsl(215 20% 55%)" tick={false} />
            <YAxis stroke="hsl(215 20% 55%)" />
            <Tooltip contentStyle={{ background: "hsl(228 35% 14%)", border: "1px solid hsl(228 25% 22%)", borderRadius: "8px", color: "hsl(210 40% 96%)" }} />
            <Line type="monotone" dataKey="price" stroke="hsl(0 0% 85%)" strokeWidth={1.5} dot={false} />
            {/* Buy signals */}
            <ReferenceDot x={10} y={signalData[10]?.price} r={5} fill="hsl(140 70% 50%)" stroke="none" />
            <ReferenceDot x={25} y={signalData[25]?.price} r={5} fill="hsl(140 70% 50%)" stroke="none" />
            <ReferenceDot x={45} y={signalData[45]?.price} r={5} fill="hsl(140 70% 50%)" stroke="none" />
            <ReferenceDot x={60} y={signalData[60]?.price} r={5} fill="hsl(140 70% 50%)" stroke="none" />
            {/* Sell signals */}
            <ReferenceDot x={18} y={signalData[18]?.price} r={5} fill="hsl(0 70% 55%)" stroke="none" />
            <ReferenceDot x={35} y={signalData[35]?.price} r={5} fill="hsl(0 70% 55%)" stroke="none" />
            <ReferenceDot x={55} y={signalData[55]?.price} r={5} fill="hsl(0 70% 55%)" stroke="none" />
            <ReferenceDot x={72} y={signalData[72]?.price} r={5} fill="hsl(0 70% 55%)" stroke="none" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default TradingResults;

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Users, CalendarDays, CalendarCheck } from "lucide-react";
import WaveDecoration from "./WaveDecoration";

const priceData = [
  { month: "Jan", price: 5.2 },
  { month: "Feb", price: 7.1 },
  { month: "Mar", price: 8.5 },
  { month: "Apr", price: 9.8 },
  { month: "May", price: 9.2 },
  { month: "Jun", price: 13.5 },
];

const ExecutiveSummary = () => {
  return (
    <section className="section-container">
      <WaveDecoration className="top-0 left-0 w-[500px] -rotate-6" />
      <WaveDecoration className="bottom-0 right-0 w-[400px] rotate-12" />

      <h2 className="text-5xl md:text-6xl font-bold font-display mb-12 z-10 text-foreground">
        Executive Summary
      </h2>

      <div className="flex flex-col lg:flex-row gap-8 z-10">
        {/* Left panel - inputs */}
        <div className="glass-card p-8 w-full lg:w-80 flex flex-col gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-bold uppercase tracking-wider text-foreground">Stock Ticker</span>
            </div>
            <div className="gradient-button text-center text-sm py-3">------</div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4">
              <CalendarDays className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-bold uppercase tracking-wider text-foreground">Starting Date</span>
            </div>
            <div className="gradient-button text-center text-sm py-3">DD/MM/YYYY</div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4">
              <CalendarCheck className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-bold uppercase tracking-wider text-foreground">Ending Date</span>
            </div>
            <div className="gradient-button text-center text-sm py-3">DD/MM/YYYY</div>
          </div>
        </div>

        {/* Right panel - chart */}
        <div className="glass-card p-8 flex-1">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-8 h-8 text-muted-foreground" />
            <div>
              <h3 className="text-xl font-bold font-display text-foreground">Price of ----</h3>
              <p className="text-muted-foreground text-sm">Over the period YYYY-YYYY</p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={priceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(228 25% 22%)" />
              <XAxis dataKey="month" stroke="hsl(215 20% 55%)" />
              <YAxis stroke="hsl(215 20% 55%)" />
              <Tooltip
                contentStyle={{
                  background: "hsl(228 35% 14%)",
                  border: "1px solid hsl(228 25% 22%)",
                  borderRadius: "8px",
                  color: "hsl(210 40% 96%)",
                }}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke="hsl(265 80% 60%)"
                strokeWidth={2}
                dot={{ fill: "hsl(265 80% 60%)", r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default ExecutiveSummary;

import { User, Star, Users, CalendarCheck, DollarSign, TrendingUp } from "lucide-react";
import WaveDecoration from "./WaveDecoration";

const columns = [
  { icon: User, label: "Type" },
  { icon: Star, label: "Entry Date" },
  { icon: Users, label: "Entry Price" },
  { icon: CalendarCheck, label: "Exit Date" },
  { icon: Users, label: "Exit Price" },
  { icon: DollarSign, label: "Profit ($)" },
  { icon: TrendingUp, label: "Profit (%)" },
];

const mockRows = [
  { type: "BUY", entryDate: "01/03/2024", entryPrice: "$142.50", exitDate: "15/03/2024", exitPrice: "$158.30", profitDollar: "+$15.80", profitPct: "+11.1%" },
  { type: "BUY", entryDate: "22/04/2024", entryPrice: "$135.00", exitDate: "10/05/2024", exitPrice: "$149.20", profitDollar: "+$14.20", profitPct: "+10.5%" },
  { type: "SELL", entryDate: "18/06/2024", entryPrice: "$162.40", exitDate: "02/07/2024", exitPrice: "$155.10", profitDollar: "+$7.30", profitPct: "+4.5%" },
  { type: "BUY", entryDate: "15/08/2024", entryPrice: "$148.90", exitDate: "30/08/2024", exitPrice: "$167.50", profitDollar: "+$18.60", profitPct: "+12.5%" },
  { type: "SELL", entryDate: "10/09/2024", entryPrice: "$172.00", exitDate: "25/09/2024", exitPrice: "$168.30", profitDollar: "+$3.70", profitPct: "+2.2%" },
];

const TradingHistory = () => {
  return (
    <section className="section-container">
      <WaveDecoration className="top-0 left-0 w-[600px] -rotate-3" />
      <WaveDecoration className="bottom-0 right-0 w-[500px] rotate-6" />

      <h2 className="text-5xl md:text-6xl font-bold font-display mb-10 z-10 text-foreground">
        Trading History
      </h2>

      <div className="z-10 overflow-x-auto">
        {/* Header */}
        <div className="grid grid-cols-7 gap-3 mb-3">
          {columns.map((col) => (
            <div key={col.label} className="glass-card p-4 flex flex-col items-center gap-2">
              <col.icon className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-bold text-foreground">{col.label}</span>
            </div>
          ))}
        </div>

        {/* Rows */}
        {mockRows.map((row, i) => (
          <div key={i} className="grid grid-cols-7 gap-3 mb-2">
            <div className="glass-card p-3 text-center text-sm text-foreground font-medium">{row.type}</div>
            <div className="glass-card p-3 text-center text-sm text-muted-foreground">{row.entryDate}</div>
            <div className="glass-card p-3 text-center text-sm text-muted-foreground">{row.entryPrice}</div>
            <div className="glass-card p-3 text-center text-sm text-muted-foreground">{row.exitDate}</div>
            <div className="glass-card p-3 text-center text-sm text-muted-foreground">{row.exitPrice}</div>
            <div className="glass-card p-3 text-center text-sm text-accent font-medium">{row.profitDollar}</div>
            <div className="glass-card p-3 text-center text-sm text-accent font-medium">{row.profitPct}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TradingHistory;

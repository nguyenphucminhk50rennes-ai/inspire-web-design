import { GroupedTrade } from '@/models/trading.model';

/**
 * Format a date from YYYY-MM-DD to DD/MM/YYYY
 */
export const formatDate = (dateStr: string): string => {
  const [year, month, day] = dateStr.split('-');
  return `${day}/${month}/${year}`;
};

/**
 * Format a price as currency with 2 decimal places
 */
export const formatPrice = (price: number): string => {
  return `$${price.toFixed(2)}`;
};

/**
 * Format profit dollar amount with sign and color indication
 */
export const formatProfitDollar = (profit: number): string => {
  const sign = profit >= 0 ? '+' : '';
  return `${sign}$${profit.toFixed(2)}`;
};

/**
 * Format profit percentage with sign and color indication
 */
export const formatProfitPercent = (profitPercent: number): string => {
  const sign = profitPercent >= 0 ? '+' : '';
  return `${sign}${profitPercent.toFixed(2)}%`;
};

/**
 * Get color class for profit (green for positive, red for negative)
 */
export const getProfitColorClass = (profit: number): string => {
  return profit >= 0 ? 'text-green-500' : 'text-red-500';
};

/**
 * Format a grouped trade for display in the UI
 */
export interface FormattedGroupedTrade {
  entryDate: string;
  entryPrice: string;
  exitDate: string;
  exitPrice: string;
  profitDollar: string;
  profitPercent: string;
  profitColorClass: string;
}

export const formatGroupedTrade = (
  trade: GroupedTrade
): FormattedGroupedTrade => {
  const profitColorClass = getProfitColorClass(trade.profitDollar);

  return {
    entryDate: formatDate(trade.entryDate),
    entryPrice: formatPrice(trade.entryPrice),
    exitDate: formatDate(trade.exitDate),
    exitPrice: formatPrice(trade.exitPrice),
    profitDollar: formatProfitDollar(trade.profitDollar),
    profitPercent: formatProfitPercent(trade.profitPercent),
    profitColorClass,
  };
};

/**
 * Format multiple grouped trades
 */
export const formatGroupedTrades = (
  trades: GroupedTrade[]
): FormattedGroupedTrade[] => {
  return trades.map(formatGroupedTrade);
};

/**
 * Calculate total profit from grouped trades
 */
export const calculateTotalProfit = (trades: GroupedTrade[]): number => {
  return trades.reduce((sum, trade) => sum + trade.profitDollar, 0);
};

/**
 * Calculate average profit from grouped trades
 */
export const calculateAverageProfit = (trades: GroupedTrade[]): number => {
  if (trades.length === 0) return 0;
  return calculateTotalProfit(trades) / trades.length;
};

/**
 * Calculate win rate (percentage of profitable trades)
 */
export const calculateWinRate = (trades: GroupedTrade[]): number => {
  if (trades.length === 0) return 0;
  const winningTrades = trades.filter((trade) => trade.profitDollar > 0).length;
  return (winningTrades / trades.length) * 100;
};

/**
 * Find best performing trade
 */
export const findBestTrade = (trades: GroupedTrade[]): GroupedTrade | null => {
  if (trades.length === 0) return null;
  return trades.reduce((best, current) =>
    current.profitDollar > best.profitDollar ? current : best
  );
};

/**
 * Find worst performing trade
 */
export const findWorstTrade = (trades: GroupedTrade[]): GroupedTrade | null => {
  if (trades.length === 0) return null;
  return trades.reduce((worst, current) =>
    current.profitDollar < worst.profitDollar ? current : worst
  );
};

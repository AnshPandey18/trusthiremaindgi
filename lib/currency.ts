// Currency conversion utility
// Using approximate exchange rate: 1 USD = 83 INR
const USD_TO_INR_RATE = 83;

/**
 * Converts USD amount to INR
 * @param usdAmount - Amount in USD
 * @returns Amount in INR
 */
export function usdToInr(usdAmount: number): number {
  return Math.round(usdAmount * USD_TO_INR_RATE);
}

/**
 * Formats amount in INR with proper currency symbol and formatting
 * @param amount - Amount in INR
 * @param showDecimals - Whether to show decimal places (default: false)
 * @returns Formatted string like "₹1,25,000" or "₹1,25,000.50"
 */
export function formatInr(amount: number, showDecimals: boolean = false): string {
  if (showDecimals) {
    return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

/**
 * Converts USD to INR and formats it
 * @param usdAmount - Amount in USD
 * @param showDecimals - Whether to show decimal places (default: false)
 * @returns Formatted INR string
 */
export function formatUsdToInr(usdAmount: number, showDecimals: boolean = false): string {
  const inrAmount = usdToInr(usdAmount);
  return formatInr(inrAmount, showDecimals);
}

/**
 * Parses a USD string (like "$1,500" or "$15,000") and converts to formatted INR
 * @param usdString - USD string to parse
 * @returns Formatted INR string
 */
export function parseAndFormatUsdToInr(usdString: string): string {
  // Remove $ and commas, then parse
  const cleaned = usdString.replace(/[$,]/g, '');
  const usdAmount = parseFloat(cleaned);
  if (isNaN(usdAmount)) {
    return usdString; // Return original if can't parse
  }
  return formatUsdToInr(usdAmount);
}

/**
 * Formats hourly rate from USD to INR
 * @param usdRate - Hourly rate in USD
 * @returns Formatted string like "₹2,075/hr"
 */
export function formatHourlyRateInr(usdRate: number): string {
  const inrRate = usdToInr(usdRate);
  return `₹${inrRate.toLocaleString('en-IN')}/hr`;
}

/**
 * Formats per-word rate from USD to INR
 * @param usdRate - Rate per word in USD (e.g., 0.10)
 * @returns Formatted string like "₹8.30/word"
 */
export function formatPerWordRateInr(usdRate: number): string {
  const inrRate = usdToInr(usdRate);
  return `₹${(inrRate / 100).toFixed(2)}/word`; // Convert cents to rupees
}


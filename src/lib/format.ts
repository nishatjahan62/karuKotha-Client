const bdtFormatter = new Intl.NumberFormat("en-BD", {
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number) {
  return `৳${bdtFormatter.format(amount)}`;
}

export function formatStockLabel(stock: number) {
  return stock <= 3
    ? `Only ${stock} left in stock`
    : `In stock · ${stock} available`;
}

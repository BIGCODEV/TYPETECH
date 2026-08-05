export function formatRwf(amount: number) {
  return `${new Intl.NumberFormat("en-US").format(amount)} RWF`;
}

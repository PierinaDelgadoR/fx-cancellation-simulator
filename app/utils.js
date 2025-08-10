export const PCT_SUPPLIER = 0.75; // A2 = 75% of A
export const PCT_COMM     = 0.25; // A1 = 25% of A

export const round2 = n => Math.round((n + Number.EPSILON) * 100) / 100;

export function breakdownA1A2(A){
  const A1 = round2(A * PCT_COMM);
  const A2 = round2(A * PCT_SUPPLIER);
  return { A1, A2 };
}

export function fmt(n){
  return n.toLocaleString(undefined,{minimumFractionDigits:2, maximumFractionDigits:2});
}

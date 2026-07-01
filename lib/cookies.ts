export const CEDULA_COOKIE = "bs_cedula";
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export function readCedulaCookie(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${CEDULA_COOKIE}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function writeCedulaCookie(cedula: string) {
  if (typeof document === "undefined") return;
  document.cookie = `${CEDULA_COOKIE}=${encodeURIComponent(cedula)}; Max-Age=${ONE_YEAR_SECONDS}; Path=/; SameSite=Lax`;
}

import { site } from "../config/site";

export function absoluteUrl(path: string) {
  const base = site.domain.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

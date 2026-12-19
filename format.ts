export function formatCount(n: number): string {
  return `${n} character${n === 1 ? "" : "s"}`;
}

export function formatPath(p: string): string {
  const segments = p.split("/").filter(Boolean);
  return segments.slice(-2).join("/");
}

export function tag(name: string): string {
  return `[${name}]`;
}

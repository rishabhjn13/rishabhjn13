export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");

export const slugify = (value: string) =>
  value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export const isHex = (value: string) => /^#[0-9a-f]{6}$/i.test(value);

/** Only let http(s), mailto, tel and site-relative values become links. */
export const safeHref = (value?: string) =>
  value && /^(https?:\/\/|mailto:|tel:|\/(?!\/))/i.test(value) ? value : undefined;

export const initials = (value: string) =>
  value.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("") || "?";

export const move = <T,>(list: T[], from: number, to: number): T[] => {
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
};

export const nextOrder = (values: number[]) => (values.length ? Math.max(...values.map((v) => v || 0)) + 1 : 1);

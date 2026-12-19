/** One entry per non-empty line. */
export const lines = (value: string) =>
  value
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

/** Lines written as "Başlık: açıklama". */
export const pairs = (value: string) =>
  lines(value).map((line) => {
    const i = line.indexOf(":");
    return i === -1
      ? { term: line, text: "" }
      : { term: line.slice(0, i).trim(), text: line.slice(i + 1).trim() };
  });

/** Puts the year being welcomed wherever the text says {yıl}. */
export const withYear = (value: string, year: number) =>
  value.replace(/\{y[ıi]l\}/gi, String(year));

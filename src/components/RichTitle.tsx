import { Accent } from "./Accent";

/** Renders a heading string where *yıldızlar* mark the word set in handwriting. */
export function RichTitle({
  text,
  tone = "light",
}: {
  text: string;
  tone?: "light" | "dark";
}) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/g).map((part, i) =>
        part.startsWith("*") && part.endsWith("*") && part.length > 2 ? (
          <Accent key={i} tone={tone}>
            {part.slice(1, -1)}
          </Accent>
        ) : (
          part
        ),
      )}
    </>
  );
}

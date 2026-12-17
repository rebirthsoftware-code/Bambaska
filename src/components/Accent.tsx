/** One word in the brand's handwritten voice. Use it once per heading. */
export function Accent({
  children,
  tone = "light",
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={`script ${tone === "dark" ? "text-honey-300" : "text-caramel-500"}`}
    >
      {children}
    </span>
  );
}

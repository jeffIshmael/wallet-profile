/** JSON with its keys, text and numbers told apart. */
export function JsonView({ value }: { value: unknown }) {
  const text = JSON.stringify(value, null, 2);
  const parts = text.split(/("(?:[^"\\]|\\.)*"(?:\s*:)?|-?\d+(?:\.\d+)?(?:e[+-]?\d+)?|\btrue\b|\bfalse\b|\bnull\b)/g);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 0 ? (
          p
        ) : (
          <span key={i} className={p.startsWith('"') ? (p.endsWith(":") ? "j-key" : "j-text") : "j-num"}>
            {p}
          </span>
        ),
      )}
    </>
  );
}

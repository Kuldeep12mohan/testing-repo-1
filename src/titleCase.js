/** Title-cases `text`: trims, collapses whitespace, capitalizes each word. Non-strings give "". */
export function titleCase(text) {
  if (typeof text !== "string") return "";
  const normalized = text.trim().replace(/\s+/g, " ");
  if (normalized === "") return "";
  return normalized
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

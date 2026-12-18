/** Returns a greeting for `name`; an empty or missing name greets "world". */
export function greet(name) {
  const who = typeof name === "string" && name.trim() !== "" ? name.trim() : "world";
  return `Hello, ${who}!`;
}

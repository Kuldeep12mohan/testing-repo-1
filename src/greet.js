import { titleCase } from "./titleCase.js";

/** Returns a greeting for the title-cased `name`; an empty or missing name greets "world". */
export function greet(name) {
  const who = typeof name === "string" && name.trim() !== "" ? titleCase(name) : "world";
  return `Hello, ${who}!`;
}

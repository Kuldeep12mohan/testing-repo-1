export { greet } from "./greet.js";

export function shout(text) {
  if (typeof text !== "string" || text === "") {
    return "";
  }

  return text.toUpperCase() + "!";
}

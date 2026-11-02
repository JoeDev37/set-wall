import * as p from "@clack/prompts";
import color from "picocolors";

export function intro(): void {
  p.intro(
    `${color.bgBlue(color.black(`Hello, Welcome to the ${color.bold("set-wall")}`))}`,
  );
}

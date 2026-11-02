import * as p from "@clack/prompts";
//import color from "picocolors";

const colors = {
  blue: "\x1b[38;2;137;180;250m",
  mauve: "\x1b[38;2;203;166;247m",
  text: "\x1b[38;2;205;214;244m",
  reset: "\x1b[0m",
  bold: "\x1b[1m",  
}

export function intro(): void {
  p.intro(
  //  `${colors.blue(colors.black(`Hello, Welcome to the ${colors.bold("set-wall")}`))}`,
    `${colors.blue}${colors.bold} Hello, Welcome to ${colors.mauve}set-wall ${colors.reset}`,
  );
}


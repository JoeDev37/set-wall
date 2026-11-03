
// node:child_process thing

import { spawn } from "node:child_process";
import type { ChildProcess } from "node:child_process";

let currentWallpaper: ChildProcess | null = null;

export function setWallpaper(imagePath: string): void {
  if (currentWallpaper) {
    currentWallpaper.kill();
  }

  const wallpaper = spawn("swaybg", [
    "-i",
    imagePath,
    "-m",
    "fill",
  ], {
    detached: true,
    stdio: "inherit",
  });
  wallpaper.unref();

  currentWallpaper = wallpaper;

  wallpaper.on("error", (error) => {
    console.error("Failed to start swaybg:", error);
  });

  wallpaper.on("exit", (code) => {
    console.log(`swaybg exited with code: ${code}`);
  });
}


// node:child_process thing

import { execSync, spawn } from "node:child_process";
import type { ChildProcess } from "node:child_process";
import fs from "fs";
import path from "node:path";
// import { DiffieHellmanGroup } from "node:crypto";

let currentWallpaper: ChildProcess | null = null;

export function setWallpaper(imagePath: string): void {
  if (currentWallpaper) {
    currentWallpaper.kill();
  }

  execSync("pkill -x swaybg");

  const targetPath = path.join(process.env.HOME || "/root", ".background");

  fs.copyFileSync(imagePath, targetPath);

  const wallpaper = spawn("swaybg", [
    "-i",
    targetPath,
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

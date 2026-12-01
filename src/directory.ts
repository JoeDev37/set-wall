import { input } from "@inquirer/prompts";
import * as fs from "node:fs/promises";
import path from "node:path";
import { setWallpaper } from "./wallpaper.ts";

import {
  previewImage,
  //previewRandomImage,
  validateImgFormat,
} from "./image-utils.ts";


 import { previewRandomImage } from "./random-wallpaper.ts"


export async function listDirectoryContents(): Promise<void> {
  try {
    const userInput: string = await input({
      message: "Enter a folder path to list it's contents:",
      default: ".",
    });

    const resolvedPath = path.resolve(userInput);
    const stats = await fs.stat(resolvedPath);

    if (!stats.isDirectory()) {
      console.error(`❌ Error: "${userInput}" is a file, not a directory.`);
      return;
    }

    const items = await fs.readdir(resolvedPath);

    if (items.length === 0) {
      console.log(" The directory is empty.");
      return;

    }

    console.log(`\n Contents of: ${resolvedPath}`);
    console.log("-----------------------------------");

    for (const item of items) {
      const itemPath = path.join(resolvedPath, item);
      const itemStats = await fs.stat(itemPath);
      const prefix = itemStats.isDirectory() ? " " : "";

      console.log(`${prefix} ${item}`);
    }

    console.log("-----------------------------------");

    const imgFiles = await validateImgFormat(resolvedPath);

    if (imgFiles.length === 0) {
      console.log("No images found.");
      return;
    }

    console.log(`\nImages found: ${imgFiles.length}`);

    for (const image of imgFiles) {
      const imagePath = path.join(resolvedPath, image);

      console.log(`\n${image}`);
      // await previewImage(imagePath); this part help the image to be listed on the terminal 
    }

    const choose: string = await input({
      message: "Choose an image (enter its filename or 'random'):",
      default: "random",
    });

    if (choose === "random") {
      await previewRandomImage(resolvedPath, imgFiles);
      return;
    }

    if (!imgFiles.includes(choose)) {
      console.log(`Error: "${choose}" is not an image in that directory.`);
      return;
    }

    console.log(`You chose: "${choose}"`);

    const imagePath = path.join(resolvedPath, choose);
    await previewImage(imagePath);
    setWallpaper(imagePath);

    // Next step: use node:child_process to communicate with swaybg
    // and set the selected image as the wallpaper.

  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      console.error("Error: That path does not exist.");
      return;
    }

    const message = error instanceof Error ? error.message : String(error);

    console.error("An error occurred:", message);
  }
}

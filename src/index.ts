#!/usr/bin/env node

// when initiate
import * as p from "@clack/prompts";
import color from "picocolors";

// accept path
import { input } from "@inquirer/prompts";
import * as fs from "node:fs/promises";
import path from "node:path";
import terminalImage from "terminal-image";
import * as chk from "fs"
//import { DiffieHellmanGroup } from "node:crypto";

async function intro(): Promise<any> {
  p.intro(
    `${color.bgBlue(color.black(`Hello, Welcome to the ${color.bold(`set-wall`)}`))}`,
  );
}

async function validateImgFormat(dirPath: string): Promise<string[]> {
  const imgExtensions: string[] = [
    ".jpg",
    ".jpeg",
    ".png",
    ".gif",
    ".webp",
    ".svg",
    ".bmp",
  ];

  try {
    const files: string[] = await fs.readdir(dirPath);

    const imgFiles = files.filter((file) => {
      const ext = path.extname(file).toLowerCase();

      return imgExtensions.includes(ext);
    });

    return imgFiles;
  } catch (error: any) {
    console.error(`Error reading directory: ${error.message}`);
    return [];
  }
}

async function listDirectoryContents(): Promise<any> {
  try {
    const userInput: string = await input({
      message: "Enter a folder path to list its contents: ",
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
      console.log("📂 The directory is empty.");
      return;
    }

    console.log(`\n📂 Contents of: ${resolvedPath}`);
    console.log("-----------------------------------");

    for (const item of items) {
      const itemPath = path.join(resolvedPath, item);
      const itemStats = await fs.stat(itemPath);
      const prefix = itemStats.isDirectory() ? "📁" : "📄";

      console.log(`${prefix} ${item}`);
    }

    console.log("-----------------------------------");

    const imgFiles = await validateImgFormat(resolvedPath);

    if (imgFiles.length === 0) {
      console.log("🖼️ No images found.");
      return;
    }

    console.log(`\n🖼️ Images found: ${imgFiles.length}`);

    for (const image of imgFiles) {
      const imagePath = path.join(resolvedPath, image);

      console.log(`\n${image}`);
      const imageOutput = await terminalImage.file(imagePath, {
        width: 40,
        height: 40
      });
      console.log(imageOutput);
    }

    const choose: string = await input({
      message: `choose an image: `,
      default: `random`
    });

    // put an image as a wallpaper if the user choose the image. Or choose randomly if the user says so(i don't know how to chose randomly though)
    

    if (choose === "random") {
      const randomIndex = Math.floor(Math.random() * imgFiles.length);
      const randomImg: any = imgFiles[randomIndex];

      const imageThing = path.join(resolvedPath, randomImg);
      const thatThing = await terminalImage.file(imageThing);

      console.log( `\nRandomly choosen: ${randomImg}`);
      console.log(thatThing);
    }
    else {
      if (!chk.existsSync(resolvedPath)) {
        console.log(`Error: The image "${choose}" does not exist.`)
      } else {
        console.log(`You chose: "${choose}"`)

        if (choose) {
          const imagePath = path.join(resolvedPath, choose);
          const imageOutput = await terminalImage.file(imagePath)
          console.log(imageOutput)
        }
      }
    }

    // now that i manage to show the image in the terminal the next step would be changeing the wallpaper not just showing the image in the terminal.
    // how do i do it? -to be honest i don't know. I just have the slightest idea how to do it.
    // the only thing i know is that i need to communicate node with swaybg by using node:child_processer module. is that enough? -idk

    
  } catch (error: any) {
    if (error.code === "ENOENT") {
      console.error("❌ Error: That path does not exist.");
    } else {
      console.error("❌ An error occurred:", error.message);
    }
  }
}

await intro();
await listDirectoryContents();

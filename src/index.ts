#!/usr/bin/env  node

// when initiate
import * as p from "@clack/prompts";
import color from "picocolors";

// accept path
import { input } from "@inquirer/prompts";
import * as fs from "node:fs/promises";
import path from "node:path";
import { error } from "node:console";

async function intro(): Promise<any> {
  p.intro(
    `${color.bgBlue(color.black(`Hello, Welcome to the ${color.bold(`set-wall`)}`))}`,
  );
}
intro();

async function listDirectoryContents(): Promise<any> {
  try {
    const userInput: string = await input({
      message: "Enter a folder path to list its contents: ",
      default: ".",
    });

    const resolvedPath = path.relative(".", userInput);
    const stats = await fs.stat(resolvedPath);

    if (!stats.isDirectory()) {
      console.error(`❌ Error: "${userInput}" is a file, not a directory.`);
      // return
    }

    const items = await fs.readdir(resolvedPath);

    if (items.length === 0) {
      console.log("📂 The directory is empty.");
      // return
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
  } catch (error: any) {
    if (error.code === "ENOENT") {
      console.error("❌ Error: That path does not exist.");
    } else {
      console.error("❌ An error occurred:", error.message);
    }
  }

  async function validateImgFormat(dirPath: string): Promise<any> {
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
        const ext = path.extname(file).toLocaleLowerCase();

        return imgExtensions.includes(ext);
      });

      console.log(`image found: ${imgFiles}`);
      return imgFiles;
    } catch (err) {
      console.error(`error reading ${err}`);
    }
  }

  validateImgFormat("./path/to/your/images");
}

listDirectoryContents();

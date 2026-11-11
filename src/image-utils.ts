import * as fs from "node:fs/promises";
import path from "node:path";
import terminalImage from "terminal-image";

const imgExtensions: string[] = [
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".webp",
  ".svg",
  ".bmp",
];

export async function validateImgFormat(dirPath: string): Promise<string[]> {
  try {
    const files: string[] = await fs.readdir(dirPath);

    return files.filter((file) => {
      const ext = path.extname(file).toLowerCase();

      return imgExtensions.includes(ext);
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);

    console.error(`Error reading directory: ${message}`);
    return [];
  }
}

export async function previewImage(imagePath: string): Promise<void> {
  const imageOutput = await terminalImage.file(imagePath, {
    width: 40,
    height: 40,
  });

  console.log(imageOutput);
}

// export async function previewRandomImage(
//   dirPath: string,
//   imgFiles: string[],
// ): Promise<void> {
//   const randomIndex = Math.floor(Math.random() * imgFiles.length);
//   const randomImg = imgFiles[randomIndex];

//   if (!randomImg) {
//     return;
//   }

//   const imagePath = path.join(dirPath, randomImg);
//   const imageOutput = await terminalImage.file(imagePath);

//   console.log(`\nRandomly chosen: ${randomImg}`);
//   console.log(imageOutput);
// }

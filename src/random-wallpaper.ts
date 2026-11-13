
// Random wallpaper settings.
// choose random wallpaper(for now).
// change wallpapers every one hour.

// import * from "./image-utils.ts";
import * as imageUtils from "./image-utils.ts";
import path from "node:path"

export async function previewRandomImage(
  dirPath: string,
  imgFiles: string[],
): Promise<void> {
  const randomIndex = Math.floor(Math.random() * imgFiles.length);
  const randomImg = imgFiles[randomIndex];

  if (!randomImg) {
    return;
  }

  const imagePath = path.join(dirPath, randomImg);
  // const imageOutput = await terminalImage.file(imagePath);
  const imageOutput = await imageUtils.validateImgFormat(imagePath);

  console.log(`\nRandomly chosen: ${randomImg}`);
  console.log(imageOutput);
}

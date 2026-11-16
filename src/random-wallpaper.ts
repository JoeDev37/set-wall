
// Random wallpaper settings.
// choose random wallpaper(for now).
// change wallpapers every one hour.

// import * from "./image-utils.ts";
// import * as imageUtils from "./image-utils.ts";
import path from "node:path";
import terminalImage from "terminal-image";
import { setWallpaper  } from "./wallpaper.ts";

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
  const imageOutput = await terminalImage.file(imagePath);
  
  console.log(`\nRandomly chosen: ${randomImg}`);
  console.log(imageOutput);


  try {

    setWallpaper(imagePath)
    console.log('wallpaper changed successfully!!')
    
  } catch(err) {
    console.log(`oops: ${err}`);
  }
  
}

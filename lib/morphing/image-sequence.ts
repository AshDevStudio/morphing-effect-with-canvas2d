export async function preloadImages(paths: string[]) {
  const promises = paths.map(
    (src) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.src = src;

        image.onload = async () => {
          try {
            await image.decode();
          } catch {}

          resolve(image);
        };

        image.onerror = () => {
          reject(new Error(`Failed to load image: ${src}`));
        };
      }),
  );

  return Promise.all(promises);
}
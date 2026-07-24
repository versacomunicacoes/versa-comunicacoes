import sharp from "sharp";

const result = await sharp("public/images/logo-versa-original.png")
  .trim({ background: "#080808", threshold: 12 })
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

for (let index = 0; index < result.data.length; index += 4) {
  const luminance = Math.max(
    result.data[index],
    result.data[index + 1],
    result.data[index + 2],
  );
  result.data[index] = 9;
  result.data[index + 1] = 8;
  result.data[index + 2] = 7;
  result.data[index + 3] = Math.max(
    0,
    Math.min(255, Math.round((luminance - 8) * 1.08)),
  );
}

await sharp(result.data, { raw: result.info })
  .png()
  .toFile("public/images/logo-versa-transparent.png");

console.log(`${result.info.width}x${result.info.height}`);

async function removeFlatBackground(input, output, background) {
  const image = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let index = 0; index < image.data.length; index += 4) {
    const difference = Math.max(
      Math.abs(image.data[index] - background[0]),
      Math.abs(image.data[index + 1] - background[1]),
      Math.abs(image.data[index + 2] - background[2]),
    );
    image.data[index + 3] = Math.max(
      0,
      Math.min(255, Math.round(((difference - 5) / 34) * 255)),
    );
  }

  await sharp(image.data, { raw: image.info })
    .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 8 })
    .png()
    .toFile(output);
}

await removeFlatBackground(
  "public/images/clientes/massariol.png",
  "public/images/clientes/massariol-transparent.png",
  [0, 0, 0],
);

await removeFlatBackground(
  "public/images/clientes/equifit.png",
  "public/images/clientes/equifit-transparent.png",
  [28, 28, 28],
);

const equifit = await sharp("public/images/clientes/equifit.png")
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

for (let index = 0; index < equifit.data.length; index += 4) {
  const luminance = Math.max(
    equifit.data[index],
    equifit.data[index + 1],
    equifit.data[index + 2],
  );
  equifit.data[index] = 255;
  equifit.data[index + 1] = 255;
  equifit.data[index + 2] = 255;
  equifit.data[index + 3] = Math.max(
    0,
    Math.min(255, Math.round(((luminance - 55) / 80) * 255)),
  );
}

await sharp(equifit.data, { raw: equifit.info })
  .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 8 })
  .png()
  .toFile("public/images/clientes/equifit-transparent.png");

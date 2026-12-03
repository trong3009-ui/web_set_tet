export const getImg = (folder, fileName) => {
  return new URL(`../assets/img/${folder}/${fileName}`, import.meta.url).href;
};
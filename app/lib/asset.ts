export const assetPath = (path: string) => {
  const basePath =
    process.env.NODE_ENV === "production" ? "/restaurant" : "";

  return `${basePath}${path}`;
};

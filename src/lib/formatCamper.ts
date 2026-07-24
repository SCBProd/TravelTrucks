export const formatCamperLocation = (location: string): string => {
  const [country, city] = location.split(",").map((part) => part.trim());

  return country === "Ukraine" && city ? `${city}, ${country}` : location;
};

export const formatCamperLabel = (value: string): string =>
  value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());

export const formatCamperMeasurement = (value: string): string =>
  value
    .trim()
    .replace(/^([\d.,]+)\s*l\s*\/\s*100\s*km$/i, "$1 l / 100km")
    .replace(/^([\d.,]+)\s*(m|l)$/i, "$1 $2");
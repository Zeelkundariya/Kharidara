const categoryImages: Record<string, string> = {
  electronics: "/images/cat-electronics.svg",
  fashion: "/images/cat-fashion.svg",
  accessories: "/images/cat-accessories.svg",
  home: "/images/cat-home.svg",
  sports: "/images/cat-sports.svg",
};

export function getProductDisplayImage(
  category: string,
  imageUrl?: string
): string {
  if (imageUrl && imageUrl !== "/images/logo.svg") {
    return imageUrl;
  }
  return categoryImages[category.toLowerCase()] || "/images/logo.svg";
}

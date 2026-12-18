 export interface Category {
  id: number;
  name: string;
  displayOrder: number;
  productCount: number;
  imageUrl?: string | null;   // tile background (category picture, else first product's)
}

export interface CategoryList {
  categories: Category[];
  uncategorizedCount: number;
}
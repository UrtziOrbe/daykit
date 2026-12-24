
export type ProductCategory =
  | "technology"
  | "outdoor"
  | "tools"
  | "mobility";

export type UnitStatus =
  | "available"
  | "rented"
  | "maintenance";

export type Product = {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  dailyPrice: number;
  image: string;
};

export type ProductUnit = {
  id: string;
  productId: string;
  status: UnitStatus;
};

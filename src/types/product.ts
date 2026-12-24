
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

export type InventorySummary = Product & {
  totalStock: number,
  availableStock: number,
  rentedStock: number,
  maintenanceStock: number 
}

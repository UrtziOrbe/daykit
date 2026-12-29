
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

export type InventoryStatsData = {
  totalStock: number,
  availableStock: number,
  rentedStock: number,
  maintenanceStock: number,
}

export type InventorySummary = Product & InventoryStatsData;

export type StatusFilter = UnitStatus | "unavailable" | "";

export type CategoryFilter = ProductCategory | "";

export type SortField =
    | "name"
    | "dailyPrice"
    | "totalStock"
    | "availableStock";

export type SortDirection = "asc" | "desc";

export type InventorySort = {
    field: SortField;
    direction: SortDirection;
};
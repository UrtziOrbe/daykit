import type {
  ProductUnit,
  UnitStatus,
  Product,
  InventorySummary,
  InventoryStatsData
} from "../../types/product";

export function getTotalStock(
  units: ProductUnit[],
  productId: string
): number {
  return units.filter(
    unit => unit.productId === productId
  ).length;
}

export function getStockByStatus(
  units: ProductUnit[],
  productId: string,
  status: UnitStatus
): number {
  return units.filter(
    unit =>
      unit.productId === productId &&
      unit.status === status
  ).length;
}

export function getInventorySummary(
  products: Product[],
  units: ProductUnit[]
): InventorySummary[] {
  return products.map(product => ({
    ...product,
    totalStock: getTotalStock(units, product.id),
    availableStock: getStockByStatus(
      units,
      product.id,
      "available"
    ),
    rentedStock: getStockByStatus(
      units,
      product.id,
      "rented"
    ),
    maintenanceStock: getStockByStatus(
      units,
      product.id,
      "maintenance"
    )
  }));
}

export function getInventoryStats(
  units: ProductUnit[]
): InventoryStatsData {
  return units.reduce<InventoryStatsData>((acc, unit) => {
    acc.totalStock += 1;

    if (unit.status === "available") {
      acc.availableStock += 1;
    }

    if (unit.status === "rented") {
      acc.rentedStock += 1;
    }

    if (unit.status === "maintenance") {
      acc.maintenanceStock += 1;
    }

    return acc;
  }, {
    totalStock: 0,
    availableStock: 0,
    rentedStock: 0,
    maintenanceStock: 0
  });
}
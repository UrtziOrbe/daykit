import type {
  ProductUnit,
  UnitStatus,
  Product,
  InventorySummary,
  InventoryStatsData,
  CategoryFilter,
  StatusFilter,
  SortField,
  SortDirection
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

export function filterInventory(
  inventorySummary: InventorySummary[],
  search: string,
  category: CategoryFilter,
  status: StatusFilter
): InventorySummary[] {
  const normalizedSearch = search.trim().toLowerCase();

  return inventorySummary.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(normalizedSearch);

    const matchesCategory =
      !category || product.category === category;

    const matchesStatus =
      !status ||
      (status === "available" && product.availableStock > 0) ||
      (status === "rented" && product.rentedStock > 0) ||
      (status === "maintenance" && product.maintenanceStock > 0) ||
      (status === "unavailable" && product.availableStock === 0);

    return matchesSearch && matchesCategory && matchesStatus;
  });
}

export function sortInventory(
    inventorySummary: InventorySummary[],
    sortField: SortField,
    sortDirection: SortDirection
): InventorySummary[] {
    const direction = sortDirection === "asc" ? 1 : -1;

    return inventorySummary.toSorted((a, b) => {
        const comparison = sortField === "name"
            ? a.name.localeCompare(b.name)
            : a[sortField] - b[sortField];

        return comparison * direction;
    });
}

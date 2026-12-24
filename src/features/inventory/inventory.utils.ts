import type { ProductUnit, UnitStatus, Product, InventorySummary } from "../../types/product";

export function getTotalStock(
  units: ProductUnit[],
  productId: string
): number {
  return units.filter(u=> u.productId === productId).length;
}

export function getStockByStatus(
  units: ProductUnit[],
  productId: string,
  status: UnitStatus,
): number {
    return units.filter(u=> u.productId === productId && u.status === status).length
}

export function getInventorySummary(products: Product[], units: ProductUnit[]): InventorySummary[] {
    return products.map(product => (
        {
            ...product,
            totalStock: getTotalStock(units, product.id),
            availableStock: getStockByStatus(units, product.id, "available"),
            rentedStock: getStockByStatus(units, product.id, "rented"),
            maintenanceStock: getStockByStatus(units, product.id, "maintenance") 
        }
    ))
}

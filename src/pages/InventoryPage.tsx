import InventoryTable from "../features/inventory/InventoryTable";
import InventoryStats from "../features/inventory/InventoryStats";
import { products } from "../data/products";
import { productUnits } from "../data/productUnits";
import { getInventorySummary, getInventoryStats } from "../features/inventory/inventory.utils";



export default function InventoryPage() {
  const stats = getInventoryStats(productUnits);
  const summary = getInventorySummary(products, productUnits);

  return (
    <section className="inventory">
      <InventoryStats inventoryStats={stats} />
      <InventoryTable inventorySummary={summary} />
    </section>
  );
}
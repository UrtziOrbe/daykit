import InventoryOverview from "../features/inventory/InventoryOverview.tsx";
import InventoryStats from "../features/inventory/InventoryStats";
import { products } from "../data/products";
import { productUnits } from "../data/productUnits";
import { getInventorySummary, getInventoryStats } from "../features/inventory/inventory.utils";
import "./InventoryPage.css";



export default function InventoryPage() {
  const stats = getInventoryStats(productUnits);
  const summary = getInventorySummary(products, productUnits);

  return (
    <section className="inventory">
      <header className="inventory__header">
        <h1 className="inventory__title">Inventory</h1>
        <p className="inventory__description">
          Track availability, active rentals and maintenance.
        </p>
      </header>
      <InventoryStats inventoryStats={stats} />
      <InventoryOverview inventorySummary={summary} />
    </section>
  );
}